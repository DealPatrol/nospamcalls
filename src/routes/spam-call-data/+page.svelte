<script lang="ts">
	import SeoHead from "#lib/components/SeoHead.svelte";
	import Breadcrumbs from "#lib/components/Breadcrumbs.svelte";
	import Faq from "#lib/components/Faq.svelte";
	import EmailCaptureBar from "#lib/components/EmailCaptureBar.svelte";
	import UnlockGate from "#lib/components/UnlockGate.svelte";
	import { breadcrumbJsonLd, faqJsonLd, type Crumb } from "#lib/seo";
	import { e164ToSlug, formatNational } from "#lib/phone";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
	const idx = $derived(data.index);
	const crumbs: Crumb[] = [
		{ href: "/", label: "Home" },
		{ href: "/spam-call-data", label: "Spam call data index" }
	];
	const nf = (n: number) => n.toLocaleString("en-US");
	const day = (iso: string | null) =>
		iso ? new Date(iso).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/Chicago" }) : "—";
	const year = $derived(data.year);
	const fallback = $derived(data.fallback);
	const title = $derived(`List of Scammer Phone Numbers ${year} (Free US FCC & FTC Data)`);
	const description = $derived(
		idx
			? `Free ${year} list of ${nf(idx.numbers)} US scammer & spam phone numbers from ${nf(idx.complaints)} FCC and FTC complaints. Browse top numbers, area codes, and download CSV.`
			: fallback
				? `Free ${year} list of spam and scammer phone numbers reported to the FCC in the last 30 days. See complaint counts and check or block any number.`
				: `Free ${year} list of the most-reported US scammer and robocall phone numbers from public FCC Consumer Complaints and FTC Do Not Call data. Updated daily.`
	);
	const canonical = $derived(`${data.origin}/spam-call-data`);
	const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1)}%` : "—");

	const faqs = $derived([
		{
			q: "Where can I get a free list of scammer phone numbers in the US?",
			a: !idx && fallback
				? "This page is temporarily showing the most-reported caller ID numbers from public FCC Consumer Complaints data for the last 30 days. NoSpamCalls normally combines that data with FTC Do Not Call Reported Calls. Because scammers frequently spoof caller ID, treat any number list as a warning signal rather than proof of who placed a call."
				: !idx
				? "You can look up a phone number free on NoSpamCalls or check the public FCC Consumer Complaints and FTC Do Not Call Reported Calls datasets directly. The combined list on this page is temporarily unavailable. Because scammers frequently spoof caller ID, treat any number list as a warning signal rather than proof of who placed a call."
				: "You can browse the Top 25 most-reported U.S. spam and scam numbers right on this page, look up any number free on NoSpamCalls, or unlock the free Top-500 CSV and Top-100 .vcf phone blocklist with one email. All counts come from public FCC Consumer Complaints and FTC Do Not Call Reported Calls data. Because scammers frequently spoof caller ID, treat any number list as a warning signal rather than proof of who placed a call."
		},
		{
			q: "What number gets the most spam call complaints right now?",
			a: !idx && fallback?.numbers[0]
				? `In FCC Consumer Complaints data covering caller IDs over the last 30 days, ${formatNational(fallback.numbers[0].e164)} is the most-reported number, with ${nf(fallback.numbers[0].count)} complaints. This temporary view excludes FTC data. Caller ID can be spoofed, so the number may not belong to the company that called.`
				: idx && idx.top[0]
				? `In our current data, ${formatNational(idx.top[0].e164)} has the most federal complaints: ${nf(idx.top[0].total_gov_count)}${idx.top[0].top_subject ? `, mostly about “${idx.top[0].top_subject}”` : ""}. Caller ID can be spoofed, so the number may not belong to the company that called.`
				: "The combined FCC and FTC list is temporarily unavailable. You can check the public FCC Consumer Complaints dataset linked on this page."
		},
		{
			q: "Where does this spam call data come from?",
			a: "From two public federal sources: the FCC Consumer Complaints open dataset (complaints with the issue “Unwanted Calls”) and the FTC Do Not Call Reported Calls Data API. NoSpamCalls refreshes both every day and counts each complaint once."
		},
		{
			q: "Why do toll-free area codes like 866, 877, and 833 rank so high?",
			a: "Many complaints are about calls showing toll-free caller IDs, which are cheap to obtain in bulk and often used by robocall campaigns. The area code shown is the caller ID on the complaint, not where the caller really is."
		},
		{
			q: "Can I use or cite this data?",
			a: "Yes. Please cite “NoSpamCalls Spam Call Data Index” with a link to this page and note that it is built from FCC and FTC consumer complaints, which are unverified reports."
		}
	]);

	const datasetLd = $derived({
		"@context": "https://schema.org",
		"@type": "Dataset",
		name: `NoSpamCalls US Scammer & Spam Phone Number List (${year})`,
		description,
		url: canonical,
		keywords: [
			`list of scammer phone numbers ${year}`,
			"scammer phone numbers",
			"US spam call list",
			"robocalls",
			"FCC complaints",
			"FTC Do Not Call",
			"phone scams"
		],
		creator: { "@type": "Organization", name: "NoSpamCalls", url: data.origin },
		isAccessibleForFree: true,
		...(idx?.lastIngest ? { dateModified: idx.lastIngest } : {}),
		...(idx?.firstComplaint && idx?.latestComplaint
			? { temporalCoverage: `${idx.firstComplaint.slice(0, 10)}/${idx.latestComplaint.slice(0, 10)}` }
			: {}),
		spatialCoverage: { "@type": "Place", name: "United States" },
		isBasedOn: [
			"https://opendata.fcc.gov/Consumer/CGB-Consumer-Complaints-Data/3xyp-aqkj",
			"https://catalog.data.gov/dataset/do-not-call-dnc-reported-calls-data-api"
		],
		variableMeasured: ["Federal complaint count per phone number", "FCC complaints", "FTC Do Not Call reports", "Complaint topic", "Call type"]
	});
</script>

<SeoHead
	{title}
	{description}
	{canonical}
	jsonLd={[breadcrumbJsonLd(data.origin, crumbs), datasetLd, faqJsonLd(faqs)]}
/>
<Breadcrumbs {crumbs} />

<h1>List of Scammer Phone Numbers ({year}): Live US Spam Call Data</h1>

{#if !idx}
	<div class="answer-box">
		<p class="answer-label">In short</p>
		<p>
			NoSpamCalls compiles a free U.S. list of reported spam and scammer phone numbers from two public federal datasets:
			<a href="https://opendata.fcc.gov/Consumer/CGB-Consumer-Complaints-Data/3xyp-aqkj" rel="noopener noreferrer">FCC Consumer Complaints Data</a>
			and the <a href="https://catalog.data.gov/dataset/do-not-call-dnc-reported-calls-data-api" rel="noopener noreferrer">FTC Do Not Call Reported Calls Data API</a>.
			{#if fallback}
				Our combined index is temporarily unavailable, so the table below is taken directly from the FCC’s public data.
			{:else}
				The live table is temporarily unavailable.
			{/if}
			You can also <a href="/#lookup">look up a phone number</a>,
			<a href="/blocklist">build a free blocklist</a>, browse the <a href="/area-code">area-code directory</a>,
			or check our <a href="/scams">phone scam guides</a>.
		</p>
	</div>
	{#if fallback}
		<section>
			<h2>Top {fallback.numbers.length} caller IDs reported to the FCC in the last 30 days</h2>
			<p class="muted">
				FCC unwanted-call complaints since {day(fallback.since)}, counting only the caller ID field. These counts do not include FTC reports or advertiser phone numbers.
			</p>
			<div class="table-wrap">
				<table class="data-table">
					<thead><tr><th>#</th><th>Number</th><th>FCC complaints</th><th>Latest FCC complaint</th></tr></thead>
					<tbody>
						{#each fallback.numbers as n, i (n.e164)}
							<tr>
								<td>{i + 1}</td>
								<td><a href="/number/{e164ToSlug(n.e164)}">{formatNational(n.e164)}</a></td>
								<td>{nf(n.count)}</td>
								<td>{day(n.lastReported)}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<p class="muted">Complaints are unverified consumer reports. Caller ID is frequently spoofed, so a number here may not belong to the person or company that called.</p>
		</section>
	{/if}
	<EmailCaptureBar
		headline="Get the weekly spam call report — free"
		sub="New top spam numbers, scam topics on the rise, and new TCPA settlements, in one short weekly email."
		leadMagnet="data_index"
		contextValue="weekly_report"
		button="Send me the report"
		unlockedText="You’ll get the weekly spam call report."
		alwaysAsk
	/>
{:else}
	<div class="answer-box">
		<p class="answer-label">In short</p>
		<p>
			NoSpamCalls tracks <strong>{nf(idx.numbers)}</strong> phone numbers named in <strong>{nf(idx.complaints)}</strong> FCC and FTC
			unwanted-call complaints. <strong>{nf(idx.repeatNumbers)}</strong> numbers have two or more complaints. The most-reported number
			right now is <a href={`/number/${e164ToSlug(idx.top[0].e164)}`}>{formatNational(idx.top[0].e164)}</a> with
			{nf(idx.top[0].total_gov_count)} complaints. The latest complaint in the data is from {day(idx.latestComplaint)}.
		</p>
	</div>

	<div class="stat-grid">
		<div class="stat-box"><strong>{nf(idx.numbers)}</strong>unique reported numbers</div>
		<div class="stat-box"><strong>{nf(idx.complaints)}</strong>federal complaints counted</div>
		<div class="stat-box"><strong>{nf(idx.fccComplaints)}</strong>FCC complaints ({pct(idx.fccComplaints, idx.complaints)})</div>
		<div class="stat-box"><strong>{nf(idx.ftcComplaints)}</strong>FTC Do Not Call reports ({pct(idx.ftcComplaints, idx.complaints)})</div>
		<div class="stat-box"><strong>{nf(idx.repeatNumbers)}</strong>numbers with 2+ complaints</div>
		<div class="stat-box"><strong>{day(idx.latestComplaint)}</strong>latest complaint</div>
	</div>

	<section>
		<h2>Top 25 most-reported spam numbers</h2>
		<div class="table-wrap">
			<table class="data-table">
				<thead><tr><th>#</th><th>Number</th><th>Federal complaints</th><th>FCC / FTC</th><th>Latest topic</th><th>Call type</th><th>Latest complaint</th></tr></thead>
				<tbody>
					{#each idx.top as n, i}
						<tr>
							<td>{i + 1}</td>
							<td><a href={`/number/${e164ToSlug(n.e164)}`}>{formatNational(n.e164)}</a></td>
							<td>{nf(n.total_gov_count)}</td>
							<td>{n.fcc_count} / {n.ftc_count}</td>
							<td>{n.top_subject ?? "—"}</td>
							<td>{n.top_method ?? "—"}</td>
							<td>{day(n.last_reported_at)}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<UnlockGate
			headline="Download the top 500 spam numbers (CSV) — free"
			sub="One email unlocks the CSV and every free download on NoSpamCalls, plus weekly spam alerts."
			leadMagnet="data_index"
			button="Unlock CSV"
		>
			<div class="btn-row">
				<a class="btn" href="/api/top-spam-numbers.csv" download>Download top 500 (CSV)</a>
				<a class="btn secondary" href="/api/blocklist.vcf?includeTop=1" download="nospamcalls-blocklist.vcf">Top-100 blocklist (.vcf)</a>
			</div>
		</UnlockGate>
	</section>

	<div class="hero-grid">
		<section>
			<h2>Top 15 caller area codes in complaints</h2>
			<p class="muted">Area code of the caller ID on the complaint. Caller IDs are often spoofed or toll-free.</p>
			<table class="data-table">
				<thead><tr><th>Area code</th><th>Numbers</th><th>Complaints</th></tr></thead>
				<tbody>
					{#each idx.areaCodes as a}
						<tr>
							<td>{#if data.areaPages[a.npa]}<a href={`/area-code/${a.npa}`}>{a.npa}</a>{:else}{a.npa}{/if}</td>
							<td>{nf(a.numbers)}</td>
							<td>{nf(a.complaints)}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</section>
		<section>
			<h2>Top 15 complainant states</h2>
			<p class="muted">State of the person who complained (latest complaint location recorded per number).</p>
			<table class="data-table">
				<thead><tr><th>State</th><th>Numbers reported</th><th>Complaints on those numbers</th></tr></thead>
				<tbody>
					{#each idx.states as st}
						<tr><td>{st.state}</td><td>{nf(st.numbers)}</td><td>{nf(st.complaints)}</td></tr>
					{/each}
				</tbody>
			</table>
		</section>
	</div>

	<div class="hero-grid">
		<section>
			<h2>Top complaint topics</h2>
			<table class="data-table">
				<thead><tr><th>Topic (latest per number)</th><th>Numbers</th><th>Complaints</th></tr></thead>
				<tbody>
					{#each idx.subjects as s}<tr><td>{s.label}</td><td>{nf(s.numbers)}</td><td>{nf(s.complaints)}</td></tr>{/each}
				</tbody>
			</table>
		</section>
		<section>
			<h2>Call methods</h2>
			<table class="data-table">
				<thead><tr><th>Method (latest per number)</th><th>Numbers</th><th>Complaints</th></tr></thead>
				<tbody>
					{#each idx.methods as m}<tr><td>{m.label}</td><td>{nf(m.numbers)}</td><td>{nf(m.complaints)}</td></tr>{/each}
				</tbody>
			</table>
		</section>
	</div>

	<EmailCaptureBar
		headline="Get the weekly spam call report — free"
		sub="New top spam numbers, scam topics on the rise, and new TCPA settlements, in one short weekly email."
		leadMagnet="data_index"
		contextValue="weekly_report"
		button="Send me the report"
		unlockedText="You’ll get the weekly spam call report."
		alwaysAsk
	/>

	<section class="prose">
		<h2>Data methodology &amp; official sources</h2>
		<ul>
			<li>
				<strong>FCC:</strong> <a href="https://opendata.fcc.gov/Consumer/CGB-Consumer-Complaints-Data/3xyp-aqkj" rel="noopener noreferrer">Consumer Complaints Data</a>
				(issue “Unwanted Calls”), using the caller ID and advertiser phone number fields.
			</li>
			<li>
				<strong>FTC:</strong> <a href="https://catalog.data.gov/dataset/do-not-call-dnc-reported-calls-data-api" rel="noopener noreferrer">Do Not Call Reported Calls Data</a>
				via the public <code>api.ftc.gov/v0/dnc-complaints</code> API.
			</li>
			<li>Refreshed daily. Each complaint is counted once (deduplicated by its official complaint ID).</li>
			<li>Rows with invalid, fictional (555), or malformed U.S. numbers are excluded.</li>
			<li>
				Complaints are unverified consumer reports. Caller ID is frequently spoofed, so a number here may not belong to the
				company that called. Topics and call types are the latest reported for each number.
			</li>
			<li>FTC coverage is currently smaller than FCC coverage because of public API rate limits.</li>
			<li>Data range in this index: {day(idx.firstComplaint)} to {day(idx.latestComplaint)}. Last refresh: {day(idx.lastIngest)}.</li>
		</ul>
		<h2>How to cite</h2>
		<pre class="code">NoSpamCalls. “Live US Spam Call &amp; Robocall Data Index.” {data.origin}/spam-call-data (accessed {day(new Date().toISOString())}). Built from FCC Consumer Complaints and FTC Do Not Call Reported Calls data.</pre>
	</section>
{/if}

<section class="prose">
	<h2>What to do if you got a call from a listed number</h2>
	<ol>
		<li>If you don’t recognize the caller, let the call go to voicemail. Don’t share personal or financial information with an unexpected caller.</li>
		<li>If the caller says they represent your bank, a company, or a government agency, contact that organization yourself using a phone number or website you already know.</li>
		<li>
			Block the number and turn on scam filtering. See the guides for
			<a href="/block-spam-calls/iphone">iPhone</a> and <a href="/block-spam-calls/android">Android</a>.
		</li>
		<li>
			If the call offered to settle debts or lower your credit card interest rate, read about
			<a href="/scams/debt-relief-robocalls">debt relief calls and scams</a>.
		</li>
		<li><a href="/report-spam-calls">Report unwanted calls to the FTC or FCC</a>.</li>
	</ol>
	<p>
		<strong>Not seeing the number that called you?</strong> That doesn’t make it safe. Scammers change and fake caller IDs, and only some unwanted calls are reported to federal agencies. Use the
		<a href="/#lookup">free number lookup</a> for a specific number, or browse by
		<a href="/area-code">area code</a>.
	</p>
</section>

<Faq faqs={faqs} />
<p>Related: <a href="/blocklist">block these numbers</a> · <a href="/get-paid">TCPA settlement and evidence tools</a> · <a href="/compare">best spam blockers compared</a> · <a href="/area-code">area-code directory</a> · <a href="/report-spam-calls">report spam to the FTC and FCC</a></p>
