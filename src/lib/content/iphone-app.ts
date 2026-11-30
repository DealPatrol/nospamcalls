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
	/** Every plan (yearly, monthly, weekly) has the same 7-day free intro offer. */
	trialAll: 'Every plan starts with a 7-day free trial for eligible new subscribers.',
	/** $39.99 / 52 weeks, rounded to the cent. */
	annualPerWeek: '$0.77/week',
	monthly: '$4.99/month',
	weekly: '$2.99/week',
	summary:
		'Free number scan and TCPA rights kit. NoSpamCalls Pro (call blocking + scam text filter) starts with a 7-day free trial, then $39.99/year (best value, about $0.77/week), $4.99/month, or $2.99/week.'
} as const;

export const CONFIRMED_SPAM_RULE =
	'three or more separate FCC/FTC consumer complaints filed on at least two different days';

export const APP_FREE_FEATURES = [
	{
		label: 'Free number scan',
		text: 'Enter your number and get a spam threat level, computed on your iPhone from public FCC/FTC complaint data and spoofing near your number. Every point is explained, and the number is never uploaded.'
	},
	{
		label: 'Check a Number',
		text: 'Look up any number against the same complaint data before you answer.'
	},
	{
		label: 'TCPA Rights & Case Kit',
		text: 'A plain-English guide to your rights with every source cited, stop scripts, a do-not-call letter, a case checklist and a 5-entry evidence log with PDF/CSV export. General information, not legal advice.'
	},
	{
		label: 'Data broker opt-out steps',
		text: 'Step-by-step opt-outs and deletion letters citing state privacy laws.'
	}
] as const;

export const APP_PRO_FEATURES = [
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
		label: 'Your blocklist and rules',
		text: 'Block any number, keyword or sender, with Never Block and Pause.'
	},
	{
		label: 'Face ID password vault and unlimited evidence log',
		text: 'Logins stay in your iPhone’s Keychain; log every illegal call.'
	}
] as const;

export const APP_TRUST =
	'No account. No contacts access. No call forwarding. App Store privacy label: Data Not Collected.';
