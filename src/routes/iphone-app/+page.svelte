<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import EmailCaptureBar from '#lib/components/EmailCaptureBar.svelte';
	import {
		APP_FREE_FEATURES,
		APP_NAME,
		APP_PRICING,
		APP_PRO_FEATURES,
		APP_STATUS_LABEL,
		APP_STORE_URL,
		APP_TRUST,
		PUBLIC_REPORTS_CALL_POLICY
	} from '#lib/content/iphone-app';
	import { breadcrumbJsonLd, faqJsonLd, type Crumb } from '#lib/seo';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const path = '/iphone-app';
	const canonical = $derived(`${data.origin}${path}`);
	const crumbs: Crumb[] = [
		{ href: '/', label: 'Home' },
		{ href: path, label: 'Spam call blocker for iPhone' }
	];
	const title = APP_STORE_URL
		? 'Spam Call Blocker for iPhone | NoSpamCalls'
		: 'iPhone Spam Call Blocker: Free Settings & App | NoSpamCalls';
	const description = APP_STORE_URL
		? 'Label suspected spam calls, block numbers you choose and filter scam texts with NoSpamCalls for iPhone. Start with a free number scan, then try Pro free for 7 days.'
		: 'Block spam calls on iPhone for free today with built-in settings and carrier filters. Our call-labeling and blocking app is coming soon to the App Store.';

	const faqs = [
		{
			q: 'Is NoSpamCalls for iPhone free?',
			a: `The number scan, Check a Number, the TCPA Rights & Case Kit and the broker opt-out steps are free. Your personal call blocklist, “Spam Risk” labels and the scam text filter are NoSpamCalls Pro, which starts with a ${APP_PRICING.annualTrial} on every plan for eligible new subscribers, then ${APP_PRICING.annual} (best value, about ${APP_PRICING.annualPerWeek}), ${APP_PRICING.monthly}, or ${APP_PRICING.weekly}. If you don’t subscribe, Pro turns off and nothing is blocked or filtered. Cancel anytime in your iPhone’s Settings.`
		},
		{
			q: 'Which calls does it block?',
			a: `NoSpamCalls blocks exact numbers you personally add to your blocklist. ${PUBLIC_REPORTS_CALL_POLICY} It never blocks whole prefixes or number ranges.`
		},
		{
			q: 'Does it read my texts or contacts?',
			a: 'No. iOS only shows the filter texts from unknown senders, and the check runs on your iPhone. It never sees iMessages or texts from your contacts, and the app never asks for your contacts.'
		},
		{
			q: 'What does the app send when it updates the spam list?',
			a: 'The public-list request does not send your phone number, contacts, call history or texts. Our hosting provider receives standard network metadata, such as IP address and user-agent, and may retain operational logs for diagnostics and security. See the app privacy policy below.'
		},
		{
			q: 'Will it show how many calls it blocked?',
			a: 'No, because iOS doesn’t tell apps which calls were blocked, and we won’t show a made-up number. The app shows whether blocking is on and how fresh your spam list is.'
		},
		{
			q: 'Can it stop every robocall?',
			a: 'No app can. Scammers spoof random numbers, so pair NoSpamCalls with iOS Screen Unknown Callers and your carrier’s free spam filter. Our setup guide walks you through both.'
		}
	];
</script>

<SeoHead
	{title}
	{description}
	{canonical}
	type="website"
	jsonLd={[breadcrumbJsonLd(data.origin, crumbs), faqJsonLd(faqs)]}
/>
<Breadcrumbs {crumbs} />

