import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { ensureSchema, sqlClient } from './db';

export type GovNumber = {
	e164: string;
	ftc_count: number;
	fcc_count: number;
	total_gov_count: number;
	top_subject: string | null;
	top_method: string | null;
	sample_city: string | null;
	sample_state: string | null;
	first_reported_at: string | null;
	last_reported_at: string | null;
};

type Complaint = {
	source: 'ftc' | 'fcc';
	id: string;
	e164: string;
	subject: string | null;
	method: string | null;
	city: string | null;
	state: string | null;
	at: string;
};

const RAW_PHONE_RE = /^[\d\s().+-]{10,18}$/;

/** Strict validation: real U.S. NANP number, no scrambled strings, no 555 fictional numbers. */
export function validUsNumber(raw: unknown): string | null {
	if (typeof raw !== 'string') return null;
	const value = raw.trim();
	if (!value || !RAW_PHONE_RE.test(value)) return null;
	const digits = value.replace(/\D/g, '');
	if (digits.length !== 10 && !(digits.length === 11 && digits.startsWith('1'))) return null;
	const parsed = parsePhoneNumberFromString(digits.length === 10 ? digits : `+${digits}`, 'US');
	if (!parsed || !parsed.isValid() || parsed.country !== 'US') return null;
	const e164 = parsed.number;
	if (!/^\+1\d{10}$/.test(e164)) return null;
	const national = e164.slice(2);
	if (national.slice(3, 6) === '555') return null;
	if (/^(\d)\1{9}$/.test(national)) return null;
	return e164;
}

function cleanText(value: unknown, max = 120): string | null {
	if (typeof value !== 'string') return null;
	const text = value.replace(/\s+/g, ' ').trim();
	if (!text || text.length > max * 2) return null;
	return text.slice(0, max);
}

function validDate(value: unknown): string | null {
	if (typeof value !== 'string') return null;
	const v = value.trim();
	if (!/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?/.test(v)) return null;
	const d = new Date(v.includes('T') ? v : `${v.replace(' ', 'T')}Z`);
	if (Number.isNaN(d.getTime())) return null;
	if (d.getTime() > Date.now() + 2 * 86400000 || d.getUTCFullYear() < 2000) return null;
	return d.toISOString();
}

const US_STATES = new Set(
	'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR GU VI AS MP'.split(
		' '
	)
);
const STATE_NAMES: Record<string, string> = {
	alabama: 'AL', alaska: 'AK', arizona: 'AZ', arkansas: 'AR', california: 'CA', colorado: 'CO',
	connecticut: 'CT', delaware: 'DE', 'district of columbia': 'DC', florida: 'FL', georgia: 'GA',
	hawaii: 'HI', idaho: 'ID', illinois: 'IL', indiana: 'IN', iowa: 'IA', kansas: 'KS', kentucky: 'KY',
	louisiana: 'LA', maine: 'ME', maryland: 'MD', massachusetts: 'MA', michigan: 'MI', minnesota: 'MN',
	mississippi: 'MS', missouri: 'MO', montana: 'MT', nebraska: 'NE', nevada: 'NV', 'new hampshire': 'NH',
	'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY', 'north carolina': 'NC', 'north dakota': 'ND',
	ohio: 'OH', oklahoma: 'OK', oregon: 'OR', pennsylvania: 'PA', 'rhode island': 'RI',
	'south carolina': 'SC', 'south dakota': 'SD', tennessee: 'TN', texas: 'TX', utah: 'UT', vermont: 'VT',
	virginia: 'VA', washington: 'WA', 'west virginia': 'WV', wisconsin: 'WI', wyoming: 'WY',
	'puerto rico': 'PR'
};

function cleanState(value: unknown): string | null {
	if (typeof value !== 'string') return null;
	const v = value.trim();
	if (US_STATES.has(v.toUpperCase()) && v.length === 2) return v.toUpperCase();
	return STATE_NAMES[v.toLowerCase()] ?? null;
}

