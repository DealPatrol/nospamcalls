<script lang="ts">
	import Breadcrumbs from "#lib/components/Breadcrumbs.svelte";
	import Disclaimer from "#lib/components/Disclaimer.svelte";
	import SeoHead from "#lib/components/SeoHead.svelte";
	import TopicCta from "#lib/components/TopicCta.svelte";
	import EmailCaptureBar from "#lib/components/EmailCaptureBar.svelte";
	import { AREA_CODE_SOURCE } from "#lib/data/area-codes";
	import { e164ToSlug, formatNational } from "#lib/phone";
	import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, type Crumb } from "#lib/seo";
	import { categoryLabel } from "#lib/categories";
	import { stateByAbbr, stateSpamPath } from "#lib/content/state-spam";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
	const code = $derived(data.code);
	const place = $derived(
		code.kind === "toll-free" ? "U.S. and Canada toll-free" : code.stateName
	);
	const title = $derived(
		code.kind === "toll-free"
			? `${code.npa} calls: toll-free spam or real? Area code ${code.npa} reports`
			: `Area code ${code.npa} spam calls: who keeps calling? (${place})`
	);
	const description = $derived(
		code.kind === "toll-free"
			? `Getting calls from ${code.npa}? It is a toll-free code, not a state, and caller ID can be spoofed. See recent spam reports, look up the full number, and learn how to block it.`
			: `Area code ${code.npa} keeps calling? It’s a real ${place} code, but caller ID can be spoofed. ${data.gov.total ? `See ${data.gov.total.toLocaleString("en-US")} reported ${code.npa} numbers in FTC/FCC complaints and how to stop them.` : "See reported numbers and how to stop the calls."}`
	);
	const headline = $derived(
		code.kind === "toll-free" ? `Area code ${code.npa} (toll-free)` : `Area code ${code.npa} — ${place}`
	);
	const crumbs: Crumb[] = $derived([
		{ href: "/", label: "Home" },
		{ href: "/area-code", label: "Area codes" },
		{ href: `/area-code/${code.npa}`, label: code.npa }
	]);
	const canonical = $derived(`${data.origin}/area-code/${code.npa}`);
	const TOPIC_GUIDES: { match: RegExp; href: string; label: string }[] = [
		{ match: /loan|credit|debt relief|debt consol/i, href: "/scams/loan-you-didnt-apply-for", label: "calls about a loan you didn’t apply for" },
		{ match: /medicare|medical|health|prescription/i, href: "/scams/medicare", label: "Medicare scam calls" },
		{ match: /warrant/i, href: "/scams/car-warranty", label: "car warranty robocalls" },
		{ match: /collect/i, href: "/scams/debt-collector", label: "fake debt collector calls" },
		{ match: /imposter|impersonat|government/i, href: "/scams/social-security", label: "government impostor calls" },
		{ match: /computer|tech/i, href: "/scams/utility-tech-support", label: "tech-support and utility scams" },
		{ match: /politic/i, href: "/scams/political-robocalls", label: "political robocalls" }
	];
	const topSubject = $derived(data.gov.subjects?.[0]?.label ?? "");
	const topicGuides = $derived.by(() => {
		const seen = new Set<string>();
		const out: { href: string; label: string }[] = [];
		for (const s of data.gov.subjects ?? []) {
			const g = TOPIC_GUIDES.find((t) => t.match.test(s.label));
			if (g && !seen.has(g.href)) {
				seen.add(g.href);
				out.push(g);
			}
		}
		return out.slice(0, 3);
	});
	const latestLabel = $derived(
		data.gov.latest
			? new Date(data.gov.latest).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
			: ""
	);
	const faqs = $derived([
		{
			q: `Is area code ${code.npa} a scam?`,
			a:
				code.kind === "toll-free"
					? `No. ${code.npa} is a real toll-free code used by legitimate businesses, but scammers also use and spoof toll-free numbers. Judge the call by what the caller asks for, not by the number: a demand for payment, a code, or personal details is a red flag.`
					: `No. ${code.npa} is a real, in-service area code in ${place}, assigned by NANPA, and most calls from it are ordinary. But scammers and robocallers can use or spoof any area code, so a ${code.npa} number alone does not tell you whether a call is safe. Judge the call by what the caller asks for.`
		},
		{
			q: `Why does ${code.npa} keep calling me?`,
			a: `Repeated calls from different ${code.npa} numbers usually mean an autodialer has your number on a list and is rotating caller IDs, sometimes matching an area code you know so you’ll pick up. Answering, calling back, or pressing a key to “opt out” tells the dialer your line is active. Let unknown calls go to voicemail, block the numbers, and turn on your carrier’s free spam filter.`
		},
		{
			q: `How do I stop spam calls from area code ${code.npa}?`,
			a: `Phones cannot block a whole area code by default, and blocking one number at a time rarely keeps up. Turn on your carrier’s free scam blocking (AT&T ActiveArmor, Verizon Call Filter, or T-Mobile Scam Shield) and your phone’s unknown-caller screening, register at DoNotCall.gov, and report the numbers to the FTC at ReportFraud.ftc.gov.`
		},
		{
			q: `Should I call back a missed call from ${code.npa}?`,
			a: `Only if you recognize the number or were expecting a call. Otherwise, look the full number up first. A real caller will usually leave a voicemail. If a message claims to be from your bank, a government agency, or a company, call the number on its official website or your card instead of the number that called.`
		},
		{
			q: `Does a call from area code ${code.npa} mean the caller is in ${place}?`,
			a: "No. Caller ID can be spoofed. Scammers often display a local or familiar area code even when the call is not coming from there."
		},
		{
			q: `Where does the information on area code ${code.npa} come from?`,
			a: `The numbering facts come from the official NANPA NPA database (file date ${AREA_CODE_SOURCE.fileDate}). Community reports, if any, come from people who submitted numbers to NoSpamCalls. We do not invent city lists or unofficial local scam statistics.`
		}
	]);
	const overlayText = $derived.by(() => {
		if (!code.overlay && !code.overlays.length && !code.parent) return "";
		const sisters = code.overlays.filter((n) => n !== code.npa);
		const bits: string[] = [];
		if (code.overlay || sisters.length) {
			bits.push(
				sisters.length
					? `NANPA lists this as an overlay area. Related codes include ${sisters.map((n) => n).join(", ")}.`
					: "NANPA lists this as an overlay area code."
			);
		}
		if (code.parent) bits.push(`The parent NPA in the official record is ${code.parent}.`);
		if (code.dialing) bits.push(`Home-NPA local dialing in the official record is ${code.dialing}.`);
		if (code.dialingNotes) bits.push(code.dialingNotes);
		return bits.join(" ");
	});
	const jsonLd = $derived([
		breadcrumbJsonLd(data.origin, crumbs),
		articleJsonLd({
			origin: data.origin,
			path: `/area-code/${code.npa}`,
			headline,
			description
		}),
		faqJsonLd(faqs)
	]);
