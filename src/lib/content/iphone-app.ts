/**
 * NoSpamCalls for iPhone: one source of truth for the website's app copy and pricing.
 * Keep in sync with the iOS repo (DealPatrol/nospamcalls-ios, IOS_APP_STORE.md).
 * Flip APP_STORE_URL from null to the real listing once Apple approves the app; every CTA then links to it.
 */
export const APP_NAME = 'NoSpamCalls: Robocall Blocker';
export const APP_STORE_ID = '6840495681';
export const APP_STORE_URL: string | null = null;
export const APP_STATUS_LABEL = APP_STORE_URL
	? 'Download on the App Store'
	: 'Coming soon to the App Store';

export const APP_PRICING = {
	annual: '$39.99/year',
	annualTrial: '7-day free trial',
	/** $39.99 / 52 weeks, rounded to the cent. */
	annualPerWeek: '$0.77/week',
	monthly: '$4.99/month',
	weekly: '$2.99/week',
	summary:
		'Free core blocking. Optional NoSpamCalls Pro: $39.99/year with a 7-day free trial (best value, about $0.77/week), $4.99/month, or $2.99/week.'
} as const;

export const CONFIRMED_SPAM_RULE =
	'three or more separate FCC/FTC consumer complaints filed on at least two different days';

export const APP_FREE_FEATURES = [
	{
		label: 'Confirmed-spam call blocking',
		text: `Built on Apple’s Call Directory. Only confirmed spam (${CONFIRMED_SPAM_RULE}) is blocked.`
	},
	{
		label: '“Spam Risk” labels',
		text: 'Other reported numbers still ring, labeled “Spam Risk”, so you decide.'
	},
	{
		label: 'Scam text filter',
		text: 'Texts from unknown senders are checked on your iPhone for toll, parcel, bank and crypto lures and sent to Junk.'
	},
	{
		label: 'Never Block, Pause and Check a Number',
		text: 'Keep your doctor’s office ringing, pause blocking for an hour, and look up any number.'
	},
	{
		label: 'Data broker opt-out steps',
		text: 'Step-by-step opt-outs and deletion letters citing state privacy laws.'
	}
] as const;

export const APP_PRO_FEATURES = [
	{
		label: 'Unlimited personal blocklist',
		text: 'Block every number that slips through (free: 10).'
	},
	{ label: 'Custom text filter rules', text: 'Your own keywords and senders filtered to Junk.' },
	{ label: 'Face ID password vault', text: 'Logins stored only in your iPhone’s Keychain.' },
	{ label: 'Unlimited TCPA evidence log', text: 'Document every illegal call for a claim.' }
] as const;

export const APP_TRUST =
	'No account. No contacts access. No call forwarding. App Store privacy label: Data Not Collected.';