async function fetchJson(url: string, timeoutMs = 20000): Promise<unknown> {
	const res = await fetch(url, {
		headers: { accept: 'application/json', 'user-agent': 'NoSpamCalls/1.0 (+https://nospamcalls.org)' },
		signal: AbortSignal.timeout(timeoutMs)
	});
	if (!res.ok) throw new Error(`${url.split('?')[0]} returned ${res.status}`);
	return res.json();
}

/** FCC Consumer Complaints Data (Socrata dataset 3xyp-aqkj), issue = "Unwanted Calls". */
export async function fetchFccComplaints(sinceIso: string, limit = 5000, before?: string, offset = 0, onPage?: (size: number) => void): Promise<Complaint[]> {
	const where = `issue='Unwanted Calls' AND ticket_created >= '${sinceIso.slice(0, 19)}'` +
		(before ? ` AND ticket_created < '${before.slice(0, 19)}'` : '');
	const url =
		'https://opendata.fcc.gov/resource/3xyp-aqkj.json?' +
		new URLSearchParams({
			$select:
				'id,ticket_created,issue_date,caller_id_number,advertiser_business_phone_number,type_of_call_or_messge,type_of_property_goods_or_services,city,state',
			$where: where,
			$order: 'ticket_created DESC, id DESC',
			$offset: String(offset),
			$limit: String(limit)
		}).toString();
	const rows = (await fetchJson(url, 30000)) as Record<string, unknown>[];
	const out: Complaint[] = [];
	if (!Array.isArray(rows)) throw new Error('Unexpected FCC response');
	onPage?.(rows.length);
	for (const row of rows) {
		const id = typeof row.id === 'string' ? row.id : null;
		const at = validDate(row.ticket_created) ?? validDate(row.issue_date);
		if (!id || !at) continue;
		const numbers = new Set<string>();
		for (const raw of [row.caller_id_number, row.advertiser_business_phone_number]) {
			const e164 = validUsNumber(raw);
			if (e164) numbers.add(e164);
		}
		for (const e164 of numbers) {
			out.push({
				source: 'fcc',
				id: `${id}:${e164}`,
				e164,
				subject: cleanText(row.type_of_property_goods_or_services),
				method: cleanText(row.type_of_call_or_messge, 60),
				city: cleanText(row.city, 60),
				state: cleanState(row.state),
				at
			});
		}
	}
	return out;
}

/** FTC Do Not Call Reported Calls Data API (api.ftc.gov/v0/dnc-complaints). */
export async function fetchFtcComplaints(sinceIso: string, maxPages = 4, through = new Date().toISOString(), startPage = 0, onPage?: (size: number) => void): Promise<Complaint[]> {
	const key = process.env.FTC_API_KEY || 'DEMO_KEY';
	const since = sinceIso.slice(0, 10);
	const out: Complaint[] = [];
	for (let page = 0; page < maxPages; page++) {
		const url =
			'https://api.ftc.gov/v0/dnc-complaints?' +
			new URLSearchParams({
				api_key: key,
				items_per_page: '50',
				offset: String((startPage + page) * 50),
				created_date_from: `"${since} 00:00:00"`,
				created_date_to: `"${through.slice(0, 10)} 23:59:59"`,
				sort_order: 'DESC'
			}).toString();
		const body = (await fetchJson(url)) as { data?: { id?: string; attributes?: Record<string, unknown> }[] };
		if (!Array.isArray(body?.data)) throw new Error('Unexpected FTC response');
		const data = body.data;
		onPage?.(data.length);
		for (const item of data) {
			const a = item.attributes ?? {};
			const id = typeof item.id === 'string' && /^[a-f0-9]{16,64}$/.test(item.id) ? item.id : null;
			const e164 = validUsNumber(a['company-phone-number']);
			const at = validDate(a['created-date']) ?? validDate(a['violation-date']);
			if (!id || !e164 || !at) continue;
			const robo = a['recorded-message-or-robocall'];
			out.push({
				source: 'ftc',
				id,
				e164,
				subject: cleanText(a.subject),
				method: robo === 'Y' ? 'Robocall / recorded message' : robo === 'N' ? 'Live caller' : null,
				city: cleanText(a['consumer-city'], 60),
				state: cleanState(a['consumer-state']),
				at
			});
		}
		if (data.length < 50) break;
	}
	return out;
}

