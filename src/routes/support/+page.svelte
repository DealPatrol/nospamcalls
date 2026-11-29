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
		Numbers with two or more complaints in the FCC Consumer Complaints data or the FTC Do Not Call
		reports are blocked. Numbers with a single complaint ring with a “Reported spam” label and are
		not blocked. You can add numbers to <strong>Never Block</strong> so they always ring, or
		<strong>Pause</strong> blocking for 1 hour or 24 hours, on the Calls tab. Neighbor-spoof prefix
		blocking (a whole 10,000-number range) is off unless you turn it on with a Pro subscription.
		Emergency numbers such as 911 cannot be blocked.
	</p>

	<h2>Turn on scam-text filtering</h2>
	<ol>
		<li>Go to Settings → Apps → Messages → Unknown &amp; Spam.</li>
		<li>Under SMS Filter, choose <strong>NoSpamCalls</strong>.</li>
	</ol>
	<p>
		iOS only asks the filter about texts from unknown senders. It never sees iMessage or texts from
		your contacts, and nothing in the message is uploaded.
	</p>

	<h2>Subscriptions</h2>
	<p>
		Optional auto-renewing subscriptions are sold only through your Apple ID: NoSpamCalls Pro
		($2.99/week, or $39.99/year with a 1-week free trial) and NoSpamCalls Pro + Burner ($4.99/week or
		$69.99/year). Manage or cancel any time in Settings → your name → Subscriptions, or tap Restore
		purchases / Manage subscription in the app. Refunds are handled by Apple. A burner number is
		released when you burn or release it, when you erase all data, or within 3 days after the
		subscription ends.
	</p>

	<h2>Erase your data</h2>
	<p>
		The app does not use an account. Settings → <strong>Erase all data</strong> deletes what the app
		stored on your iPhone, clears the Call Directory lists, and releases a burner number if you have
		one (its texts and voicemails are deleted on our servers). It does not cancel a subscription.
		Privacy policy: <a href="/privacy#ios-app">nospamcalls.org/privacy#ios-app</a>. Terms:
		<a href="/terms#ios-subscriptions">nospamcalls.org/terms#ios-subscriptions</a>.
	</p>
</article>
