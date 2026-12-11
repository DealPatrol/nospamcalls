<script lang="ts">
	import SeoHead from '#lib/components/SeoHead.svelte';
	import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
	import Faq from '#lib/components/Faq.svelte';
	import AppCta from '#lib/components/AppCta.svelte';
	import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, type Crumb } from '#lib/seo';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const path = '/best-spam-call-blockers';
	const canonical = $derived(`${data.origin}${path}`);
	const crumbs: Crumb[] = [
		{ href: '/', label: 'Home' },
		{ href: '/compare', label: 'Compare' },
		{ href: path, label: 'Best spam call blockers for iPhone' }
	];
	const title = 'Best Spam Call Blockers for iPhone (2026 Comparison)';
	const description =
		'Compare NoSpamCalls, Robokiller, Hiya, Truecaller and Cloaked. Explore call blocking, text filtering, privacy features, pricing and limitations.';

	type Pick = {
		name: string;
		price: string;
		calls: string;
		texts: string;
		privacy: string;
		limits: string;
		url: string;
		source: string;
	};
	const PICKS: Pick[] = [
		{
			name: 'NoSpamCalls (our app)',
			price:
				'Free number scan · Pro (blocking + text filter) 7-day free trial, then $39.99/yr, $4.99/mo, or $2.99/wk',
			calls:
				'Labels numbers from public FCC/FTC consumer reports “Spam Risk” and blocks numbers you add to your personal blocklist.',
			texts: 'Free on-device scam text filter for unknown senders.',
			privacy: 'No account required; personal settings stay on your iPhone.',
			limits:
				'Coming soon to the App Store. No AI call screening or reverse lookup; uses public complaint data.',
			url: '/iphone-app',
			source: 'This site'
		},
		{
			name: 'RoboKiller',
			price: 'Free tier · paid subscription after a 7-day trial (App Store lists $9.99–$89.99)',
			calls: 'Spam ID and block lists free; Answer Bots and screening on paid plans.',
			texts: 'Spam-text filtering on paid plans.',
			privacy: 'Account-based service; see its privacy policy.',
			limits: 'Best features need a subscription.',
			url: 'https://support.robokiller.com/hc/en-us/articles/17475620993300-What-is-Freemium',
			source: 'RoboKiller help center + App Store'
		},
		{
			name: 'Hiya',
			price: 'Basic $0 · Premium $3.99/mo',
			calls: 'Free caller ID and spam alerts; Premium adds automatic blocking and Call Screener.',
			texts: 'Not its main focus.',
			privacy: 'See its privacy policy.',
			limits: 'Blocking and screening are Premium.',
			url: 'https://www.hiya.com/products/apps/hiya-spam-blocker',
			source: 'hiya.com'
		},
		{
			name: 'Truecaller',
			price: 'Premium $74.99/yr (US iPhone App Store)',
			calls: 'Caller ID and spam blocking.',
			texts: 'SMS fraud detection features.',
			privacy: 'Caller ID relies on a large crowd-sourced database; see its privacy policy.',
			limits: 'Highest yearly price of the dedicated blockers here.',
			url: 'https://apps.apple.com/us/app/truecaller-premium-caller-id/id448142450',
			source: 'Apple App Store listing'
		},
		{
			name: 'Cloaked',
			price: '$119.99/yr or $14.99/mo (Individual)',
			calls: 'Call Guard AI call screening.',
			texts: 'Part of a broader privacy suite.',
			privacy: 'Phone and email aliases plus data-broker removal.',
			limits: 'A bundle: you pay for aliases and removal even if you only want call blocking.',
			url: 'https://www.cloaked.com/plans',
			source: 'cloaked.com/plans'
		}
	];
	const faqs = [
		{
			q: 'What is the best free spam call blocker for iPhone?',
			a: 'Start with what’s built in: iOS 26 Screen Unknown Callers and your carrier’s free spam filter. Then add a Call Directory app. NoSpamCalls labels numbers from public reports, blocks numbers you choose and filters scam texts, with a 7-day free trial.'
		},
		{
			q: 'Do spam blocker apps see my calls?',
			a: 'On iPhone, Call Directory apps hand iOS a list of numbers to block or label. iOS doesn’t tell the app who called, so a blocker can’t truly count blocked calls. Be wary of apps that show exact ‘calls blocked’ totals.'
		},
		{
			q: 'Why don’t blockers stop every robocall?',
			a: 'Scammers spoof numbers, often a different one every call. Lists catch repeat offenders; screening catches the rest. Use both.'
		},
		{
			q: 'Are you biased?',
			a: 'Yes, we make NoSpamCalls, so we list it first. Prices for other apps come from each company’s pricing page or App Store listing linked in the table; check them before you buy because they change.'
		}
	];
