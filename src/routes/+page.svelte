<script lang="ts">
	import SearchForm from "#lib/components/SearchForm.svelte";
	import SeoHead from "#lib/components/SeoHead.svelte";
	import QuickBlock from "#lib/components/QuickBlock.svelte";
	import EmailCaptureBar from "#lib/components/EmailCaptureBar.svelte";
	import AppCta from "#lib/components/AppCta.svelte";
	import Faq from "#lib/components/Faq.svelte";
	import ProCallout from "#lib/components/ProCallout.svelte";
	import { FREE_TODAY } from "#lib/content/pro";
	import { APP_FREE_FEATURES, APP_PRICING, APP_PRO_FEATURES, APP_STATUS_LABEL, APP_STORE_URL, APP_TRUST } from "#lib/content/iphone-app";
	import { PAID_FEATURES, PAID_CHECKED } from "#lib/content/paid-features";
	import { faqJsonLd, organizationJsonLd, websiteJsonLd } from "#lib/seo";
	import { formatNational, e164ToSlug } from "#lib/phone";
	import type { PageProps } from "./$types";

	let { data }: PageProps = $props();
	const title = "Is This Number Spam? Free Spam Call Lookup | NoSpamCalls";
	const description =
		"Check who called you and whether a phone number was reported as spam to the FTC or FCC. Free lookup, plus tools to block unwanted calls on iPhone and Android.";
	const canonical = $derived(`${data.origin}/`);
	const nf = (n: number) => n.toLocaleString("en-US");

	const faqs = [
		{
			q: "How do I stop spam calls for free?",
			a: "Turn on your phone’s built-in screening (Screen Unknown Callers → Ask Reason for Calling on iOS 26, Call Screen on Android), turn on your carrier’s free spam filter, register on DoNotCall.gov, and block repeat callers. NoSpamCalls adds a free Top-100 spammer blocklist you can import as one contact and block in a single tap."
		},
		{
			q: "Is NoSpamCalls free?",
			a: "Yes. The lookup, blocklist, TCPA self-help tools, data-broker opt-out kit, email shield, and phone setup wizard are free. Downloads and printables ask for your email once. The NoSpamCalls iPhone app (coming soon to the App Store) has a free number scan and TCPA rights kit; call blocking and scam-text filtering are NoSpamCalls Pro, with a 7-day free trial on every plan, then $39.99/year, $4.99/month, or $2.99/week."
		},
		{
			q: "Can I get money from robocallers?",
			a: "Reporting an unwanted call to the FTC or FCC is not a claim for payment. A separate private TCPA claim may involve statutory damages for a proven violation. A settlement has its own eligibility, deadline and payment rules. NoSpamCalls provides educational tools, not legal advice or a payment guarantee."
		},
		{
			q: "Where does the spam number data come from?",
			a: "From the FCC Consumer Complaints open dataset (unwanted calls) and the FTC Do Not Call Reported Calls Data API, refreshed daily, plus community reports on this site. Caller ID can be spoofed, so a listed number may not belong to the company that called."
		},
		{
		q: "How can I tell if an unknown phone number is spam?",
		a: "Enter the number in the free lookup to see whether it appears in FTC or FCC unwanted-call complaints or in community reports. No results does not prove a call is safe: caller ID can be spoofed, and not every unwanted call is reported. If a caller claims to be from a bank or government agency, contact that organization independently before sharing information."
	},
];
</script>

<SeoHead
	{title}
	{description}
	{canonical}
	type="website"
	jsonLd={[websiteJsonLd(data.origin), organizationJsonLd(data.origin), faqJsonLd(faqs)]}
/>

