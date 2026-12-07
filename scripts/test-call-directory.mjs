import { deepEqual, equal, match } from 'node:assert/strict';
import { test } from 'node:test';
import { buildReportedCallDirectory } from '../src/lib/call-directory-policy.ts';
import { toNanpInt } from '../src/lib/nanp.ts';

test('complaint-only numbers never enter the automatic block list', () => {
	const reportedNumber = toNanpInt('+12025550101');
	const feed = buildReportedCallDirectory(Array(250).fill(reportedNumber));
	equal(feed.format, 2);
	equal(feed.blockPolicy, 'independently-verified-v1');
	match(feed.criteria, /no verified source is currently enabled/);
	deepEqual(feed.labeled, [12025550101]);
	deepEqual(feed.blocked, []);
	deepEqual(feed.counts, { blocked: 0, labeled: 1 });
});

test('normalizes and sorts unique exact numbers and drops invalid inputs', () => {
	const feed = buildReportedCallDirectory(
		['(202) 555-0189', '+12025550101', '+12025550189', '911', '+44 20 7946 0958'].map(
			toNanpInt
		)
	);
	deepEqual(feed.labeled, [12025550101, 12025550189]);
	deepEqual(feed.blocked, []);
});

test('empty complaint datasets are valid and fail open', () => {
	const feed = buildReportedCallDirectory([]);
	deepEqual(feed.counts, { blocked: 0, labeled: 0 });
	deepEqual(feed.blocked, []);
	deepEqual(feed.labeled, []);
});