/** Each batch reserves complaint IDs and updates the directory in one statement.
 * Retrying an interrupted run cannot skip IDs from a rolled-back aggregate update. */
export async function upsertComplaints(complaints: Complaint[]): Promise<{ newComplaints: number; numbers: number }> {
	if (!complaints.length) return { newComplaints: 0, numbers: 0 };
	await ensureSchema();
	const sql = sqlClient();
	const touched = new Set<string>();
	let newComplaints = 0;
	for (let i = 0; i < complaints.length; i += 500) {
		const chunk = complaints.slice(i, i + 500);
		const results = await sql`
			WITH incoming AS (
				SELECT DISTINCT ON (source, id) *
				FROM jsonb_to_recordset(${JSON.stringify(chunk)}::jsonb)
					AS c(source text, id text, e164 text, subject text, method text, city text, state text, at timestamptz)
				ORDER BY source, id, at DESC
			), inserted AS (
				INSERT INTO gov_complaint_ids (source, complaint_id, e164)
				SELECT source, id, e164 FROM incoming ORDER BY source, id
				ON CONFLICT DO NOTHING RETURNING source, complaint_id
			), fresh AS (
				SELECT c.* FROM incoming c JOIN inserted i ON i.source=c.source AND i.complaint_id=c.id
			), totals AS (
				SELECT e164, count(*) FILTER (WHERE source='ftc') AS ftc,
					count(*) FILTER (WHERE source='fcc') AS fcc, count(*) AS n,
					(array_agg(subject ORDER BY at DESC, id) FILTER (WHERE subject IS NOT NULL))[1] AS subject,
					(array_agg(method ORDER BY at DESC, id) FILTER (WHERE method IS NOT NULL))[1] AS method,
					(array_agg(city ORDER BY at DESC, id) FILTER (WHERE city IS NOT NULL))[1] AS city,
					(array_agg(state ORDER BY at DESC, id) FILTER (WHERE state IS NOT NULL))[1] AS state,
					min(at) AS first_at, max(at) AS last_at FROM fresh GROUP BY e164
			), written AS (
				INSERT INTO gov_spam_numbers AS g (e164, ftc_count, fcc_count, total_gov_count, top_subject, top_method, sample_city, sample_state, first_reported_at, last_reported_at, updated_at)
				SELECT e164, ftc, fcc, n, subject, method, city, state, first_at, last_at, NOW()
				FROM totals ORDER BY e164
				ON CONFLICT (e164) DO UPDATE SET
				ftc_count = g.ftc_count + EXCLUDED.ftc_count,
				fcc_count = g.fcc_count + EXCLUDED.fcc_count,
				total_gov_count = g.total_gov_count + EXCLUDED.total_gov_count,
				top_subject = CASE WHEN EXCLUDED.last_reported_at >= g.last_reported_at THEN COALESCE(EXCLUDED.top_subject, g.top_subject) ELSE COALESCE(g.top_subject, EXCLUDED.top_subject) END,
				top_method = CASE WHEN EXCLUDED.last_reported_at >= g.last_reported_at THEN COALESCE(EXCLUDED.top_method, g.top_method) ELSE COALESCE(g.top_method, EXCLUDED.top_method) END,
				sample_city = CASE WHEN EXCLUDED.last_reported_at >= g.last_reported_at THEN COALESCE(EXCLUDED.sample_city, g.sample_city) ELSE COALESCE(g.sample_city, EXCLUDED.sample_city) END,
				sample_state = CASE WHEN EXCLUDED.last_reported_at >= g.last_reported_at THEN COALESCE(EXCLUDED.sample_state, g.sample_state) ELSE COALESCE(g.sample_state, EXCLUDED.sample_state) END,
				first_reported_at = LEAST(g.first_reported_at, EXCLUDED.first_reported_at),
				last_reported_at = GREATEST(g.last_reported_at, EXCLUDED.last_reported_at),
				updated_at = NOW()
				RETURNING e164
			)
			SELECT t.e164, t.n::int AS added FROM totals t JOIN written USING (e164)`;
		for (const row of results) {
			touched.add(row.e164);
			newComplaints += Number(row.added);
		}
	}
	return { newComplaints, numbers: touched.size };
}