</script>

<SeoHead
	{title}
	{description}
	{canonical}
	jsonLd={[
		breadcrumbJsonLd(data.origin, crumbs),
		articleJsonLd({ origin: data.origin, path, headline: title, description }),
		faqJsonLd(faqs)
	]}
/>
<Breadcrumbs {crumbs} />

<article class="prose">
	<h1>Best spam call blockers for iPhone (2026 comparison)</h1>
	<p class="notice">
		<strong>Disclosure:</strong> NoSpamCalls makes one of the apps on this page. We list it first and
		say so. Other prices come from the linked pricing pages and App Store listings (November 2026) and
		can change.
	</p>
	<div class="answer-box">
		<p class="answer-label">In short</p>
		<p>
			Turn on the free tools first: iOS Screen Unknown Callers and your carrier’s spam filter. If
			spam still gets through, pick an app by what you need: privacy-first blocking with no account
			(NoSpamCalls), call screening bots (RoboKiller), caller ID (Hiya, Truecaller), or a full
			privacy bundle with aliases (Cloaked).
		</p>
	</div>

	<h2>Comparison table</h2>
	<div class="table-wrap">
		<table>
			<thead>
				<tr>
					<th>App</th><th>Price</th><th>Call blocking</th><th>Text filtering</th><th>
						Privacy
					</th><th>Limitations</th>
				</tr>
			</thead>
			<tbody>
				{#each PICKS as p}
					<tr>
						<td>
							<a href={p.url} rel={p.url.startsWith('http') ? 'noopener noreferrer' : undefined}>
								<strong>{p.name}</strong>
							</a><br /><span class="muted small">Source: {p.source}</span>
						</td>
						<td>{p.price}</td><td>{p.calls}</td><td>{p.texts}</td><td>{p.privacy}</td><td>
							{p.limits}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<h2>How we compared them</h2>
	<ul>
		<li>
			<strong>Blocking accuracy and rules:</strong> what gets blocked automatically and what only gets
			labeled.
		</li>
		<li>
			<strong>Text filtering:</strong> whether scam texts from unknown senders are filtered, and where
			that runs.
		</li>
		<li><strong>Privacy:</strong> account requirements and what data the app says it collects.</li>
		<li><strong>Price:</strong> the full yearly cost, not just the trial.</li>
	</ul>

	<AppCta
		heading="Try the privacy-first option"
		body="NoSpamCalls for iPhone needs no account and keeps your personal protection settings on your iPhone. Calls from reported numbers can ring with the “Spam Risk” label; personal blocklist entries are blocked."
		source="best_blockers"
	/>

	<h2>Free alternatives worth turning on first</h2>
	<ul>
		<li>
			<a href="/block-spam-calls/iphone">How to stop spam calls on iPhone</a> (built-in settings)
		</li>
		<li><a href="/setup">Carrier spam filter setup</a> for Verizon, AT&amp;T and T-Mobile</li>
		<li>
			<a href="/">Free spam number lookup</a> and <a href="/text-scam-check">scam text checker</a>
		</li>
	</ul>

	<Faq {faqs} />
	<p>
		See also the full <a href="/compare">free vs. paid comparison</a>, including data-broker removal
		and email tools.
	</p>
</article>
