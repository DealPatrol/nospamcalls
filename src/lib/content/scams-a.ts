import type { Guide } from "./types";
import { block, list, paragraphs } from "./html";
import {
	FCC_COMPLAINTS,
	FCC_HEALTH_OE_2026,
	FTC_REPORT,
	FTC_SSA,
	IRS_PHISH,
	IRS_SCAMS,
	MEDICARE,
	MEDICARE_CARD,
	MEDICARE_FRAUD_PDF,
	OIG_BRACE,
	OIG_GENETIC,
	OIG_TIPS,
	SSA_SCAM
} from "./sources";

const scam = (slug: string, label: string) => [
	{ href: "/scams", label: "Scam call guides" },
	{ href: `/scams/${slug}`, label }
];

export const SCAMS_A: Guide[] = [
	{
		slug: "irs-tax",
		path: "/scams/irs-tax",
		section: "scams",
		title: "IRS and tax call scams",
		description:
			"The IRS will not call to demand gift cards, crypto, or immediate payment under threat of arrest. How to spot a fake IRS call and where to report it.",
		headline: "IRS and tax call scams: what they sound like and what to do",
		answer:
			"The IRS does not call, text, or email to demand immediate payment with a gift card, cryptocurrency, or wire, or to threaten arrest. Hang up, look up the IRS yourself, and report the contact to the Treasury Inspector General for Tax Administration and the FTC.",
		schema: "Article",
		crumbs: scam("irs-tax", "IRS and tax scams"),
		faqs: [
			{
				q: "Will the IRS call me about a tax bill?",
				a: "The IRS may call in limited situations after it has already mailed you, but it will not demand immediate payment by gift card, cryptocurrency, or wire, and it will not threaten to arrest you on the spot. If you were not expecting a call, hang up and use a phone number or website you look up yourself."
			},
			{
				q: "What number do I call to check a tax scam?",
				a: "Report suspected IRS impersonation to the Treasury Inspector General for Tax Administration at 800-366-4484, and report the contact at ReportFraud.ftc.gov. For a real tax question, use IRS.gov or a number published there — not a number from the unexpected call."
			},
			{
				q: "Can I look up the number that claimed to be the IRS?",
				a: "Yes. Search the number on NoSpamCalls and report it if it was a scam. Remember that caller ID can be spoofed, so a number that looks official is not proof the IRS called you."
			}
		],
		sections: [
			{
				heading: "What an IRS or tax scam call is",
				html: paragraphs(
					"Tax impersonation calls, texts, or voicemails pretend to be the Internal Revenue Service, a state tax agency, or a tax-preparation brand. The goal is usually to scare you into paying or into giving your Social Security number, bank details, or a one-time passcode.",
					"The IRS publishes [[irs]] describing these tricks. A common script claims you owe a tax debt, that a lawsuit or arrest warrant is already in motion, or that you must stay on the line to protect a refund."
				)
			},
			{
				heading: "Warning signs",
				html: block(
					list([
						"The caller demands payment right now with a gift card, cryptocurrency, wire transfer, or a payment app.",
						"You are told not to hang up, not to tell anyone, or that police are on the way.",
						"The caller ID shows “IRS,” “Treasury,” or a local-looking number — caller ID is easy to spoof.",
						"You are asked to read back a code, confirm your Social Security number, or share online account passwords.",
						"The first contact is a threat. The IRS generally starts with mail, not a surprise demand for instant payment."
					]),
					paragraphs(
						"None of these signs replace official advice. When in doubt, hang up and use [[irs]] or a number you find on IRS.gov."
					)
				)
			},
			{
				heading: "What to do if you already picked up or paid",
				html: paragraphs(
					"Hang up. Do not call back a number left on voicemail unless you have independently confirmed it. Do not send more money or share more information.",
					"If you gave a bank or card number, contact that financial institution immediately. If you paid with a gift card, contact the card issuer and report it. If you shared a Social Security number, review the FTC identity-theft steps at [[ftcReport]] and consider a credit freeze.",
					'Report fake IRS calls, texts, and emails using [[irsPhish]]. The IRS directs people to report suspicious calls to the Treasury Inspector General for Tax Administration (TIGTA) at <a href="tel:+18003664484">800-366-4484</a>. Also file a report at [[ftcReport]] and, for illegal robocalls, with the [[fccComplaints]].'
				)
			},
			{
				heading: "How to check whether a tax contact is real",
				html: paragraphs(
					"Look up IRS.gov yourself. Do not use a link or callback number from the unexpected message. If you have a tax professional, ask them. If you truly owe a balance, official notices and payment options are described on the IRS site — not in a rushed phone threat."
				)
			}
		],
		related: [
			{ href: "/scams/social-security", label: "Social Security scams" },
			{ href: "/scams/bank-fraud-alert", label: "Fake bank fraud-alert calls and texts" },
			{ href: "/report-spam-calls", label: "How to report spam calls" },
			{ href: "/tcpa-rights", label: "Your rights under the TCPA" }
		],
		sources: [
			{ href: IRS_SCAMS, label: "IRS: Tax scams / consumer alerts" },
			{ href: IRS_PHISH, label: "IRS: Report fake IRS, Treasury, or tax-related messages" },
			{ href: FTC_REPORT, label: "FTC ReportFraud.ftc.gov" },
			{ href: FCC_COMPLAINTS, label: "FCC consumer complaints" }
		]
	},
	{
		slug: "social-security",
		path: "/scams/social-security",
		section: "scams",
		title: "Social Security call scams",
		description:
			"Your Social Security number cannot be suspended. How to recognize SSA impersonation calls and how to report them to SSA’s Office of the Inspector General and the FTC.",
		headline: "Social Security scams: your number is not suspended",
		answer:
			"The Social Security Administration will not call to say your Social Security number has been suspended or to demand payment by gift card or cryptocurrency. Hang up, and report the contact at SSA.gov/scam and ReportFraud.ftc.gov.",
		schema: "Article",
		crumbs: scam("social-security", "Social Security scams"),
		faqs: [
			{
				q: "Can Social Security suspend my Social Security number?",
				a: "No. The FTC and SSA have been clear: your Social Security number cannot be suspended, frozen, or blocked because of a crime or a missed call. That claim is a scam."
			},
			{
				q: "What is the real Social Security phone number?",
				a: "SSA’s national number is 1-800-772-1213. Use it only after you look it up yourself or find it on SSA.gov. Do not call a number from a suspicious voicemail or text. Report scams to the SSA Office of the Inspector General at 1-800-269-0271 or SSA.gov/scam."
			},
			{
				q: "What if I already gave my Social Security number?",
				a: "Hang up and stop sharing information. Report the contact to SSA’s OIG and the FTC, and review FTC identity-theft guidance, including a credit freeze if your number was exposed."
			}
		],
		sections: [
			{
				heading: "What these calls claim",
				html: paragraphs(
					"Social Security impersonators often say your number was used in a crime, that your benefits will stop today, or that your Social Security number has been “suspended.” [[ftcSsa]] and [[ssa]] both warn that this story is false.",
					"The caller may already know part of your name or date of birth, may spoof an 800 number, and may offer to transfer you to a fake office of the inspector general. The goal is fear, then payment or personal data."
				)
			},
			{
				heading: "Warning signs",
				html: block(
					list([
						"You are told your Social Security number is suspended, canceled, or flagged, and you must act this minute.",
						"Payment is demanded by gift card, cryptocurrency, wire, or a cash-reload product.",
						"The caller tells you to keep the conversation secret or to stay on the line while you drive to a store.",
						"You are asked for your full Social Security number, bank login, or a one-time passcode."
					]),
					paragraphs(
						"SSA may contact people in some cases about their benefits, but it will not use these scare-and-pay tactics. When a call surprises you, hang up and use [[ssa]]."
					)
				)
			},
			{
				heading: "What to do and where to report",
				html: paragraphs(
					'Hang up. Do not call back the number on caller ID or voicemail. If you need to reach Social Security, use <a href="tel:+18007721213">1-800-772-1213</a> or the contact options on SSA.gov.',
					'Report the contact to the SSA Office of the Inspector General at <a href="tel:+18002690271">1-800-269-0271</a> or through [[ssa]]. Also file a report at [[ftcReport]]. For illegal robocalls, use the [[fccComplaints]].',
					'You can also <a href="/report">report the number on NoSpamCalls</a> so other people can look it up. Caller ID may still be spoofed.'
				)
			}
		],
		related: [
			{ href: "/scams/irs-tax", label: "IRS and tax call scams" },
			{ href: "/scams/medicare", label: "Medicare scams" },
			{ href: "/report-spam-calls", label: "How to report spam calls" },
			{ href: "/scam-likely", label: "What “Scam Likely” means" }
		],
		sources: [
			{ href: SSA_SCAM, label: "Social Security Administration: Protect yourself from scams" },
			{ href: FTC_SSA, label: "FTC: Your Social Security number isn’t suspended — ever" },
			{ href: FTC_REPORT, label: "FTC ReportFraud.ftc.gov" },
			{ href: FCC_COMPLAINTS, label: "FCC consumer complaints" }
		]
	},
	{
		slug: "medicare",
		path: "/scams/medicare",
		section: "scams",
		title: "Medicare Scam Calls: How to Spot Them and What to Do (2026)",
		description:
			"Got a call about a new Medicare card, a free brace, or a genetic test? Medicare won’t call uninvited to ask for your number. Spot Medicare scam calls, what to do, and where to report them.",
		headline: "Medicare scam calls: fake cards, “free” braces and tests, and plan-switch pitches",
		answer:
			"Medicare says it will never call you uninvited to ask for personal information, sell you anything, or threaten to cancel your benefits. If an unexpected caller asks for your Medicare number, offers a new card, a free brace or genetic test, or pushes you to switch plans, hang up and call 1-800-MEDICARE (1-800-633-4227) yourself. Report fraud to 1-800-MEDICARE or the HHS-OIG hotline at 1-800-HHS-TIPS.",
		schema: "Article",
		crumbs: scam("medicare", "Medicare scams"),
		faqs: [
			{
				q: "Will Medicare call me and ask for my Medicare number?",
				a: "Not uninvited. Medicare.gov says Medicare will never call you uninvited to ask for personal or private information. Medicare or someone representing it calls only in limited cases: your own plan or the agent who enrolled you, a 1-800-MEDICARE representative returning a call you made, or a follow-up on a fraud report you filed."
			},
			{
				q: "Is there a new Medicare card I need to activate?",
				a: "A call saying you must activate, renew, or upgrade your Medicare card (including a “plastic” or “chip” card) by reading off your Medicare number is a scam pattern. Medicare says it won’t call you uninvited to ask for personal information. If your card is lost or damaged, request a replacement yourself through Medicare.gov or 1-800-MEDICARE."
			},
			{
				q: "Are “free” genetic tests or back braces a scam?",
				a: "Unsolicited offers are a known fraud pattern. HHS-OIG warns that scammers offer free genetic tests and braces to get your Medicare number, then bill Medicare. If Medicare denies a genetic test claim, you could owe the full cost, and unneeded braces billed to you could get a brace you need later denied. Only accept tests or equipment your own doctor ordered."
			},
			{
				q: "Open enrollment ended. Can a caller still switch my plan?",
				a: "Medicare Open Enrollment ran October 15 to December 7, 2026. The Medicare Advantage Open Enrollment Period runs January 1 to March 31. Scammers use both windows. Don’t join or switch a plan over the phone unless you called first; compare plans on Medicare.gov or with your State Health Insurance Assistance Program (SHIP)."
			},
			{
				q: "How do I report a Medicare scam call?",
				a: "Call 1-800-MEDICARE (1-800-633-4227, TTY 1-877-486-2048) or the HHS-OIG hotline at 1-800-HHS-TIPS (1-800-447-8477), or file online at tips.hhs.gov. Report the phone number and what the caller said at ReportFraud.ftc.gov too."
			},
			{
				q: "I gave a caller my Medicare number. What now?",
				a: "Call 1-800-MEDICARE and tell them. Check your Medicare Summary Notices or your Medicare.gov account for services, equipment, or tests you didn’t get. If you also shared your Social Security or bank details, go to IdentityTheft.gov and call your bank."
			}
		],
		sections: [
			{
				heading: "What Medicare scam calls sound like",
				html: block(
					paragraphs(
						"Callers pose as Medicare, a “Medicare benefits” office, a health plan, or a medical supplier. Caller ID may show a local number, a Washington, D.C. number, or a name like “Medicare,” and all of these can be spoofed. The FCC says health insurance scams are among the most common robocall complaints it receives, and that they spike during open enrollment. See [[fccHealth]]."
					),
					list([
						"<strong>New card scam:</strong> you need a new, plastic, or chip Medicare card, or your card must be “activated” or “verified,” so read off your Medicare number.",
						"<strong>Free brace or equipment:</strong> you qualify for a free knee or back brace, a diabetic supply kit, or other equipment “at no cost to you.”",
						"<strong>Free genetic or cancer screening:</strong> a cheek-swab kit is mailed to you if you confirm your Medicare details.",
						"<strong>Plan-switch pitch:</strong> a “better,” cheaper plan, extra benefits, or a grocery or gift card if you switch today.",
						"<strong>Threat or refund:</strong> your benefits will be canceled, or you are owed a refund, unless you verify your information."
					])
				)
			},
			{
				heading: "What real Medicare calls look like",
				html: paragraphs(
					"According to [[medicareCard]] and [[medicarePdf]], Medicare will never call you uninvited to ask for personal information, and will not call to sell you anything or visit your home. Medicare, or someone representing it, will only call and ask for personal information if you are already a member of a Medicare plan (or the agent who helped you join is calling), if a 1-800-MEDICARE representative is returning your call, or if you reported fraud and someone is following up.",
					"Medicare also says to protect your Medicare number like a credit card and give it only to your doctors, insurers acting on your behalf, or people you trust who work with Medicare, such as your State Health Insurance Assistance Program (SHIP)."
				)
			},
			{
				heading: "Why “free” tests and braces cost you",
				html: paragraphs(
					"HHS-OIG warns that fraudsters offer “free” genetic tests by phone, at health fairs, and door to door to collect Medicare numbers and bill Medicare. If Medicare denies the claim, you could be responsible for the full cost, which can be thousands of dollars. See [[oigGenetic]].",
					"In the brace scheme described in [[oigBrace]], a caller offers a free brace; once you confirm your Medicare information, braces arrive whether you need them or not, and Medicare is billed for each one. That billing can lead Medicare to deny a brace you actually need later. If a kit or equipment you didn’t order shows up, refuse it or return it to the sender and note the sender’s name and date."
				)
			},
			{
				heading: "What to do if you get a Medicare scam call",
				html: block(
					list([
						"Hang up. Don’t confirm your name, Medicare number, Social Security number, or bank details, and don’t press a key to “speak to an agent.”",
						'Call <a href="tel:+18006334227">1-800-MEDICARE</a> (1-800-633-4227, TTY 1-877-486-2048) yourself if you’re unsure whether a call was real.',
						"Report it to 1-800-MEDICARE or [[oigTips]], and report the calling number at [[ftcReport]].",
						"Check your Medicare Summary Notices or your Medicare.gov account for tests, equipment, or visits you didn’t get.",
						"If you shared personal or bank details, use [[identityTheft]] and call your bank."
					]),
					paragraphs(
						'Health-plan robocalls often keep coming from new numbers. Turn on your carrier’s free scam blocking (<a href="/block-spam-calls/att">AT&amp;T</a>, <a href="/block-spam-calls/verizon">Verizon</a>, <a href="/block-spam-calls/t-mobile">T-Mobile</a>), and look up a number in our free <a href="/blocklist">spam number lookup</a>. Setting up a parent’s phone? Our <a href="/family-setup">family setup kit</a> walks through it.'
					)
				)
			},
			{
				heading: "Enrollment season: dates scammers use",
				html: paragraphs(
					"Medicare Open Enrollment ran from October 15 to December 7, 2026. The Medicare Advantage Open Enrollment Period runs from January 1 to March 31, when people in a Medicare Advantage plan can switch plans or return to Original Medicare. Expect plan-switch calls in both windows.",
					"Medicare.gov says not to join a Medicare health or drug plan over the phone unless you called and asked for help. To compare plans, use [[medicare]] or your local SHIP, which offers free counseling."
				)
			}
		],
		related: [
			{ href: "/scams/social-security", label: "Social Security scams" },
			{ href: "/scams/irs-tax", label: "IRS and tax scams" },
			{ href: "/family-setup", label: "Set up a parent’s phone against scam calls" },
			{ href: "/blocklist", label: "Free spam number lookup" },
			{ href: "/report-spam-calls", label: "How to report spam calls" }
		],
		sources: [
			{ href: MEDICARE_CARD, label: "Medicare.gov: Your Medicare card (Say no to scams)" },
			{ href: MEDICARE, label: "Medicare.gov: Reporting Medicare fraud and abuse" },
			{ href: MEDICARE_FRAUD_PDF, label: "Medicare: Protecting Yourself From Fraud (CMS Product No. 10111)" },
			{ href: OIG_GENETIC, label: "HHS-OIG: Fraud alert, genetic testing scam" },
			{ href: OIG_BRACE, label: "HHS-OIG: Fraud alert, nationwide brace scam" },
			{ href: OIG_TIPS, label: "HHS-OIG hotline: tips.hhs.gov" },
			{ href: FCC_HEALTH_OE_2026, label: "FCC: Beware of health care and open enrollment scams (Nov. 2026)" },
			{ href: FTC_REPORT, label: "FTC ReportFraud.ftc.gov" }
		]
	}
];
