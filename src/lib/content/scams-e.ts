import type { Guide } from './types';
import { block, list, paragraphs } from './html';
import {
	FCC_SPOOFING,
	FCC_STOP,
	TSR_ADVANCE_FEE
} from './sources';

const FTC_DEBT_RELIEF =
	'https://consumer.ftc.gov/consumer-alerts/2026/03/looking-debt-relief-heres-how-avoid-scam';
const FTC_INTEREST =
	'https://consumer.ftc.gov/consumer-alerts/2026/04/say-no-thanks-unexpected-offers-lower-your-credit-card-interest-rate';
const FTC_SCAMMED = 'https://consumer.ftc.gov/articles/what-do-if-you-were-scammed';

const a = (href: string, label: string) =>
	'<a href="' + href + '" rel="noopener noreferrer">' + label + '</a>';

export const SCAMS_E: Guide[] = [
	{
		slug: 'debt-relief-robocalls',
		path: '/scams/debt-relief-robocalls',
		section: 'scams',
		title: 'Debt Relief Robocalls and Lower Interest Rate Scam Calls',
		description:
			'Got a call offering to settle your debt or lower your credit card interest rate? See the FTC warning signs and find legitimate help.',
		headline: 'Debt relief robocalls and calls offering to lower your interest rate',
		answer:
			'If you get an unexpected call or text offering to settle your debts quickly or lower your credit card interest rate, don’t share personal or financial information. The FTC says only scammers ask you to pay for debt relief before they settle any of your debts or enroll you in a debt management plan, and anyone guaranteeing to settle all your debts or get fast loan forgiveness is a scammer. Hang up and contact your creditor or a credit counselor using contact details you find yourself.',
		schema: 'Article',
		updated: '2026-12-31',
		crumbs: [
			{ href: '/scams', label: 'Scam call guides' },
			{ href: '/scams/debt-relief-robocalls', label: 'Debt relief robocalls' }
		],
		faqs: [
			{
				q: 'Are debt relief robocalls a scam?',
				a: 'Many are. The FTC has taken action against companies that used robocalls to promise lower credit card interest rates in exchange for an upfront fee. Treat an unexpected offer to reduce your debt with suspicion, and never pay a fee before the company has actually reduced a debt.'
			},
			{
				q: 'Can a debt relief company charge a fee up front?',
				a: 'Generally, no, when it sells debt relief by telemarketing. Under the FTC’s Telemarketing Sales Rule, 16 CFR 310.4(a)(5), the company must first change the terms of at least one debt under an agreement you accepted, and you must have made at least one payment under that agreement. The rule also limits how fees can be divided when debts are settled one by one.'
			},
			{
				q: 'The caller knew my credit card balance or the last digits of my Social Security number. Is the call real?',
				a: 'Not necessarily. The FTC warns that some scammers use information they already have, such as the last four digits of your Social Security number, your ZIP code, or your exact credit card balance, to get you to trust them. Knowing some of your details does not prove the caller is legitimate.'
			},
			{
				q: 'What should I do if I already pressed a key on a debt relief robocall?',
				a: 'If you only answered or pressed a key and didn’t share information or pay, hang up, block the number, and turn on call screening for future calls. Watch for follow-up calls, and don’t respond to further unexpected offers.'
			},
			{
				q: 'How is a debt relief call different from a debt collector call?',
				a: 'A debt collector says you owe money and asks you to pay it. A debt relief caller offers a service that claims to reduce or settle debts, often for a fee. Either kind of caller can be fake. In both cases, verify the company independently before sharing information or sending money.'
			}
		],
		sections: [
			{
				heading: 'Warning signs of a debt relief scam call or text',
				html: block(
					paragraphs(
						'These offers can arrive as a recorded call, a call from a person, or a text message. The FTC describes several signs that an offer is dishonest in its ' +
							a(FTC_DEBT_RELIEF, 'March 2026 alert on debt relief scams') +
							' and its ' +
							a(FTC_INTEREST, 'April 2026 alert on interest rate offers') +
							'.'
					),
					list([
						'You didn’t contact the company. They called or texted you out of the blue.',
						'They want a fee before settling any debt or enrolling you in a debt management plan.',
						'They guarantee that all your debt will be settled, or promise fast loan forgiveness.',
						'They claim to offer a “new government program” for a fee, or want to enroll you without reviewing your finances.',
						'They ask for personal or financial information, such as bank account or card numbers.',
						'They say the offer is only available for a limited time to push you into deciding now.',
						'They tell you to stop talking to or paying your creditors. Stopping payments can lead to more debt and default.'
					])
				)
			},
			{
				heading: 'When a telemarketed debt relief company can charge you',
				html: block(
					paragraphs(
						'The ' +
							a(TSR_ADVANCE_FEE, 'FTC’s Telemarketing Sales Rule, 16 CFR 310.4(a)(5),') +
							' covers fees for debt relief services sold by telemarketing. The company cannot request or receive a fee until all of the following are true:'
					),
					list(
						[
							'The company has renegotiated, settled, reduced, or otherwise changed the terms of at least one debt through a settlement agreement, debt management plan, or other valid contract that you signed or accepted.',
							'You have made at least one payment under that agreement between you and the creditor or debt collector.',
							'If your debts are resolved one at a time, each fee follows the rule’s limits, such as being proportional to the overall fee.'
						],
						true
					),
					paragraphs(
						'The rule separately allows some companies to require you to put money into a dedicated account, under conditions that include holding the account at an insured financial institution and letting you leave the service at any time without penalty. The company still cannot take its fee from that account before meeting the conditions above. If you are asked to pay a fee for debt relief before anything has happened, end the conversation.'
					)
				)
			},
			{
				heading: 'What to do when the next call comes',
				html: block(
					list(
						[
							'Hang up without giving out information. For texts, don’t reply and don’t click links.',
							'Save the date, the number shown, and a screenshot or voicemail if you want to report the call.',
							'Block the number. Caller ID can be faked, as explained in [[fccSpoofing]], so also turn on your phone’s or carrier’s call filtering.',
							'Register your number with the National Do Not Call Registry at [[dnc]].',
							'Report the call at [[ftcReport]]. For unwanted robocalls, you can also file through the [[fccComplaints]]. See [[fccStop]] for more ways to block unwanted calls.'
						],
						true
					),
					paragraphs(
						'You can <a href="/#lookup">check the number</a> against federal complaint reports and find blocking steps in our <a href="/stop-spam-calls">guide to stopping spam calls</a>. A complaint report is not proof of who placed a call.'
					)
				)
			},
			{
				heading: 'If you need help paying your debts',
				html: block(
					list([
						'<strong>Call the companies you owe.</strong> Use the number on the back of your card or on your statement. Explain your situation and ask about a lower interest rate, a hardship program, or a payment plan.',
						'<strong>Look for a reputable credit counselor.</strong> The FTC says reputable credit counseling organizations should send you free information about their services before you share details about your situation, review your finances thoroughly, and not charge in advance for help they haven’t given.',
						'<strong>Check local options.</strong> Local credit unions, universities, community colleges, and military personal financial managers may offer low-cost credit counseling. Ask about costs before signing up.',
						'<strong>Get agreements in writing.</strong> Before agreeing to any plan, make sure you understand how it works, what it costs, and how it could affect your credit.'
					]),
					paragraphs(
						'A short question list can help when you compare options: What exactly will you do with each debt? When will I pay your first fee? Should I keep paying my creditors in the meantime? What happens if a creditor refuses to settle? Ask for the answers in writing and take time to read them.'
					)
				)
			},
			{
				heading: 'If you already paid or shared information',
				html: block(
					list([
						'Contact the company you used to pay, such as your credit card issuer or bank, right away. Explain that it was a scam and ask whether the payment can be reversed. Use a number you look up yourself.',
						'Check with your creditors directly to see whether your accounts are still current. Don’t rely on the debt relief company’s word.',
						'If you shared sensitive personal information, follow the recovery steps at [[identityTheft]].',
						'Report the scam at [[ftcReport]] and to the [[cfpbComplaint]]. If you lost money to an online scam, you can also report it to the ' +
							a('https://www.ic3.gov/', 'FBI Internet Crime Complaint Center (IC3)') +
							'.'
					]),
					paragraphs(
						'The FTC’s guide ' +
							a(FTC_SCAMMED, 'What To Do if You Were Scammed') +
							' lists steps for different payment methods. Be cautious if another caller later promises to get your money back for a fee.'
					),
					paragraphs('This page is general information, not legal or financial advice.')
				)
			}
		],
		related: [
			{ href: '/scams/debt-collector', label: 'Debt collector scams versus real collectors' },
			{ href: '/scams/loan-you-didnt-apply-for', label: 'Calls about a loan you didn’t apply for' },
			{ href: '/spam-call-data', label: 'List of most-reported scammer phone numbers' },
			{ href: '/tcpa-rights', label: 'Your rights under the TCPA' },
			{ href: '/report-spam-calls', label: 'How to report spam calls' }
		],
		sources: [
			{
				href: FTC_DEBT_RELIEF,
				label: 'FTC: Looking for debt relief? Here’s how to avoid a scam (March 2026)'
			},
			{
				href: FTC_INTEREST,
				label:
					'FTC: Say “no, thanks” to unexpected offers to lower your credit card interest rate (April 2026)'
			},
			{
				href: 'https://consumer.ftc.gov/consumer-alerts/2024/03/carrying-credit-card-debt-how-avoid-debt-relief-scams',
				label: 'FTC: Carrying credit card debt? How to avoid debt relief scams'
			},
			{
				href: 'https://consumer.ftc.gov/consumer-alerts/2025/07/spot-scams-while-getting-out-debt',
				label: 'FTC: Spot scams while getting out of debt'
			},
			{ href: TSR_ADVANCE_FEE, label: 'eCFR: Telemarketing Sales Rule, 16 CFR 310.4' },
			{ href: FTC_SCAMMED, label: 'FTC: What To Do if You Were Scammed' },
			{ href: FCC_STOP, label: 'FCC: Stop unwanted robocalls and texts' },
			{ href: FCC_SPOOFING, label: 'FCC: Caller ID spoofing' },
			{ href: 'https://www.ic3.gov/', label: 'FBI Internet Crime Complaint Center' }
		]
	}
];
