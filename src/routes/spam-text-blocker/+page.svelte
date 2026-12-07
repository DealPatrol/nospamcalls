<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import AppCta from '#lib/components/AppCta.svelte';
	import { breadcrumbJsonLd, faqJsonLd, howToJsonLd, type Crumb } from '#lib/seo';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const path = '/spam-text-blocker';
	const canonical = $derived(`${data.origin}${path}`);
	const crumbs: Crumb[] = [
		{ href: '/', label: 'Home' },
		{ href: path, label: 'Spam text blocker for iPhone' }
	];
	const title = 'Spam Text Blocker for iPhone | NoSpamCalls';
	const description =
		'Help filter scam texts, phishing messages and suspicious SMS from unknown senders. Try our free scam text checker or get NoSpamCalls for iPhone.';
	const steps = [
		{
			name: 'Filter unknown senders',
			text: 'Open Settings → Apps → Messages → Unknown & Spam and turn on Filter Unknown Senders (Screen Unknown Senders on iOS 26). Texts from people not in your contacts move to a separate list.'
		},
		{
			name: 'Choose an SMS filter app',
			text: 'On the same screen, under SMS Filtering, choose a filter app such as NoSpamCalls. iOS sends it only texts from unknown senders, and it sorts suspected scams into Junk.'
		},
		{
			name: 'Report junk',
			text: 'In Messages, use Report Junk on a scam text, then delete it. Don’t reply, not even STOP, to a text you don’t recognize.'
		},
		{
			name: 'Forward scam texts to 7726',
			text: 'Forward the text to 7726 (SPAM) so your carrier can block the sender, and report fraud at ReportFraud.ftc.gov.'
		}
	];
	const faqs = [
		{
			q: 'Can an app read all my texts?',
			a: 'No. Apple only lets an SMS filter see texts from unknown senders, never iMessages or texts from your contacts. NoSpamCalls checks them on your iPhone and doesn’t upload them.'
		},
		{
			q: 'Which scam texts are most common?',
			a: 'Fake unpaid toll notices, ‘package could not be delivered’ texts, fake bank fraud alerts, wrong-number crypto chats, and fake job offers. They all push you to tap a link or reply quickly.'
		},
		{
			q: 'Should I reply STOP to a spam text?',
			a: 'Only for a company you actually signed up with. Replying to a scam text confirms your number is active and can lead to more spam.'
		},
		{
			q: 'Is the NoSpamCalls text filter free?',
			a: 'The scam text filter is part of NoSpamCalls Pro, which starts with a 7-day free trial on every plan (then $39.99/year, $4.99/month, or $2.99/week) and includes your own keyword and sender rules. The free text-scam check on this website works without the app.'
		}
	];
</script>

<SeoHead
	{title}
	{description}
	{canonical}
	jsonLd={[
		breadcrumbJsonLd(data.origin, crumbs),
		howToJsonLd({ name: 'How to block spam texts on iPhone', description, steps }),
		faqJsonLd(faqs)
	]}
/>
<Breadcrumbs {crumbs} />

<article class="prose">
	<h1>Spam text blocker for iPhone</h1>
	<div class="answer-box">
		<p class="answer-label">In short</p>
		<p>
			Turn on <strong>Filter Unknown Senders</strong> in Settings → Apps → Messages → Unknown &amp;
			Spam, pick an SMS filter app like NoSpamCalls under SMS Filtering, and forward scam texts to
			7726. Not sure about a text right now? Paste it into our
			<a href="/text-scam-check">free scam text checker</a>.
		</p>
	</div>

	<h2>Check a suspicious text for free</h2>
	<p>
		Our <a href="/text-scam-check">scam text &amp; link checker</a> looks up how old each link’s domain
		is, spots look-alike toll, parcel and bank links, and checks any phone number in the message against
		FCC and FTC complaints. Nothing you paste is stored.
	</p>
	<p><a class="cta-button" href="/text-scam-check">Check a text now</a></p>

	<h2>How to block spam texts on iPhone</h2>
	<ol class="step-list">
		{#each steps as s}<li><strong>{s.name}.</strong> {s.text}</li>{/each}
	</ol>

	<AppCta
		heading="Filter scam texts automatically"
		body="NoSpamCalls for iPhone checks texts from unknown senders on your device for toll, parcel, bank and crypto lures and moves likely scams to Junk. It also labels numbers from public reports and lets you block numbers you choose."
		source="spam_text_blocker"
	/>

	<h2>What the NoSpamCalls filter looks for</h2>
	<ul>
		<li>Urgent payment demands: unpaid tolls, fines, “final notice”.</li>
		<li>Delivery problems with a link to “update your address”.</li>
		<li>Look-alike or brand-new domains, link shorteners and odd top-level domains.</li>
		<li>Requests for codes, gift cards or crypto.</li>
	</ul>
	<p class="muted">
		No filter is perfect. If a real message lands in Junk, open the Junk list in Messages and mark
		it as not junk.
	</p>

	<Faq {faqs} />
	<p>
		Related: <a href="/scams">phone and text scam guides</a> ·
		<a href="/iphone-app">NoSpamCalls for iPhone</a>
		· <a href="/block-spam-calls/iphone">stop spam calls on iPhone</a>
	</p>
</article>