export async function ingestGovComplaints(opts: { days?: number; fccLimit?: number; ftcPages?: number } = {}) {
	const since = new Date(Date.now() - (opts.days ?? 3) * 86400000).toISOString();
	const result = {
		fcc: { fetched: 0, error: null as string | null },
		ftc: { fetched: 0, error: null as string | null },
		newComplaints: 0,
		numbersTouched: 0,
		totalNumbers: 0
	};
	const all: Complaint[] = [];
	try {
		const rows = await fetchFccComplaints(since, opts.fccLimit ?? 5000);
		result.fcc.fetched = rows.length;
		all.push(...rows);
	} catch (err) {
		result.fcc.error = String((err as Error).message ?? err);
	}
	try {
		const rows = await fetchFtcComplaints(since, opts.ftcPages ?? 4);
		result.ftc.fetched = rows.length;
		all.push(...rows);
	} catch (err) {
		result.ftc.error = String((err as Error).message ?? err);
	}
	const saved = await upsertComplaints(all);
	result.newComplaints = saved.newComplaints;
	result.numbersTouched = saved.numbers;
	const count = await sqlClient()`SELECT count(*)::int AS n FROM gov_spam_numbers`;
	result.totalNumbers = Number((count[0] as { n: number }).n);
	return result;
}

function normalizeRow(row: Record<string, unknown>): GovNumber {
	const iso = (v: unknown) => (v ? new Date(String(v)).toISOString() : null);
	return {
		e164: String(row.e164),
		ftc_count: Number(row.ftc_count),
		fcc_count: Number(row.fcc_count),
		total_gov_count: Number(row.total_gov_count),
		top_subject: (row.top_subject as string) ?? null,
		top_method: (row.top_method as string) ?? null,
		sample_city: (row.sample_city as string) ?? null,
		sample_state: (row.sample_state as string) ?? null,
		first_reported_at: iso(row.first_reported_at),
		last_reported_at: iso(row.last_reported_at)
	};
}

export async function getGovNumber(e164: string): Promise<GovNumber | null> {
	await ensureSchema();
	const rows = await sqlClient()`SELECT * FROM gov_spam_numbers WHERE e164 = ${e164}`;
	return rows.length ? normalizeRow(rows[0] as Record<string, unknown>) : null;
}

/** Most-complained-about numbers in the last N days (ties broken by recency). */
export async function topGovNumbers(limit = 100, days = 30, minCount = 1): Promise<GovNumber[]> {
	await ensureSchema();
	const since = new Date(Date.now() - days * 86400000).toISOString();
	const rows = await sqlClient()`
		SELECT * FROM gov_spam_numbers
		WHERE last_reported_at >= ${since} AND total_gov_count >= ${minCount}
		ORDER BY total_gov_count DESC, last_reported_at DESC
		LIMIT ${limit}`;
	return (rows as Record<string, unknown>[]).map(normalizeRow);
}

export async function recentGovNumbers(limit = 8): Promise<GovNumber[]> {
	await ensureSchema();
	const rows = await sqlClient()`SELECT * FROM gov_spam_numbers ORDER BY last_reported_at DESC NULLS LAST LIMIT ${limit}`;
	return (rows as Record<string, unknown>[]).map(normalizeRow);
}

