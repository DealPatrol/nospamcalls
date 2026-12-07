/**
 * Source policy for the iOS format-2 Call Directory feed.
 *
 * FCC/FTC reports are consumer allegations, not independent verification.
 * Until an independently verified exact-number source is integrated, this
 * endpoint never emits automatic block entries, regardless of report volume.
 * The policy marker lets updated iOS clients reject pre-policy cached blocks.
 */
export const CALL_DIRECTORY_FORMAT = 2;
export const CALL_DIRECTORY_BLOCK_POLICY = 'independently-verified-v1';
export const CALL_DIRECTORY_CRITERIA =
	'blocked = independently verified exact-number spam only (no verified source is currently enabled); labeled = numbers appearing in FCC/FTC consumer reports';

export function buildReportedCallDirectory(numbers: Iterable<number | null>) {
	const labeled = [...new Set([...numbers].filter((number) => number !== null))].sort(
		(a, b) => a - b
	);
	return {
		format: CALL_DIRECTORY_FORMAT,
		blockPolicy: CALL_DIRECTORY_BLOCK_POLICY,
		criteria: CALL_DIRECTORY_CRITERIA,
		label: 'Spam Risk',
		counts: { blocked: 0, labeled: labeled.length },
		blocked: [] as number[],
		labeled
	};
}