</script>

<SeoHead {title} {description} {canonical} jsonLd={jsonLd} />
<Breadcrumbs {crumbs} />

<article class="prose">
	<h1>{headline}</h1>
	<div class="answer-box">
		<p class="answer-label">In short</p>
		{#if code.kind === "toll-free"}
			<p>
				{code.npa} is an in-service toll-free code in the North American Numbering Plan. It is not assigned
				to a single state. Seeing {code.npa} on caller ID does not prove the call is official or local.
				Look the full number up, and do not assume a government or company is calling you.
			</p>
		{:else}
			<p>
				Area code {code.npa} is an in-service U.S. geographic numbering plan area in {place}. Official NANPA
				records place it in the {code.timeZone} zone. Seeing {code.npa} on caller ID does not prove the
				caller is in {place}, because numbers are routinely spoofed.
			</p>
		{/if}
		{#if data.gov.total}
			<p>
				In FTC and FCC unwanted-call complaints, {data.gov.total.toLocaleString("en-US")} reported caller
				number{data.gov.total === 1 ? "" : "s"} start with {code.npa}, across {data.gov.complaints.toLocaleString("en-US")}
				complaint{data.gov.complaints === 1 ? "" : "s"}.{topSubject ? ` The most common complaint topic is “${topSubject}.”` : ""}
			</p>
		{/if}
		<p>
			<strong>If {code.npa} keeps calling you:</strong> don’t answer or call back unknown numbers, look up the
			full number below, block it, and turn on your carrier’s free spam filter.
		</p>
	</div>
	<EmailCaptureBar
		headline={`Get free weekly spam alerts & top blocked numbers for the ${code.npa} area code.`}
		sub="Plus our free Top-100 Active Spammers blocklist (.vcf). One email, unsubscribe anytime."
		leadMagnet="area_code_alert"
		contextValue={code.npa}
		button="Alert me free"
		unlockedText={`We’ll include ${code.npa} in your weekly spam alerts.`}
		alwaysAsk
	/>
	<Disclaimer />

	<h2>Official numbering facts</h2>
	<ul>
		<li>
			<strong>Status:</strong>
			{code.kind === "toll-free" ? "In-service toll-free code" : `In-service U.S. geographic code in ${place}`}
		</li>
		{#if code.inServiceDate}
			<li><strong>In-service date (NANPA):</strong> {code.inServiceDate}</li>
		{/if}
		<li><strong>Time zone (NANPA):</strong> {code.timeZone}. {code.timeZoneNote}</li>
		{#if code.areaServed}
			<li><strong>Area served (NANPA):</strong> {code.areaServed}</li>
		{/if}
	</ul>
	{#if overlayText}
		<p>{overlayText}</p>
		{#if code.overlays.length}
			<p class="npa-row">
				Related codes:
				{#each code.overlays as npa}
					<a href="/area-code/{npa}">{npa}</a>
				{/each}
			</p>
		{/if}
	{/if}
	<p class="muted">
		Source: <a href={AREA_CODE_SOURCE.url} rel="noopener noreferrer">{AREA_CODE_SOURCE.name}</a>, file date
		{AREA_CODE_SOURCE.fileDate}. We do not add unofficial city lists when NANPA leaves AREA_SERVED blank.
	</p>

	{#if code.kind !== "toll-free" && stateByAbbr(code.state)}
		{@const st = stateByAbbr(code.state)!}
		<p>
			See all {st.name} area codes and the most-reported numbers from {st.name} complaints on
			<a href={stateSpamPath(st)}>spam calls in {st.name}</a>.
		</p>
	{/if}

	<h2>What to do if area code {code.npa} keeps calling you</h2>
	<ol>
		<li>
			<strong>Let it go to voicemail.</strong> Don’t call back, and don’t press a key to “be removed.” Both
			confirm your number is active and can lead to more calls.
		</li>
		<li>
			<strong>Look up the full number.</strong> Search it in our free <a href="/blocklist">spam number lookup</a>
			to see FTC and FCC complaint counts and community reports.
		</li>
		<li>
			<strong>Block it and turn on network filtering.</strong> Block the number on your phone, then turn on your
			carrier’s free scam blocking:
			<a href="/block-spam-calls/att">AT&amp;T</a>, <a href="/block-spam-calls/verizon">Verizon</a>, or
			<a href="/block-spam-calls/t-mobile">T-Mobile Scam Shield</a>. Add
			<a href="/block-spam-calls/iphone">iPhone</a> or <a href="/block-spam-calls/android">Android</a> unknown-caller
			screening.
		</li>
		<li>
			<strong>Report it.</strong> Report scams at
			<a href="https://reportfraud.ftc.gov/" rel="noopener noreferrer">ReportFraud.ftc.gov</a> and register your
			number at <a href="https://www.donotcall.gov/" rel="noopener noreferrer">DoNotCall.gov</a>. Our
			<a href="/report-spam-calls">reporting guide</a> covers every option.
		</li>
		<li>
			<strong>Keep a log of sales calls.</strong> If telemarketers keep calling after you are on the Do Not Call
			list, <a href="/get-paid">log the calls for a possible TCPA claim</a>.
		</li>
	</ol>

	{#if data.gov.subjects?.length}
		<h2>What {code.npa} callers are reported for</h2>
		<p>
			{`Most common topics on federal complaints about caller numbers that start with ${code.npa}${latestLabel ? ` (latest complaint in our data: ${latestLabel})` : ""}:`}
		</p>
		<ul>
			{#each data.gov.subjects as s}
				<li>
					{s.label}: {s.complaints.toLocaleString("en-US")} complaint{s.complaints === 1 ? "" : "s"} across
					{s.numbers.toLocaleString("en-US")} number{s.numbers === 1 ? "" : "s"}
				</li>
			{/each}
		</ul>
		{#if topicGuides.length}
			<p>
				Related guides:
				{#each topicGuides as g, i}{i ? ", " : ""}<a href={g.href}>{g.label}</a>{/each}.
			</p>
		{/if}
		<p class="muted">
			Topic is the subject consumers chose on their most recent FTC or FCC complaint for each number. These are
			unverified reports, and the numbers may be spoofed.
		</p>
	{/if}

	<h2>Spoofing and scam calls</h2>
	<p>
		People often search “who called me from {code.npa}” after a missed or suspicious call. A local-looking
		code is a common trick, sometimes called neighbor spoofing. Treat unexpected calls that demand payment,
		personal data, or a callback to an unknown number with caution. See
		<a href="/scams">scam guides</a>, <a href="/scams/one-ring-wangiri">one-ring scams</a>, and
		<a href="/block-spam-calls">how to block spam calls</a>.
	</p>

	{#if data.gov.numbers.length}
		<h2>Most-reported {code.npa} numbers in federal complaints</h2>
		<div class="table-wrap">
			<table class="data-table">
				<thead><tr><th>Number</th><th>FTC + FCC complaints</th><th>Latest topic</th></tr></thead>
				<tbody>
					{#each data.gov.numbers as n}
						<tr>
							<td><a href="/number/{e164ToSlug(n.e164)}">{formatNational(n.e164)}</a></td>
							<td>{n.total_gov_count}</td>
							<td>{n.top_subject ?? "—"}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
		<p class="muted">Source: FCC Consumer Complaints open data and the FTC Do Not Call Reported Calls API. Unverified consumer reports; caller ID can be spoofed. <a href="/spam-call-data">See the national data index</a>.</p>
	{/if}

	<h2>Community reports for this area code</h2>
	{#if data.reports.total === 0}
		<p>
			No community reports for numbers starting with {code.npa} have been filed on NoSpamCalls yet. That
			does not mean the code is unused in unwanted calls — many scam calls use spoofed numbers that nobody
			has logged here.
		</p>
	{:else}
		<p>
			{data.reports.total} community
			{data.reports.total === 1 ? "report" : "reports"} on NoSpamCalls start with {code.npa}. These are
			user-submitted and unverified. The number may still be spoofed.
		</p>
		<ul class="comments">
			{#each data.reports.recent as row}
				<li>
					<p>
						<a href="/number/{e164ToSlug(row.number_e164)}">{formatNational(row.number_e164)}</a>
						— {categoryLabel(row.category)}
					</p>
					{#if row.comment}
						<p>{row.comment}</p>
					{/if}
					<p class="muted">
						<time datetime={row.created_at}>{new Date(row.created_at).toLocaleString()}</time>
					</p>
				</li>
			{/each}
		</ul>
	{/if}
	<p>
		<a href="/report">Report a number</a> or <a href="/">look up a full number</a>. To report a scam to
		the government, use <a href="/report-spam-calls">the official FTC and FCC steps</a>.
	</p>

	<div class="no-print">
		<TopicCta
			variant="protect"
			heading="Got a call from this area code?"
			body="Look up the full number, report it if it was a scam or robocall, and get a free two-minute plan for your phone and carrier. Seeing this area code on caller ID does not prove the caller is nearby."
			href="/protect"
			label="Get a free protection plan"
		/>
	</div>

	<h2>Frequently asked questions</h2>
	{#each faqs as faq}
		<h3>{faq.q}</h3>
		<p>{faq.a}</p>
	{/each}
</article>