export async function sitemapGovNumbers(limit = 500): Promise<string[]> {
	await ensureSchema();
	const rows = await sqlClient()`
		SELECT e164 FROM gov_spam_numbers WHERE total_gov_count >= 2
		ORDER BY total_gov_count DESC, last_reported_at DESC LIMIT ${limit}`;
	return (rows as { e164: string }[]).map((r) => r.e164);
}

export async function govStats(): Promise<{ numbers: number; complaints: number; lastIngest: string | null }> {
	await ensureSchema();
	const rows = await sqlClient()`
		SELECT (SELECT count(*)::int FROM gov_spam_numbers) AS numbers,
		       (SELECT count(*)::int FROM gov_complaint_ids) AS complaints,
		       (SELECT max(updated_at) FROM gov_spam_numbers) AS last_ingest`;
	const r = rows[0] as { numbers: number; complaints: number; last_ingest: unknown };
	return {
		numbers: Number(r.numbers),
		complaints: Number(r.complaints),
		lastIngest: r.last_ingest ? new Date(String(r.last_ingest)).toISOString() : null
	};
}

/** Most-reported numbers whose caller ID starts with a given US area code (all time in our data). */
export type AreaCodeGov = {
	numbers: GovNumber[];
	total: number;
	complaints: number;
	latest: string | null;
	subjects: { label: string; numbers: number; complaints: number }[];
};

export async function govNumbersByAreaCode(npa: string, limit = 10): Promise<AreaCodeGov> {
	const empty: AreaCodeGov = { numbers: [], total: 0, complaints: 0, latest: null, subjects: [] };
	if (!/^\d{3}$/.test(npa)) return empty;
	await ensureSchema();
	const sql = sqlClient();
	const prefix = `+1${npa}%`;
	const [rows, agg, subjects] = await Promise.all([
		sql`SELECT * FROM gov_spam_numbers WHERE e164 LIKE ${prefix}
			ORDER BY total_gov_count DESC, last_reported_at DESC NULLS LAST LIMIT ${limit}`,
		sql`SELECT count(*)::int AS total, coalesce(sum(total_gov_count),0)::int AS complaints, max(last_reported_at) AS latest
			FROM gov_spam_numbers WHERE e164 LIKE ${prefix}`,
		Promise.resolve(
			sql`SELECT top_subject AS label, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
				FROM gov_spam_numbers WHERE e164 LIKE ${prefix} AND top_subject IS NOT NULL AND top_subject <> ''
				GROUP BY 1 ORDER BY complaints DESC, numbers DESC LIMIT 5`
		).catch((err: unknown) => {
			console.error("area-code subject query failed", err);
			return [] as unknown[];
		})
	]);
	const a = agg[0] as { total: number; complaints: number; latest: unknown };
	const latestDate = a.latest ? new Date(a.latest as string) : null;
	const latest = latestDate && !Number.isNaN(latestDate.getTime()) ? latestDate.toISOString() : null;
	return {
		numbers: (rows as Record<string, unknown>[]).map(normalizeRow),
		total: Number(a.total),
		complaints: Number(a.complaints),
		latest,
		subjects: (subjects as { label: string; numbers: unknown; complaints: unknown }[]).map((r) => ({
			label: String(r.label),
			numbers: Number(r.numbers),
			complaints: Number(r.complaints)
		}))
	};
}

export type StateSummary = {
	numbers: number;
	complaints: number;
	top: GovNumber[];
	subjects: { label: string; numbers: number; complaints: number }[];
	areaCodes: { npa: string; numbers: number; complaints: number }[];
};

/**
 * Live figures for one state page. "Reported from" uses sample_state, the consumer's state on the most recent
 * FTC/FCC complaint for each number. Area-code figures count caller numbers that start with the state's area codes.
 */
