import type { Guide } from "./types";
import { block, list, paragraphs } from "./html";
import {
	DNC,
	FCC_BLOCKING,
	FCC_COMPLAINTS,
	FCC_STOP,
	FCC_UNWANTED,
	FTC_REPORT,
	IRS_PHISH,
	MEDICARE,
	SSA_SCAM,
	TCPA_STATUTE,
	USA_GOV,
	USTELECOM_LABELS
} from "./sources";

export const LEARN_GUIDES: Guide[] = [
	{
		slug: "scam-likely",
		path: "/scam-likely",
		section: "learn",
		title: "Scam Likely Calls: What It Means and Who’s Calling",
		description:
			"Scam Likely is T-Mobile’s warning on a risky call. Verizon says Potential Spam and AT&T says Spam Risk. What each label means and what to do.",
		headline: "What does “Scam Likely” mean?",
		answer:
			"“Scam Likely” is not a person or a company. It is the warning T-Mobile (and Metro by T-Mobile) shows in place of the caller’s name when its network scores the calling number as a likely scam. Other carriers use other words: Verizon shows “Potential Spam” and AT&T shows “Spam Risk” or “Fraud Risk.” The label is an automated guess from call patterns and reports, not a court or government verdict, so it can be wrong in both directions: some scams still ring through, and some legitimate callers get flagged.",
		schema: "Article",
		crumbs: [{ href: "/scam-likely", label: "What “Scam Likely” means" }],
		faqs: [
			{
				q: "Who is “Scam Likely” and why do they keep calling me?",
				a: "Nobody named Scam Likely is calling. Your carrier replaced the caller’s name with a warning because the number looks like scam traffic. Many different numbers can show the same label, often spoofed to look local. Several a day usually means your number is on robocall lists, not that one caller is targeting you."
			},
			{
				q: "Scam Likely, Spam Likely, Potential Spam, Spam Risk: which carrier shows which?",
				a: "T-Mobile and Metro show “Scam Likely” for likely fraud (and “Potential Spam” for some unwanted sales calls). Verizon’s Call Filter shows “Potential Spam.” AT&T’s ActiveArmor shows “Spam Risk” or “Fraud Risk.” Android’s Phone by Google app can add its own “Suspected spam caller” warning. They all mean the same thing: the network thinks the call is unwanted or risky."
			},
			{
				q: "Should I call a Scam Likely number back?",
				a: "No. Calling back confirms your number is active and can lead to more calls or premium-rate charges. If it might be a real business (a pharmacy, clinic, or delivery service), look up that company’s official number yourself and call it instead. You can also look the number up on NoSpamCalls first."
			},
			{
				q: "How do I stop Scam Likely calls from ringing?",
				a: "Labels are on by default, but blocking usually is not. T-Mobile customers can turn on Scam Block in the T-Life app so Scam Likely calls never ring. Verizon (Call Filter) and AT&T (ActiveArmor) have free spam blocking in their apps. On iPhone you can also turn on Silence Unknown Callers. Our free spam-blocker checkup walks through each step."
			},
			{
				q: "¿Qué significa “Scam Likely”?",
				a: "“Scam Likely” significa “probable estafa.” Es una advertencia automática de T-Mobile cuando cree que la llamada es fraudulenta. No es el nombre de quien llama. Si no esperaba la llamada, deje que vaya al buzón de voz y no devuelva la llamada."
			},
			{
				q: "Who puts “Scam Likely” on the call?",
				a: "Usually your wireless carrier or a connected call-filtering app. The FCC requires carriers to implement caller-ID authentication (often discussed as STIR/SHAKEN) and allows call blocking and labeling tools. The exact words on your screen come from the carrier or app, not from NoSpamCalls."
			},
			{
				q: "If a call is labeled “Scam Likely,” is it definitely a scam?",
				a: "No. It is a risk score or reputation flag. Treat it as a reason to be careful, not as proof. If you were expecting a call from a business, you can look the official number up yourself and call back on that number."
			},
			{
				q: "My business is being labeled “Scam Likely.” What can I do?",
				a: "This is a known problem for some legitimate callers. Start with your carrier or the analytics provider your carrier uses, make sure your caller-ID authentication is set up, and avoid calling patterns that look like robocall traffic. NoSpamCalls has a free waitlist for businesses that want help with number reputation."
			},
			{
				q: "Does “Scam Likely” mean I should not answer?",
				a: "If you were not expecting the call, it is reasonable to let it go to voicemail. If you do answer and the caller pressures you for payment or personal data, hang up and use official channels instead."
			}
		],
		sections: [
			{
				heading: "A label, not a legal judgment",
				html: paragraphs(
					"When your iPhone or Android screen says Scam Likely, Spam Risk, or something similar, your carrier or a filtering service is trying to warn you. The FCC’s [[fccBlocking]] and [[fccStop]] explain that carriers may block or label calls they believe are unwanted or illegal. The flag is automated. It can miss a scam, and it can tag a real business, a school, a clinic, or a local government office.",
					"Caller ID can also be spoofed. A local area code, a familiar company name, or even a “Scam Likely” tag should not be your only test. If something is important, hang up and place a new call to a number you already have or look up independently."
				)
			},
			{
				heading: "Scam Likely vs. Potential Spam vs. Spam Risk",
				html: list([
					"<strong>T-Mobile and Metro:</strong> “Scam Likely” (likely fraud). Some unwanted sales calls show “Potential Spam.” Turn on Scam Block in the T-Life app to stop Scam Likely calls from ringing.",
					"<strong>Verizon:</strong> “Potential Spam” in Call Filter. High-risk spam can be sent straight to voicemail.",
					"<strong>AT&amp;T:</strong> “Spam Risk” or “Fraud Risk” in ActiveArmor. Fraud Risk calls are blocked automatically.",
					"<strong>Android (Phone by Google):</strong> “Suspected spam caller,” on top of any carrier label."
				])
			},
			{
				heading: "What you should do as a consumer",
				html: paragraphs(
					'Let unexpected flagged calls go to voicemail. Use <a href="/block-spam-calls">spam-blocking tools</a> on your phone and carrier. Look up the number on NoSpamCalls and <a href="/report">report</a> scam or robocall activity. Report serious scams at [[ftcReport]] and illegal robocalls with the [[fccComplaints]].'
				)
			},
			{
				heading: "What you should know as a business",
				html: paragraphs(
					'If customers say your outbound calls show Scam Likely, that is a reputation and caller-ID authentication problem, not a NoSpamCalls label. Talk to the carrier that originates your calls about STIR/SHAKEN signing, registration, and any traceback or dispute process they offer. Each carrier’s analytics partner has its own correction form: T-Mobile uses First Orion (callreporting.t-mobile.com), AT&amp;T uses Hiya (att.com/reviewmycalllabel), and Verizon uses TNS (voicespamfeedback.com). USTelecom keeps the current list of these contacts. You can also <a href="/business">join the business waitlist</a> if you want to hear about a number-reputation service when it is ready.'
				)
			}
		],
		related: [
			{ href: "/block-spam-calls", label: "How to block spam calls" },
			{ href: "/protect", label: "Free spam call blocker checkup" },
			{ href: "/business", label: "Business waitlist for Scam Likely flags" },
			{ href: "/report-spam-calls", label: "How to report spam calls" },
			{ href: "/area-code", label: "U.S. area-code directory" }
		],
		sources: [
			{ href: FCC_BLOCKING, label: "FCC: Call blocking tools and resources" },
			{ href: USTELECOM_LABELS, label: "USTelecom: Call labeling and blocking points of contact" },
			{ href: FCC_STOP, label: "FCC: Stop unwanted robocalls and texts" },
			{ href: FTC_REPORT, label: "FTC ReportFraud.ftc.gov" }
		]
	},
	{
		slug: "report-spam-calls",
		path: "/report-spam-calls",
		section: "learn",
		title: "How to report spam calls to the FTC, FCC, and your carrier",
		description:
			"Report phone scams to the FTC at ReportFraud.ftc.gov, illegal robocalls to the FCC, and scam texts to 7726. Here is the official path, plus how to log a number on NoSpamCalls.",
		headline: "How to report spam calls",
		answer:
			"Report a phone or text scam to the FTC at ReportFraud.ftc.gov. Report illegal robocalls and spoofed calls to the FCC at fcc.gov/complaints. Forward scam texts to 7726 (SPAM). Then you can also log the number on NoSpamCalls so other people can look it up.",
		schema: "HowTo",
		howToName: "How to report a spam or scam call in the United States",
		howToSteps: [
			{
				name: "Report the scam to the FTC",
				text: "Go to ReportFraud.ftc.gov and describe the call, text, or loss. This is the main U.S. consumer fraud report."
			},
			{
				name: "Report illegal robocalls to the FCC",
				text: "File a complaint at fcc.gov/complaints. Include the date, time, the number that appeared, and whether it was a cell phone or landline."
			},
			{
				name: "Forward scam texts to 7726",
				text: "Copy or forward the text to 7726 (SPAM) so your mobile carrier can review it."
			},
			{
				name: "Use targeted official channels when a government or company was impersonated",
				text: "For IRS impersonation, also use the IRS and TIGTA process. For Social Security, use SSA.gov/scam. For Medicare, call 1-800-MEDICARE. For debt-collection issues, you can also complain to the CFPB."
			},
			{
				name: "Log the number on NoSpamCalls",
				text: "File a public report so other people can look the number up. This does not replace official government reports."
			}
		],
		crumbs: [{ href: "/report-spam-calls", label: "How to report spam calls" }],
		faqs: [
			{
				q: "What is the difference between an FTC report and an FCC complaint?",
				a: "The FTC is the main place to report fraud and scams, including phone scams. The FCC handles complaints about illegal robocalls, spoofing, and certain unwanted-call rules. If you are unsure, you can file with both. USA.gov also summarizes these options."
			},
			{
				q: "Does reporting get the number shut off?",
				a: "Not automatically, and spoofed numbers may not belong to the original caller at all. Official reports still help agencies and carriers see patterns."
			},
			{
				q: "Should I also register for Do Not Call?",
				a: "Yes, at DoNotCall.gov, if you have not already. That registry is for reducing many telemarketing sales calls. It will not stop most scammers, and it is not the same as filing a fraud report."
			}
		],
		sections: [
			{
				heading: "Start with the official U.S. reports",
				html: paragraphs(
					"For a scam — someone tried to trick you, steal information, or take money — use [[ftcReport]]. That is the FTC’s official reporting site.",
					'For illegal robocalls, spoofed caller ID, or unwanted-call rule issues, use the [[fccComplaints]] or call the FCC at <a href="tel:+18882255322">1-888-225-5322</a> (1-888-CALL-FCC). [[usaGov]] summarizes both paths.',
					"Forward scam texts to 7726 (that spells SPAM on a phone keypad) so your carrier can see the message."
				)
			},
			{
				heading: "Add a specialized report when a specific agency was impersonated",
				html: block(
					list([
						'IRS or Treasury impersonation: [[irsPhish]] and TIGTA at <a href="tel:+18003664484">800-366-4484</a>. See also our <a href="/scams/irs-tax">IRS scam guide</a>.',
						'Social Security: [[ssa]] or the SSA OIG at <a href="tel:+18002690271">1-800-269-0271</a>.',
						'Medicare: [[medicare]] or <a href="tel:+18006334227">1-800-MEDICARE</a>.',
						'Debt collection: [[cfpbComplaint]] and our <a href="/scams/debt-collector">debt-collector guide</a>.'
					])
				)
			},
			{
				heading: "Register on the Do Not Call list and log the number here",
				html: paragraphs(
					'Register the phone that gets the calls at [[dnc]], or call <a href="tel:+18883821222">1-888-382-1222</a> from that phone. Then <a href="/report">file a NoSpamCalls report</a> if you want the number in this public lookup. Community reports do not replace FTC or FCC filings.'
				)
			}
		],
		related: [
			{ href: "/stop-spam-calls", label: "How to stop spam calls" },
			{ href: "/scams", label: "Scam call guides" },
			{ href: "/tcpa-rights", label: "Your rights under the TCPA" },
			{ href: "/report", label: "Report a number on NoSpamCalls" }
		],
		sources: [
			{ href: FTC_REPORT, label: "FTC ReportFraud.ftc.gov" },
			{ href: FCC_COMPLAINTS, label: "FCC consumer complaints" },
			{ href: DNC, label: "National Do Not Call Registry" },
			{ href: USA_GOV, label: "USA.gov: Complain about phone and text scams" },
			{ href: SSA_SCAM, label: "SSA.gov/scam" },
			{ href: IRS_PHISH, label: "IRS: Report fake IRS messages" },
			{ href: MEDICARE, label: "Medicare.gov fraud reporting" }
		]
	},
	{
		slug: "tcpa-rights",
		path: "/tcpa-rights",
		section: "learn",
		title: "Your rights under the TCPA (not legal advice)",
		description:
			"A plain-English overview of the Telephone Consumer Protection Act, official FCC resources, and the statute’s private right of action. This is not legal advice.",
		headline: "Your rights under the TCPA",
		answer:
			"The Telephone Consumer Protection Act (TCPA) is a U.S. federal law, 47 U.S.C. § 227, that restricts certain autodialed and prerecorded calls and texts and works alongside Do Not Call rules. The statute includes a private right of action and mentions damages of $500 per violation, which can be tripled for willful or knowing violations. This page is general information, not legal advice, and it is not an offer to represent you or to evaluate a claim.",
		schema: "Article",
		crumbs: [{ href: "/tcpa-rights", label: "TCPA rights" }],
		faqs: [
			{
				q: "Is this legal advice?",
				a: "No. NoSpamCalls is not a law firm. This page summarizes official public sources so you can find them. Whether a call was legal, and what you can recover, depends on facts and current law. Talk with a licensed attorney about your situation."
			},
			{
				q: "What damages does the TCPA mention?",
				a: "The statute provides for $500 in damages for each violation and allows a court to increase that amount up to three times — $1,500 — for a willful or knowing violation. Those figures come from the statute; they are not a promise of what any person would receive."
			},
			{
				q: "Does the National Do Not Call Registry come from the TCPA?",
				a: "Do Not Call rules involve both the FTC and the FCC. The TCPA is an FCC-enforced communications statute. Registering at DoNotCall.gov is still one of the official consumer steps, but it does not by itself stop scammers or political calls."
			},
			{
				q: "Can NoSpamCalls file a TCPA case for me?",
				a: "No. We do not file lawsuits, scrub calling lists, or tell you that a particular call is a winning case. If you want legal help, consult a licensed attorney."
			}
		],
		sections: [
			{
				heading: "What the TCPA is",
				html: paragraphs(
					"The Telephone Consumer Protection Act is codified at [[tcpa]]. The FCC enforces TCPA rules and explains consumer options in [[fccStop]] and on its [[fccUnwanted]].",
					"In plain language, the law limits certain uses of automatic dialing systems and prerecorded or artificial voice messages, restricts certain texts, and works together with caller-ID and Do Not Call rules. Consent, the type of phone (cell versus landline), and specific exemptions can all matter. Those details are fact-specific and can change as the FCC updates rules or as courts interpret the statute."
				)
			},
			{
				heading: "The private right of action, in the statute’s own terms",
				html: paragraphs(
					"Section 227 of Title 47 allows a person to bring an action in an appropriate court for a violation and to recover the greater of actual monetary loss or $500 for each violation. If the court finds that the defendant willfully or knowingly violated the section, it may increase the award to not more than three times that amount.",
					"That is a description of the statute, not a prediction of your case. Deadlines, consent, exemptions, who made the call, and how it was dialed can all affect the outcome. Only a licensed attorney can advise you."
				)
			},
			{
				heading: "Do Not Call: the 31-day and two-call rules",
				html: list([
					'Register free at [[dnc]]. Telemarketers must use a version of the registry no more than 31 days old, so allow 31 days for sales calls to stop. Registrations are honored indefinitely (<a href="https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200" rel="noopener">47 CFR 64.1200(c)(2)</a>).',
					"The statute lets you sue if you received more than one telephone call within any 12-month period by or on behalf of the same entity in violation of the Do-Not-Call rules — actual damages or up to $500 per violation, up to three times that if willful or knowing. A company can defend itself by showing reasonable procedures (47 U.S.C. § 227(c)(5)).",
					'The rules cover cell phones and, since the FCC’s <a href="https://docs.fcc.gov/public/attachments/FCC-23-107A1.pdf" rel="noopener">December 2023 order</a>, marketing texts. Calls from a company you bought from in the last 18 months (or asked about in the last 3), calls you gave written permission for, and tax-exempt nonprofits are not “telephone solicitations.”',
					"Every telemarketer must keep its own do-not-call list, honor your request within a reasonable time not to exceed 10 business days, and keep honoring it for 5 years. On the call, it must give the caller’s name, the company’s name, and a phone number or address (47 CFR 64.1200(d))."
				])
			},
			{
				heading: "Saying stop: the 2026 revocation rules",
				html: paragraphs(
					'You can revoke consent to robocalls and robotexts at any time. Under the FCC’s order adopted September 30, 2026 (<a href="https://docs.fcc.gov/public/attachments/FCC-26-67A1.pdf" rel="noopener">FCC 26-67</a>, effective November 25, 2026), a caller may require you to use one disclosed method — a key-press or voice opt-out on the call, replying to a text with a standard word such as “stop,” “quit,” “end,” “revoke,” “opt out,” “cancel” or “unsubscribe,” or a website or phone number it provides. A caller that doesn’t designate a method must honor any reasonable request, within 10 business days. Revoking in response to telemarketing revokes consent to all of that caller’s telemarketing.'
				)
			},
			{
				heading: "December 2026 FCC proposed call-blocking rules",
				html: paragraphs(
					'On December 17, 2026, the FCC voted to propose stronger robocall-blocking rules (<a href="https://www.fcc.gov/document/fcc-proposes-stronger-robocall-blocking-rules-protect-consumers" rel="noopener">FCC news release, Dec. 17, 2026</a>). If adopted, the rules would require providers across the call path—not just your own carrier—to block calls highly likely to be illegal based on reasonable analytics, and require terminating providers to factor in an upstream provider’s history of facilitating illegal calls. Because these are proposed rules seeking public comment, they do not change your phone’s settings today; keep your carrier’s free spam block and phone screening turned on.'
				)
			},
			{
				heading: "Deadlines, courts and state laws",
				html: list([
					'Federal courts apply the four-year limit in <a href="https://www.law.cornell.edu/uscode/text/28/1658" rel="noopener">28 U.S.C. § 1658(a)</a> to TCPA claims (<a href="https://www.govinfo.gov/app/details/USCOURTS-ca2-10-03854" rel="noopener">Giovanniello v. ALM Media, 2d Cir. 2013</a>).',
					'State and federal courts both hear TCPA cases (<a href="https://www.law.cornell.edu/supremecourt/text/10-1195" rel="noopener">Mims v. Arrow Financial Services, 2012</a>). Small claims rules and limits vary by state; check your local court.',
					"The federal TCPA has no provision that shifts attorney’s fees to the company. Some state laws do: Florida’s Telephone Solicitation Act (Fla. Stat. § 501.059) awards fees to the prevailing party and, for texts, requires you to reply STOP first and wait 15 days; Maryland’s Stop the Spam Calls Act (Com. Law § 14-4503) is enforced under § 13-408, which allows reasonable fees; Oklahoma’s Telephone Solicitation Act (15 O.S. § 775C.6) provides $500 or actual damages, tripled if willful.",
					'Since <a href="https://www.supremecourt.gov/opinions/20pdf/19-511_p86b.pdf" rel="noopener">Facebook v. Duguid (2021)</a>, an “autodialer” must use a random or sequential number generator, so autodialer claims are often disputed; prerecorded-voice and Do-Not-Call claims don’t depend on that definition.'
				])
			},
			{
				heading: "Don’t invite calls",
				html: paragraphs(
					'Courts have rejected claims from people who set out to attract calls in order to sue. In <a href="https://www.courtlistener.com/opinion/7321259/" rel="noopener">Stoops v. Wells Fargo Bank (W.D. Pa. 2016)</a>, a plaintiff who bought at least 35 cell phones to receive calls and file TCPA suits was found to lack standing. Tell the company to stop, write down what happens next, and keep blocking. Don’t give your number to a company to provoke calls.'
				)
			},
			{
				heading: "Finding a lawyer",
				html: paragraphs(
					'Your state bar’s lawyer referral service can connect you with a licensed attorney, and the <a href="https://www.consumeradvocates.org/find-an-attorney" rel="noopener">National Association of Consumer Advocates</a> lists consumer-protection lawyers by state. Many TCPA lawyers work on contingency; ask how they charge and get the fee agreement in writing. NoSpamCalls does not recommend specific lawyers and receives no referral fees.',
					'The <a href="/iphone-app">NoSpamCalls iPhone app</a> includes a free Rights &amp; Case Kit: this guide with sources, stop scripts, a do-not-call letter, an evidence log with PDF/CSV export, and a case checklist that counts facts without predicting an outcome.'
				)
			},
			{
				heading: "Practical steps that do not require a lawsuit",
				html: paragraphs(
					'Register at [[dnc]]. Use <a href="/block-spam-calls">blocking tools</a>. <a href="/report-spam-calls">Report scams and robocalls</a> to the FTC and FCC. Those steps are available whether or not you ever speak with a lawyer.'
				)
			},
			{
				heading: "Important disclaimer",
				html: paragraphs(
					"NoSpamCalls provides general consumer information. We are not a law firm, and nothing on this site creates an attorney-client relationship. We do not guarantee that any call was legal or illegal, or that anyone will recover money. Read the official FCC materials and the statute, and consult a licensed attorney for advice about your situation."
				)
			}
		],
		related: [
			{ href: "/get-paid", label: "Open TCPA settlements and evidence log" },
			{ href: "/report-spam-calls", label: "How to report spam calls" },
			{ href: "/stop-spam-calls", label: "How to stop spam calls" },
			{ href: "/scams/political-robocalls", label: "Political robocalls" },
			{ href: "/scams/debt-collector", label: "Debt collector scams" }
		],
		sources: [
			{ href: TCPA_STATUTE, label: "47 U.S.C. § 227 (Telephone Consumer Protection Act)" },
			{ href: FCC_STOP, label: "FCC: Stop unwanted robocalls and texts" },
			{ href: FCC_UNWANTED, label: "FCC: Unlawful communications / unwanted communications" },
			{ href: DNC, label: "National Do Not Call Registry" },
			{ href: FCC_COMPLAINTS, label: "FCC consumer complaints" },
			{ href: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-L/section-64.1200", label: "47 CFR § 64.1200 (FCC telemarketing and robocall rules)" },
			{ href: "https://docs.fcc.gov/public/attachments/FCC-26-67A1.pdf", label: "FCC 26-67 (revoking consent, effective Nov. 25, 2026)" },
			{ href: "https://www.fcc.gov/document/fcc-proposes-stronger-robocall-blocking-rules-protect-consumers", label: "FCC (Dec. 17, 2026): Proposed stronger robocall-blocking rules" },
			{ href: "https://www.courtlistener.com/opinion/7321259/", label: "Stoops v. Wells Fargo Bank, N.A. (W.D. Pa. 2016)" },
			{ href: "https://www.consumeradvocates.org/find-an-attorney", label: "NACA — Find an Attorney" }
		]
	}
];
