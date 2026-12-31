import { validUsNumber } from './gov';

export type FccFallbackNumber = {
	e164: string;
	count: number;
	lastReported: string | null;
};

export type FccFallback = {
	since: string;
	numbers: FccFallbackNumber[];
};

let cached: { fallback: FccFallback; expires: number } | null = null;
let failedAt = 0;
let pending: Promise<FccFallback | null> | null = null;

async function fetchRecent(): Promise<FccFallback | null> {
	try {
		const since = new Date(Date.now() - 30 * 86400000).toISOString();
		const url =
			'https://opendata.fcc.gov/resource/3xyp-aqkj.json?' +
			new URLSearchParams({
				$select: 'caller_id_number,count(*) as n,max(ticket_created) as latest',
				$where:
					"issue='Unwanted Calls' AND ticket_created > '" +
					since.slice(0, 19) +
					"' AND caller_id_number IS NOT NULL AND caller_id_number != ''",
				$group: 'caller_id_number',
				$order: 'n DESC, caller_id_number ASC',
				$limit: '2000'
			}).toString();
		const res = await fetch(url, {
			headers: {
				accept: 'application/json',
				'user-agent': 'NoSpamCalls/1.0 (+https://nospamcalls.org)'
			},
			signal: AbortSignal.timeout(8000)
		});
		if (!res.ok) throw new Error('FCC open data returned ' + res.status);
		const rows = (await res.json()) as unknown;
		if (!Array.isArray(rows)) throw new Error('Unexpected FCC open data response');

		const merged = new Map<string, FccFallbackNumber>();
		for (const row of rows as Record<string, unknown>[]) {
			const e164 = validUsNumber(row.caller_id_number);
			const count = Number(row.n);
			if (!e164 || !Number.isFinite(count) || count < 1) continue;
			let lastReported: string | null = null;
			if (typeof row.latest === 'string') {
				const raw = row.latest.replace(' ', 'T');
				const parsed = new Date(/[zZ]$/.test(raw) ? raw : raw + 'Z');
				if (!Number.isNaN(parsed.getTime())) lastReported = parsed.toISOString();
			}
			const prev = merged.get(e164);
			if (prev) {
				prev.count += count;
				if (lastReported && (!prev.lastReported || lastReported > prev.lastReported)) {
					prev.lastReported = lastReported;
				}
			} else {
				merged.set(e164, { e164, count, lastReported });
			}
		}
		const numbers = [...merged.values()]
			.filter((n) => n.count >= 2)
			.sort(
				(a, b) =>
					b.count - a.count ||
					(b.lastReported ?? '').localeCompare(a.lastReported ?? '') ||
					a.e164.localeCompare(b.e164)
			)
			.slice(0, 500);
		if (!numbers.length) throw new Error('FCC open data returned no usable numbers');
		const fallback = { since, numbers };
		cached = { fallback, expires: Date.now() + 3600000 };
		failedAt = 0;
		return fallback;
	} catch (err) {
		console.error('FCC fallback failed', err);
		failedAt = Date.now();
		return null;
	}
}

/**
 * Read-only fallback used only when the database is unavailable. Counts come directly from
 * the FCC public dataset and cover caller ID numbers in the last 30 days; they are not the
 * combined FCC + FTC totals.
 */
export async function fccFallback(): Promise<FccFallback | null> {
	if (cached && cached.expires > Date.now()) return cached.fallback;
	if (pending) return pending;
	if (failedAt && Date.now() - failedAt < 120000) return null;
	pending = fetchRecent().finally(() => {
		pending = null;
	});
	return pending;
}
