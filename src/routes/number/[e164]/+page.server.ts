import { error, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { getNumberSummary } from '#lib/db';
import { getGovNumber, type GovNumber } from '#lib/server/gov';
import { handleNumberAlertAction, handleReportAction } from '#lib/forms';
import { e164ToSlug, formatInternational, formatNational, slugToE164 } from '#lib/phone';
import { absoluteUrl } from '#lib/site';

export const load: PageServerLoad = async ({ params, url }) => {
	const e164 = slugToE164(params.e164);
	if (!e164) error(404, 'That does not look like a valid phone number.');

	const canonical = e164ToSlug(e164);
	if (params.e164 !== canonical) {
		redirect(301, `/number/${canonical}${url.search}`);
	}

	// If the database is unreachable (for example a paused or over-quota Neon project), still render a
	// useful 200 page instead of a 500 so search engines keep the URL and visitors can still block the number.
	let dataUnavailable = false as boolean;
	const [summary, gov] = await Promise.all([
		getNumberSummary(e164).catch((err) => {
			console.error('number summary failed', err);
			dataUnavailable = true;
			return { total: 0, byCategory: {} as Record<string, number>, recent: [] as Awaited<ReturnType<typeof getNumberSummary>>['recent'] };
		}),
		getGovNumber(e164).catch((err): GovNumber | null => {
			console.error('gov lookup failed', err);
			return null;
		})
	]);
	const national = formatNational(e164);
	const international = formatInternational(e164);
	const path = `/number/${canonical}`;
	// Searchers type numbers as 866-555-0100, so lead the title with that form for US/Canada numbers.
	const digits = e164.replace(/\D/g, '');
	const dashed = /^1\d{10}$/.test(digits)
		? `${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`
		: national;
	const govCount = Number(gov?.total_gov_count ?? 0);
	const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
	const title = dataUnavailable && !govCount
		? `Who called from ${dashed}? Look it up & block it free`
		: govCount
		? `${dashed}: Spam? ${plural(govCount, 'FTC/FCC complaint')}`
		: summary.total
			? `${dashed}: Spam? ${plural(Number(summary.total), 'caller report')}`
			: `Who called from ${dashed}? Caller reports`;

	return {
		e164,
		slug: canonical,
		national,
		international,
		summary,
		gov,
		reported: url.searchParams.get('reported') === '1',
		canonical: absoluteUrl(path),
		dashed,
		title: `${title} — NoSpamCalls`,
		dataUnavailable,
		description: dataUnavailable && !(gov && gov.total_gov_count)
			? `Who called from ${national}? Check it against FTC and FCC complaint data, block it free on iPhone or Android, and log it for a possible TCPA claim.`
			: gov && gov.total_gov_count
			? `Who called from ${national}? It appears in ${gov.total_gov_count} FTC/FCC unwanted-call complaint${gov.total_gov_count === 1 ? '' : 's'}${gov.top_subject ? ` (latest topic: ${gov.top_subject})` : ''}${summary.total ? ` and ${summary.total} community report${summary.total === 1 ? '' : 's'}` : ''}. Block it free or log it for a TCPA claim.`
			: summary.total
				? `${national} has ${summary.total} community report${summary.total === 1 ? '' : 's'} on NoSpamCalls. See categories and recent comments, or add your own.`
				: `${national} does not have community reports yet. Look up the number and add the first report if the call was unwanted.`
	};
};

export const actions: Actions = {
	create: async (event) => handleReportAction(event),
	alert: async (event) => handleNumberAlertAction(event)
};