export async function govStateSummary(state: string, npas: string[]): Promise<StateSummary> {
	const empty: StateSummary = { numbers: 0, complaints: 0, top: [], subjects: [], areaCodes: [] };
	if (!/^[A-Z]{2}$/.test(state)) return empty;
	const codes = npas.filter((n) => /^\d{3}$/.test(n));
	await ensureSchema();
	const sql = sqlClient();
	const [totals, top, subjects, areaCodes] = await Promise.all([
		sql`SELECT count(*)::int AS numbers, coalesce(sum(total_gov_count),0)::int AS complaints
			FROM gov_spam_numbers WHERE sample_state = ${state}`,
		sql`SELECT * FROM gov_spam_numbers WHERE sample_state = ${state}
			ORDER BY total_gov_count DESC, last_reported_at DESC NULLS LAST LIMIT 15`,
		sql`SELECT top_subject AS label, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
			FROM gov_spam_numbers WHERE sample_state = ${state} AND top_subject IS NOT NULL AND top_subject <> ''
			GROUP BY 1 ORDER BY complaints DESC LIMIT 8`,
		codes.length
			? sql`SELECT substring(e164 from 3 for 3) AS npa, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
				FROM gov_spam_numbers WHERE e164 LIKE '+1%' AND substring(e164 from 3 for 3) = ANY(${codes}::text[])
				GROUP BY 1 ORDER BY complaints DESC`
			: Promise.resolve([])
	]);
	const t = totals[0] as Record<string, unknown>;
	const num = <T extends Record<string, unknown>>(rows: unknown[]) =>
		(rows as T[]).map((r) => ({ ...r, numbers: Number(r.numbers), complaints: Number(r.complaints) }));
	return {
		numbers: Number(t.numbers),
		complaints: Number(t.complaints),
		top: (top as Record<string, unknown>[]).map(normalizeRow),
		subjects: num<{ label: string; numbers: number; complaints: number }>(subjects as unknown[]),
		areaCodes: num<{ npa: string; numbers: number; complaints: number }>(areaCodes as unknown[])
	};
}

export type DataIndex = {
	numbers: number;
	complaints: number;
	fccNumbers: number;
	ftcNumbers: number;
	fccComplaints: number;
	ftcComplaints: number;
	repeatNumbers: number;
	firstComplaint: string | null;
	latestComplaint: string | null;
	lastIngest: string | null;
	top: GovNumber[];
	areaCodes: { npa: string; numbers: number; complaints: number }[];
	states: { state: string; numbers: number; complaints: number }[];
	subjects: { label: string; numbers: number; complaints: number }[];
	methods: { label: string; numbers: number; complaints: number }[];
};

