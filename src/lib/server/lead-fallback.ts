import { syncResendContact } from './email';

export type FallbackLead = {
	email: string;
	sourcePath: string;
	leadMagnet: string;
	contextValue: string | null;
	proInterests: string[];
};

function escapeHtml(value: string): string {
	return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);
}

/**
 * Backup path for when the primary database (Neon) is unreachable or over quota.
 * Keeps the signup by adding the address to Resend contacts and emailing the lead details
 * to the site's own inbox so it can be backfilled into email_leads later. Returns true if
 * either step succeeded.
 */
export async function saveLeadFallback(lead: FallbackLead, timeoutMs = 5_000): Promise<boolean> {
	const key = process.env.RESEND_API_KEY?.trim();
	if (!key) return false;

	const contact = await syncResendContact(lead.email, { unsubscribed: false }, timeoutMs).catch(() => ({
		ok: false
	}));

	let notified = false;
	try {
		const to = process.env.LEAD_FALLBACK_NOTIFY_EMAIL?.trim() || 'info@nospamcalls.org';
		const from = process.env.RESEND_FROM_EMAIL?.trim() || 'NoSpamCalls <info@nospamcalls.org>';
		const details = {
			email: lead.email,
			source_path: lead.sourcePath,
			lead_magnet: lead.leadMagnet,
			context_value: lead.contextValue,
			pro_interests: lead.proInterests,
			received_at: new Date().toISOString()
		};
		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				from,
				to: [to],
				subject: `[NoSpamCalls] Backup signup: ${lead.leadMagnet} on ${lead.sourcePath}`.slice(0, 200),
				text: `The database was unavailable, so this signup was saved as a backup. Backfill it into email_leads.\n\n${JSON.stringify(details, null, 2)}`,
				html: `<p>The database was unavailable, so this signup was saved as a backup. Backfill it into email_leads.</p><pre>${escapeHtml(JSON.stringify(details, null, 2))}</pre>`
			}),
			signal: AbortSignal.timeout(timeoutMs)
		});
		notified = res.ok;
		if (!res.ok) console.error('lead fallback notify failed', res.status);
	} catch (err) {
		console.error('lead fallback notify failed', err);
	}

	return Boolean(contact.ok) || notified;
}
