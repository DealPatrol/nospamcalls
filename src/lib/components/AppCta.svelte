<script lang="ts">
	import { APP_PRICING, APP_STATUS_LABEL, APP_STORE_URL } from '#lib/content/iphone-app';

	let {
		heading = 'Block spam calls automatically on your iPhone',
		body = 'NoSpamCalls for iPhone labels numbers from public reports “Spam Risk,” blocks numbers you choose, and filters scam texts from unknown senders, all on your device.',
		source = 'site'
	}: { heading?: string; body?: string; source?: string } = $props();
	const href = $derived(
		APP_STORE_URL
			? `${APP_STORE_URL}?ct=${encodeURIComponent(source)}`
			: `/iphone-app?ref=${encodeURIComponent(source)}`
	);
</script>

<aside class="topic-cta topic-cta--app no-print">
	<h2>{heading}</h2>
	<p>{body}</p>
	<p class="muted">{APP_PRICING.summary}</p>
	<p>
		<a class="cta-button" {href}>
			{APP_STORE_URL ? APP_STATUS_LABEL : 'Get NoSpamCalls for iPhone'}
		</a>{#if !APP_STORE_URL}<span class="muted"> · {APP_STATUS_LABEL}</span>{/if}
	</p>
</aside>