/** Live aggregates for the public /spam-call-data index. All figures are computed from gov_spam_numbers. */
export async function dataIndex(): Promise<DataIndex> {
	await ensureSchema();
	const sql = sqlClient();
	const [totals, top, areaCodes, states, subjects, methods] = await Promise.all([
		sql`SELECT count(*)::int AS numbers,
				coalesce(sum(total_gov_count),0)::int AS complaints,
				count(*) FILTER (WHERE fcc_count > 0)::int AS fcc_numbers,
				count(*) FILTER (WHERE ftc_count > 0)::int AS ftc_numbers,
				coalesce(sum(fcc_count),0)::int AS fcc_complaints,
				coalesce(sum(ftc_count),0)::int AS ftc_complaints,
				count(*) FILTER (WHERE total_gov_count >= 2)::int AS repeat_numbers,
				min(first_reported_at) AS first_complaint,
				max(last_reported_at) AS latest_complaint,
				max(updated_at) AS last_ingest
			FROM gov_spam_numbers`,
		sql`SELECT * FROM gov_spam_numbers ORDER BY total_gov_count DESC, last_reported_at DESC NULLS LAST LIMIT 25`,
		sql`SELECT substring(e164 from 3 for 3) AS npa, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
			FROM gov_spam_numbers WHERE e164 LIKE '+1%' GROUP BY 1 ORDER BY complaints DESC, numbers DESC LIMIT 15`,
		sql`SELECT sample_state AS state, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
			FROM gov_spam_numbers WHERE sample_state ~ '^[A-Z]{2}$' GROUP BY 1 ORDER BY complaints DESC LIMIT 15`,
		sql`SELECT top_subject AS label, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
			FROM gov_spam_numbers WHERE top_subject IS NOT NULL AND top_subject <> '' GROUP BY 1 ORDER BY complaints DESC LIMIT 12`,
		sql`SELECT top_method AS label, count(*)::int AS numbers, sum(total_gov_count)::int AS complaints
			FROM gov_spam_numbers WHERE top_method IS NOT NULL AND top_method <> '' GROUP BY 1 ORDER BY complaints DESC LIMIT 8`
	]);
	const t = totals[0] as Record<string, unknown>;
	const iso = (v: unknown) => (v ? new Date(String(v)).toISOString() : null);
	const num = <T extends Record<string, unknown>>(rows: unknown[]) =>
		(rows as T[]).map((r) => ({ ...r, numbers: Number(r.numbers), complaints: Number(r.complaints) }));
	return {
		numbers: Number(t.numbers),
		complaints: Number(t.complaints),
		fccNumbers: Number(t.fcc_numbers),
		ftcNumbers: Number(t.ftc_numbers),
		fccComplaints: Number(t.fcc_complaints),
		ftcComplaints: Number(t.ftc_complaints),
		repeatNumbers: Number(t.repeat_numbers),
		firstComplaint: iso(t.first_complaint),
		latestComplaint: iso(t.latest_complaint),
		lastIngest: iso(t.last_ingest),
		top: (top as Record<string, unknown>[]).map(normalizeRow),
		areaCodes: num<{ npa: string; numbers: number; complaints: number }>(areaCodes),
		states: num<{ state: string; numbers: number; complaints: number }>(states),
		subjects: num<{ label: string; numbers: number; complaints: number }>(subjects),
		methods: num<{ label: string; numbers: number; complaints: number }>(methods)
	};
}

/** Replay one completed UTC calendar day. Keep the interactive site and scheduled job independent. */
export async function replayDay(day: string, source: 'fcc' | 'ftc', apply = false, startPage = 0) {
	const start = new Date(day + 'T00:00:00Z');
	const end = new Date(+start + 86400000);
	if (!/^\d{4}-\d\d-\d\d$/.test(day) || !Number.isFinite(+start) ||
			start.toISOString().slice(0, 10) !== day || +end > Date.now() ||
			!['fcc', 'ftc'].includes(source) || !Number.isSafeInteger(startPage) || startPage < 0) {
		throw new Error('Expected a completed calendar day, a valid source and a non-negative page');
	}
	const size = source === 'fcc' ? 1000 : 50;
	let added = 0;
	let valid = 0;
	let previous = '';
	for (let page = startPage; page < startPage + 500; page++) {
		let raw = 0;
		const count = (n: number) => { raw = n; };
		const rows = source === 'fcc'
			? await fetchFccComplaints(start.toISOString(), size, end.toISOString(), page * size, count)
			: await fetchFtcComplaints(start.toISOString(), 1, end.toISOString(), page, count);
		if (rows.some((r) => r.at.slice(0, 10) !== day)) throw new Error('Source returned a different day');
		const ids = rows.map((r) => r.id).join(',');
		if (ids && ids === previous) throw new Error('Source repeated a page');
		previous = ids;
		valid += rows.length;
		if (apply) added += (await upsertComplaints(rows)).newComplaints;
		if (raw < size) return { day, source, apply, valid, added, lastPage: page };
		if (apply) console.log({ day, source, nextPage: page + 1 });
		await new Promise((resolve) => setTimeout(resolve, 300));
	}
	throw new Error('Page limit reached. Resume at the next page.');
}
