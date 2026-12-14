import * as S from "./sources";

const LINKS: Record<string, [string, string]> = {
	ftcReport: [S.FTC_REPORT, "ReportFraud.ftc.gov"],
	dnc: [S.DNC, "DoNotCall.gov"],
	fccStop: [S.FCC_STOP, "the FCC guide to stopping unwanted robocalls and texts"],
	fccComplaints: [S.FCC_COMPLAINTS, "FCC complaint form"],
	fccOneRing: [S.FCC_ONE_RING, "the FCC One-Ring Phone Scam guide"],
	fccPolitical: [S.FCC_POLITICAL, "the FCC political campaign robocall rules"],
	fccBlocking: [S.FCC_BLOCKING, "FCC call-blocking resources"],
	fccUnwanted: [S.FCC_UNWANTED, "FCC unwanted-communications enforcement page"],
	usaGov: [S.USA_GOV, "USA.gov telemarketer and scam-call complaints"],
	ssa: [S.SSA_SCAM, "SSA.gov/scam"],
	ftcSsa: [S.FTC_SSA, "FTC alert: your Social Security number is not suspended"],
	ftcApple: [S.FTC_APPLE, "FTC alert on fake Apple and Amazon support calls"],
	irs: [S.IRS_SCAMS, "IRS tax scams and consumer alerts"],
	irsPhish: [S.IRS_PHISH, "IRS instructions for reporting fake IRS messages"],
	medicare: [S.MEDICARE, "Medicare.gov fraud reporting"],
	cfpbDebt: [S.CFPB_DEBT, "CFPB guidance on spotting fake collectors"],
	cfpbComplaint: [S.CFPB_COMPLAINT, "CFPB complaint form"],
	apple: [S.APPLE_UNKNOWN, "Apple Support: Manage unknown callers on iPhone"],
	googleScreen: [S.GOOGLE_SCREEN, "Google Phone Help: Call Screen"],
	googleSpam: [S.GOOGLE_SPAM, "Google Phone Help: spam and Call Screen"],
	att: [S.ATT, "AT&T support for the ActiveArmor app"],
	verizon: [S.VERIZON, "Verizon Call Filter"],
	tmo: [S.TMO, "T-Mobile’s “Help with scams & spam” support page"],
	tmoCodes: [S.TMO_SHORT_CODES, "T-Mobile’s self-service short codes page"],
	tmoShield: [S.TMO_SCAM_SHIELD, "T-Mobile’s Scam Shield page"],
	medicareCard: [S.MEDICARE_CARD, "Medicare.gov: Your Medicare card"],
	medicarePdf: [S.MEDICARE_FRAUD_PDF, "Medicare’s “Protecting Yourself From Fraud” booklet"],
	oigGenetic: [S.OIG_GENETIC, "the HHS-OIG genetic testing scam alert"],
	oigBrace: [S.OIG_BRACE, "the HHS-OIG brace scam alert"],
	oigTips: [S.OIG_TIPS, "the HHS-OIG hotline (1-800-HHS-TIPS)"],
	fccHealth: [S.FCC_HEALTH_OE_2026, "the FCC’s health care and open enrollment scam alert"],
	ftcTexts: [S.FTC_TEXTS, "FTC Consumer Protection Data Spotlight: Top Text Scams of 2024"],
	tcpa: [S.TCPA_STATUTE, "47 U.S.C. § 227"],
	fccDelivery: [S.FCC_DELIVERY, "the FCC guide to package delivery scams"],
	uspis: [S.USPIS_SMISHING, "the U.S. Postal Inspection Service smishing alert"],
	uspsHoliday: [S.USPS_HOLIDAY_2026, "USPS holiday scam tips (Nov. 24, 2026)"],
	ftcDeactivate: [S.FTC_DEACTIVATE_2026, "the FTC alert “The FTC is not calling to deactivate your phone number” (Oct. 2026)"],
	fccSpoofing: [S.FCC_SPOOFING, "the FCC guide to caller ID spoofing"],
	ftcLoanCalls: [S.FTC_LOAN_CALLS, "the FTC alert “Ignore unexpected calls about loans you didn’t apply for”"],
	ftcLoanTexts: [S.NH_FTC_LOAN_TEXTS, "the FTC’s fake loan text alert (republished by the New Hampshire Banking Department)"],
	tsrAdvanceFee: [S.TSR_ADVANCE_FEE, "the Telemarketing Sales Rule, 16 CFR 310.4(a)(4)"],
	identityTheft: [S.IDENTITY_THEFT, "IdentityTheft.gov"]
};

/** Replace [[key]] placeholders with official links. Content is authored here, not user input. */
export function linkify(text: string): string {
	return text.replace(/\[\[([a-zA-Z]+)\]\]/g, (_, key: string) => {
		const pair = LINKS[key];
		if (!pair) return _;
		const [href, label] = pair;
		return `<a href="${href}" rel="noopener noreferrer">${label}</a>`;
	});
}

export function paragraphs(...parts: string[]): string {
	return parts.map((part) => `<p>${linkify(part)}</p>`).join("");
}

export function list(items: string[], ordered = false): string {
	const tag = ordered ? "ol" : "ul";
	return `<${tag}>${items.map((item) => `<li>${linkify(item)}</li>`).join("")}</${tag}>`;
}

export function block(...chunks: string[]): string {
	return chunks.join("");
}
