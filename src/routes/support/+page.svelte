<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const canonical = $derived(`${data.origin}/support`);
</script>

<svelte:head>
	<title>iPhone app support — NoSpamCalls</title>
	<meta
		name="description"
		content="Help for the NoSpamCalls iPhone app: turn on call blocking and text filtering, manage subscriptions, erase your data, and contact support."
	/>
	<link rel="canonical" href={canonical} />
</svelte:head>

<article class="prose">
	<h1>NoSpamCalls iPhone app support</h1>
	<p>
		This page is for the <strong>NoSpamCalls: Robocall Blocker</strong> iPhone app. For the free website
		tools, start at <a href="/">nospamcalls.org</a>. Email
		<a href="mailto:info@nospamcalls.org?subject=NoSpamCalls%20iOS">info@nospamcalls.org</a> if you
		need help.
	</p>

	<h2>Turn on call blocking</h2>
	<ol>
		<li>Open NoSpamCalls and finish onboarding so the spam list can download.</li>
		<li>Go to the iPhone Settings app → Apps → Phone → Call Blocking &amp; Identification.</li>
		<li>Turn on <strong>NoSpamCalls</strong>.</li>
	</ol>
	<p>
		<strong>Only confirmed spam is blocked.</strong> A number counts as confirmed spam when it has three
		or more separate consumer complaints in the FCC Consumer Complaints data or the FTC Do Not Call
		reports, filed on at least two different days. Every other reported number is not blocked: it
		rings with the category label “Spam Risk” so you can decide. Labels are categories only; the app
		never shows a name, business or owner. You can switch the list to labels only, add numbers to
		<strong>Never Block</strong> so they always ring, or <strong>Pause</strong> blocking for 1 hour
		or 24 hours, on the Calls tab. Numbers you add to your own blocklist are blocked because you chose
		them. The app never blocks whole number ranges or prefixes. Emergency numbers such as 911 cannot be
		blocked.
	</p>
	<p>
		Spoofed calls can show any number, so no app can stop every spam call. If a legitimate caller is
		labeled or blocked, add the number to Never Block and email us so we can review it.
	</p>

	<h2>Turn on scam-text filtering</h2>
	<ol>
		<li>Go to Settings → Apps → Messages → Unknown &amp; Spam.</li>
		<li>Under SMS Filtering, choose <strong>NoSpamCalls</strong>.</li>
	</ol>
	<p>
		iOS only asks the filter about texts from unknown senders. It never sees iMessage or texts from
		your contacts, and nothing in the message is uploaded.
	</p>

	<h2>Subscriptions</h2>
	<p>
		The number scan, Check a Number and the TCPA Rights &amp; Case Kit are free. <strong>NoSpamCalls Pro</strong> is an
		auto-renewing subscription sold only through your Apple Account: <strong>$39.99 per year</strong>,
		<strong>$4.99 per month</strong>, or
		<strong>$2.99 per week</strong>, each with a 7-day free trial for eligible new subscribers. Pro provides
		confirmed-spam call blocking, “Spam Risk” labels, the scam text filter, your own blocklist and rules, a Face ID password vault and an unlimited
		evidence log. If the trial ends without a subscription, or the subscription lapses, the app turns blocking, labels and text filtering off on its own. Manage or cancel any time in Settings → your name → Subscriptions at least 24
		hours before renewal, or tap Restore Purchases / Manage subscription in the app. Refunds are handled
		by Apple.
	</p>

	<h2>Erase your data</h2>
	<p>
		The app does not use an account and does not collect personal data. Settings →
		<strong>Erase all data</strong> deletes what the app stored on your iPhone and clears the Call
		Directory lists. It does not cancel a subscription. Privacy policy:
		<a href="/privacy#ios-app">nospamcalls.org/privacy#ios-app</a>. Terms:
		<a href="/terms#ios-subscriptions">nospamcalls.org/terms#ios-subscriptions</a>.
	</p>
</article>
