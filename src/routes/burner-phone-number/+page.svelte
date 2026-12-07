<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import EmailCaptureBar from '#lib/components/EmailCaptureBar.svelte';
	import AppCta from '#lib/components/AppCta.svelte';
	import { breadcrumbJsonLd, faqJsonLd, type Crumb } from '#lib/seo';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const path = '/burner-phone-number';
	const canonical = $derived(`${data.origin}${path}`);
	const crumbs: Crumb[] = [
		{ href: '/', label: 'Home' },
		{ href: path, label: 'Burner phone number' }
	];
	const title = 'Burner Phone Number for iPhone | NoSpamCalls';
	const description =
		'An optional second US phone number is coming to NoSpamCalls for iPhone. Join the free waitlist and see free ways to keep your real number private today.';
	const faqs = [
		{
			q: 'Is the NoSpamCalls burner number available now?',
			a: 'Not yet. It’s planned for a future update of NoSpamCalls for iPhone. The first version focuses on labeling reported numbers, blocking numbers you choose and filtering scam texts. Join the waitlist and we’ll email you once when it’s ready. Joining never charges you.'
		},
		{
			q: 'How much will it cost?',
			a: 'Pricing isn’t set. It will be an optional App Store subscription on top of the free app, and we’ll publish the price before anyone can buy it.'
		},
		{
			q: 'Will a second number work for every sign-up?',
			a: 'Not always. Some banks and services reject virtual numbers for verification codes. Use your real number for accounts you can’t afford to lose.'
		},
		{
			q: 'What can I do today for free?',
			a: 'Use a free email alias for sign-ups, opt out of people-search sites, register on DoNotCall.gov, and turn on iPhone call screening and your carrier’s spam filter. The steps are below.'
		}
	];
</script>

<SeoHead
	{title}
	{description}
	{canonical}
	jsonLd={[breadcrumbJsonLd(data.origin, crumbs), faqJsonLd(faqs)]}
/>
<Breadcrumbs {crumbs} />

<article class="prose">
	<h1>Burner phone number for iPhone</h1>
	<p>
		<span class="pill">Coming soon</span> An optional second US number for sign-ups, shopping and classifieds
		is planned for a future NoSpamCalls update. It is not in the app yet.
	</p>
	<div class="answer-box">
		<p class="answer-label">In short</p>
		<p>
			A burner (second) number keeps your real number off marketing lists and people-search sites.
			NoSpamCalls will add one as an optional upgrade later. Until then, the free steps below cut
			most of the spam that a leaked number brings.
		</p>
	</div>

	<EmailCaptureBar
		headline="Join the burner number waitlist"
		sub="One email when it launches, with the price up front. Joining never charges you. Unsubscribe anytime."
		leadMagnet="burner_waitlist"
		button="Join the waitlist"
	/>

	<h2>Why your real number gets so much spam</h2>
	<p>
		Every sign-up form, loyalty card and online order can end up in a data broker’s file. Brokers
		sell those files to marketers and, too often, to scammers. That’s why spam often knows your name
		and city.
	</p>

	<h2>Keep your real number private today, for free</h2>
	<ol>
		<li>
			<strong>Opt out of people-search sites.</strong> Use our
			<a href="/opt-out">data-broker opt-out kit</a>
			and <a href="/exposure-check">exposure check</a>.
		</li>
		<li>
			<strong>Register on DoNotCall.gov.</strong> Legitimate telemarketers must stop calling after 31
			days.
		</li>
		<li>
			<strong>Screen unknown callers.</strong> iOS 26: Settings → Apps → Phone → Screen Unknown
			Callers. See our <a href="/block-spam-calls/iphone">iPhone guide</a>.
		</li>
		<li>
			<strong>Don’t give your number when it’s optional.</strong> Leave the phone field blank or use a
			store’s email receipt.
		</li>
	</ol>

	<AppCta
		heading="Block the spam that already found you"
		body="NoSpamCalls for iPhone labels numbers from public reports “Spam Risk,” blocks numbers you choose, and filters scam texts, with a 7-day free trial."
		source="burner_page"
	/>

	<Faq {faqs} />
</article>
