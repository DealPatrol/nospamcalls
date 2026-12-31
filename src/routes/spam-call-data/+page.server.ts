import { dataIndex, type DataIndex } from '#lib/server/gov';
import { fccFallback, type FccFallback } from '#lib/server/fcc-fallback';
import { getAreaCode } from '#lib/data/area-codes';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({ 'cache-control': 'public, max-age=0, s-maxage=1800, stale-while-revalidate=3600' });
	let index: DataIndex | null = null;
	try {
		index = await dataIndex();
	} catch (err) {
		console.error('data index failed', err);
	}
	const fallback: FccFallback | null = index ? null : await fccFallback();
	const year = new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		timeZone: 'America/Chicago'
	}).format(new Date());
	const areaPages = Object.fromEntries(
		(index?.areaCodes ?? []).map((a) => [a.npa, Boolean(getAreaCode(a.npa))])
	);
	return {
		index,
		areaPages,
		year,
		fallback: fallback ? { since: fallback.since, numbers: fallback.numbers.slice(0, 25) } : null
	};
};