<article class="prose">
	<h1>Spam call blocker for iPhone</h1>
	<p class="lede">
		<strong>{APP_NAME}</strong> labels numbers from public reports “Spam Risk,” blocks numbers you choose,
		and sends scam texts from unknown senders to Junk. It works inside Apple’s own Phone and Messages
		apps, with no account.
	</p>
	<p>
		{#if APP_STORE_URL}
			<a class="cta-button" href={`${APP_STORE_URL}?ct=iphone_app_page`}>{APP_STATUS_LABEL}</a>
		{:else}
			<span class="pill">{APP_STATUS_LABEL}</span> Leave your email below and we’ll send one message the
			day it’s live.
		{/if}
	</p>

	<div class="answer-box">
		<p class="answer-label">In short</p>
		<p>{APP_PRICING.summary} {APP_TRUST}</p>
	</div>

	{#if !APP_STORE_URL}
		<EmailCaptureBar
			headline="Get one email when NoSpamCalls hits the App Store"
			sub="Plus the free Top-100 spammer blocklist (.vcf) you can use today. Unsubscribe anytime."
			leadMagnet="iphone_app_launch"
			button="Notify me"
		/>
	{/if}

	{#if !APP_STORE_URL}
		<h2>How to block spam calls on iPhone before the app launches</h2>
		<p>
			You don’t have to wait for our app to reduce unwanted calls. Block specific numbers from your
			recent calls, turn on Apple’s built-in screening for unknown callers, and enable your carrier’s
			free spam filter. Our <a href="/block-spam-calls/iphone">step-by-step iPhone guide</a> shows where
			to find these settings, and the <a href="/block-spam-calls">carrier blocking guides</a> cover
			AT&amp;T, Verizon and T-Mobile.
		</p>
	{/if}

	<h2>What you get free</h2>
	<ul>
		{#each APP_FREE_FEATURES as f}<li><strong>{f.label}.</strong> {f.text}</li>{/each}
	</ul>

	<h2>NoSpamCalls Pro (7-day free trial)</h2>
	<p>
		{APP_PRICING.trialAll} Then <strong>{APP_PRICING.annual}</strong>
		(best value, about {APP_PRICING.annualPerWeek}), <strong>{APP_PRICING.monthly}</strong>, or
		<strong>{APP_PRICING.weekly}</strong>. Billed through your Apple Account; cancel anytime in
		Settings at least 24 hours before the trial or period ends. If Pro ends, blocking, labels and text filtering turn off.
	</p>
	<ul>
		{#each APP_PRO_FEATURES as f}<li><strong>{f.label}.</strong> {f.text}</li>{/each}
	</ul>

	<h2>How the blocking works</h2>
	<p>
		The app uses Apple’s Call Directory extension. Every day it downloads a list built from public
		FCC Consumer Complaints data and FTC Do Not Call reports. {PUBLIC_REPORTS_CALL_POLICY}
		Labels are categories only; the app never shows a name, business or owner. You can add exact numbers
		to your personal blocklist or Never Block list, or pause blocking.
	</p>

	<h2>Set it up in a minute</h2>
	<ol>
		<li>
			Open the app and tap <strong>Enable Call Blocking</strong>, or go to Settings → Apps → Phone →
			Call Blocking &amp; Identification → NoSpamCalls.
		</li>
		<li>
			Turn on the scam text filter: Settings → Apps → Messages → Unknown &amp; Spam → SMS Filtering
			→ NoSpamCalls.
		</li>
		<li>
			Optional: turn on iOS Screen Unknown Callers and your carrier’s free spam filter. See our <a
				href="/block-spam-calls/iphone"
			>
				iPhone spam call guide
			</a>.
		</li>
	</ol>

	<h2>Built for privacy</h2>
	<p>
		No account, no contacts access, no call forwarding, no ads and no analytics. Your blocklist and
		settings stay on your iPhone. Read the <a href="/privacy#ios-app">app privacy policy</a> and
		<a href="/support">app support page</a>.
	</p>

	<h2>Free tools you can use right now</h2>
	<ul>
		<li><a href="/">Spam number lookup</a> backed by FCC and FTC complaints</li>
		<li><a href="/text-scam-check">Scam text &amp; link checker</a></li>
		<li><a href="/spam-text-blocker">How to block spam texts on iPhone</a></li>
		<li><a href="/best-spam-call-blockers">Best spam call blockers for iPhone, compared</a></li>
	</ul>

	<Faq {faqs} />
</article>
