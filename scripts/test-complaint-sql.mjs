// Run only in a disposable local PostgreSQL database. Uses temporary tables and rolls back.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const db = readFileSync('src/lib/server/db.ts','utf8');
const gov = readFileSync('src/lib/server/gov.ts','utf8');
const schema = ['gov_spam_numbers','gov_complaint_ids'].map((name) => {
	const start = db.indexOf('CREATE TABLE IF NOT EXISTS ' + name);
	assert.ok(start >= 0);
	return db.slice(start, db.indexOf('`', start)).replace('TABLE IF NOT EXISTS','TEMP TABLE')+';';
}).join('\n');
const start = gov.indexOf('WITH incoming AS');
assert.ok(start >= 0);
const query = gov.slice(start,gov.indexOf('`;',start)).replace('${JSON.stringify(chunk)}','$1');
const a = { source:'fcc', id:'one', e164:'+12025550123', city:'New', at:'2026-12-25T00:00:00Z' };
const b = { ...a, source:'ftc', city:'Old', at:'2026-12-20T00:00:00Z' };
const run = (rows) => "EXECUTE replay('"+JSON.stringify(rows)+"');";
const sql = `BEGIN;
SET LOCAL search_path = pg_temp;
${schema}
PREPARE replay(jsonb) AS ${query};
${run([a,a])}
${run([a,b,b])}
${run([a,b])}
SELECT count(*) FROM gov_complaint_ids;
SELECT fcc_count,ftc_count,total_gov_count,sample_city FROM gov_spam_numbers;
ROLLBACK;`;
const output = execFileSync('psql', ['-X','-qAt','-v','ON_ERROR_STOP=1'], {input:sql,encoding:'utf8'});
assert.deepEqual(output.trim().split('\n'), [a.e164+'|1',a.e164+'|1','2','1|1|2|New']);
console.log('PostgreSQL replay, deduplication, counts and historical ordering passed');