<section class="hero">
	<h1>Look up spam calls and protect your phone</h1>
	<p class="lede">
		Look up any number against {data.gov.numbers ? nf(data.gov.numbers) : "thousands of"} numbers from FTC and FCC complaints, block
		numbers you choose, and find tools to document unwanted calls and check settlement eligibility.
	</p>
	<div class="hero-grid">
		<EmailCaptureBar
			headline="Get the free Top-100 Active Spammers blocklist"
			sub="Get the free Top-100 Active Spammers blocklist (.vcf), weekly scam alerts, and alerts about listed TCPA settlement opportunities."
			leadMagnet="home_blocklist"
			button="Send my free blocklist"
			unlockedText="Your blocklist is ready."
		>
			<div class="btn-row">
				<a class="btn" href="/api/blocklist.vcf?includeTop=1" download="nospamcalls-blocklist.vcf">Download Top-100 blocklist (.vcf)</a>
				<a class="btn secondary" href="/blocklist">How to import &amp; block it</a>
			</div>
		</EmailCaptureBar>
		<div class="tool-card" id="lookup">
			<h2>Who called me? Free lookup</h2>
			<SearchForm />
			{#if !data.gov.numbers}
				<p class="muted"><a href="/spam-call-data">See the list of most-reported spam phone numbers</a>.</p>
			{/if}
			{#if data.gov.numbers}
				<p class="muted">
					{nf(data.gov.numbers)} numbers from {nf(data.gov.complaints)} FTC and FCC complaints, refreshed daily.
					<a href="/spam-call-data">See the live data index</a>.
				</p>
			{/if}
		</div>
	</div>
</section>

<section id="paid-app-features">
	<h2>Features paid apps charge $3.99–$32/mo for — free here</h2>
	<p>
		We looked at what RoboKiller, Hiya, Truecaller, YouMail, Aura, DeleteMe, and Incogni put behind their paywalls and rebuilt the
		parts that work on the web, free, with no app to install. Paid plans range from Hiya Premium at $3.99/mo to Aura Family at
		$32/mo (prices checked on each vendor’s site, {PAID_CHECKED}).
	</p>
	<div class="tool-grid">
		{#each PAID_FEATURES as f}
			<a class="tool-card" href={f.href}><h3>{f.label}</h3><p>{f.free}</p><p class="muted">{f.paid}</p></a>
		{/each}
	</div>
	<p><a href="/compare">See the full free vs. paid comparison →</a></p>
</section>

<QuickBlock heading="A spam call got through? Block it so it won’t again" />

<AppCta source="home_quickblock" />

<section id="iphone-app">
	<h2>NoSpamCalls for iPhone <span class="pill">{APP_STATUS_LABEL}</span></h2>
	<p>Labels numbers from public reports “Spam Risk,” blocks numbers you choose, and filters scam texts from unknown senders, right inside the Phone and Messages apps. {APP_TRUST}</p>
	<div class="hero-grid">
		<div class="tool-card">
			<p class="answer-label">Free in the app</p>
			<ul>{#each APP_FREE_FEATURES as f}<li><strong>{f.label}</strong> — {f.text}</li>{/each}</ul>
		</div>
		<div class="tool-card">
			<p class="answer-label">NoSpamCalls Pro · {APP_PRICING.annual} ({APP_PRICING.annualTrial}), {APP_PRICING.monthly} or {APP_PRICING.weekly}</p>
			<ul>{#each APP_PRO_FEATURES as f}<li><strong>{f.label}</strong> — {f.text}</li>{/each}</ul>
			<p class="muted small">Optional, billed through your Apple Account. Cancel anytime in Settings.</p>
		</div>
	</div>
	<p><a class="btn" href={APP_STORE_URL ?? "/iphone-app?ref=home"}>{APP_STORE_URL ? APP_STATUS_LABEL : "See the iPhone app"}</a></p>
</section>

<section id="free-tools">
	<h2>Free on the website today</h2>
	<ul>
		{#each FREE_TODAY as f}
			<li><a href={f.href}><strong>{f.label}</strong></a> — {f.text}</li>
		{/each}
	</ul>
</section>

<section>
	<h2>Document unwanted calls and explore TCPA options</h2>
	<p>An FTC or FCC report can help enforcement, but it does not file a private claim or start a payout. If you believe a caller violated the law, use these resources to learn about separate options:</p>
	<div class="tool-grid">
		<div class="tool-card"><h3>Open class-action claims</h3><p>Review listed class-action settlements, then check eligibility and deadlines on the official settlement site.</p></div>
		<div class="tool-card"><h3>Free TCPA evidence kit</h3><p>Record details of suspected violations, then print an evidence packet and draft letter for your own review.</p></div>
		<div class="tool-card"><h3>Debt-collector violations</h3><p>The FDCPA is a separate law with different requirements; talk to a consumer attorney about abusive collection calls.</p></div>
		<div class="tool-card"><h3>Find a consumer attorney</h3><p>Ask an attorney about your options and fee terms. We take no fee or referral cut.</p></div>
	</div>
	<p><a class="btn" href="/get-paid">See settlement resources &amp; the free kit</a></p>
	<p class="muted">Educational self-help only. NoSpamCalls is not a law firm and does not give legal advice.</p>
</section>

<section>
	<h2>Free call &amp; email blocking tools</h2>
	<div class="tool-grid">
		<a class="tool-card" href="/blocklist"><h3>Spam lookup &amp; .vcf blocklist</h3><p>Your personal blocklist plus the top active FTC/FCC numbers in one importable contact.</p></a>
		<a class="tool-card" href="/opt-out"><h3>Data-broker opt-out kit</h3><p>Remove your number and email from 14 people-search and marketing-data companies, with a privacy-law email generator.</p></a>
		<a class="tool-card" href="/email-shield"><h3>Email spam shield</h3><p>Trace who really sent a spam email, draft an abuse report, and export Gmail filters — no Gmail login.</p></a>
		<a class="tool-card" href="/setup"><h3>Phone &amp; carrier setup</h3><p>Exact steps for iPhone, Android, Verizon, AT&amp;T, and T-Mobile spam blocking and call forwarding.</p></a>
		<a class="tool-card" href="/spam-call-data"><h3>Live spam call data index</h3><p>Most-reported numbers, caller area codes, and complaint topics from FTC and FCC data.</p></a>
		<a class="tool-card" href="/compare"><h3>Spam blocker comparison</h3><p>Free vs. paid call blockers, data-broker removers, and email tools, with verified prices.</p></a>
	</div>
</section>

{#if data.active.length}
	<section>
		<h2>Most-reported numbers this week</h2>
		<ul class="guide-index">
			{#each data.active as n}
				<li>
					<a href={`/number/${e164ToSlug(n.e164)}`}>{formatNational(n.e164)}</a>
					— {n.total_gov_count} federal complaint{n.total_gov_count === 1 ? "" : "s"}{n.top_subject ? ` · ${n.top_subject}` : ""}
				</li>
			{/each}
		</ul>
		<p><a href="/spam-call-data">See the full live index →</a></p>
	</section>
{/if}

{#if data.fallback.length}
	<section>
		<h2>Caller IDs most reported to the FCC in the last 30 days</h2>
		<p class="muted">Our combined index is temporarily unavailable. The counts below come directly from public FCC Consumer Complaints data and cover caller ID numbers only. Caller ID can be spoofed.</p>
		<ul class="guide-index">
			{#each data.fallback as n (n.e164)}
				<li>
					<a href="/number/{e164ToSlug(n.e164)}">{formatNational(n.e164)}</a>
					— {n.count} FCC complaints
				</li>
			{/each}
		</ul>
		<p><a href="/spam-call-data">See the full live index →</a></p>
	</section>
{/if}

<Faq {faqs} />

<section>
	<h2>Guides and directories</h2>
	<div class="grid-2">
		<article class="card"><h3><a href="/protect">Free spam-protection checkup</a></h3><p>Six questions, a printable plan.</p></article>
		<article class="card"><h3><a href="/stop-spam-calls">How to stop spam calls</a></h3><p>Do Not Call, state lists, carrier tools, and data brokers.</p></article>
		<article class="card"><h3><a href="/block-spam-calls">Block spam calls</a></h3><p>iPhone, Android, AT&amp;T, Verizon, and T-Mobile guides.</p></article>
		<article class="card"><h3><a href="/scams">Phone and text scam guides</a></h3><p>IRS, Social Security, <a href="/scams/debt-relief-robocalls">debt relief robocalls</a>, <a href="/scams/medicare">Medicare</a>, <a href="/scams/loan-you-didnt-apply-for">loans you didn’t apply for</a>, car warranty, toll texts, one-ring calls, and more.</p></article>
		<article class="card"><h3><a href="/report-spam-calls">Report spam to the FTC and FCC</a></h3><p>Where and how to file official complaints.</p></article>
		<article class="card"><h3><a href="/tcpa-rights">Your TCPA rights</a></h3><p>What the Telephone Consumer Protection Act covers.</p></article>
		<article class="card"><h3><a href="/scam-likely">What “Scam Likely” means</a></h3><p>Carrier warning labels explained, plus a <a href="/business">free business check</a>.</p></article>
		<article class="card"><h3><a href="/area-code">U.S. area-code directory</a></h3><p>Official facts for every in-service area code.</p></article>
		<article class="card"><h3><a href="/spam-call-data">Live spam call data index</a></h3><p>Top reported numbers, area codes, and topics from federal complaints.</p></article>
		<article class="card"><h3><a href="/compare">Best spam blockers compared</a></h3><p>Honest free vs. paid comparison with verified prices.</p></article>
		<article class="card"><h3><a href="/report">Report a number</a></h3><p>Add a community report so the next person is warned.</p></article>
		<article class="card"><h3><a href="/iphone-app">NoSpamCalls for iPhone</a></h3><p>Free number scan, with Spam Risk labels, personal call blocking and scam text filtering on Pro. Coming soon to the App Store.</p></article>
		<article class="card"><h3><a href="/best-spam-call-blockers">Best spam call blockers for iPhone</a></h3><p>Prices, privacy and limits, side by side.</p></article>
	</div>
</section>

<ProCallout
	feature="Automatic live call screening"
	text="We are planning an optional feature that screens unknown calls automatically."
/>
