import { replayDay } from '../src/lib/server/gov';

const [source, day, mode = '--dry-run', offset = '0'] = process.argv.slice(2);
if ((source !== 'fcc' && source !== 'ftc') || !['--apply', '--dry-run'].includes(mode)) {
	throw new Error('Use fcc|ftc YYYY-MM-DD [--dry-run|--apply] [start-page]');
}
if (mode === '--apply' && (!process.env.DATABASE_URL || (source === 'ftc' && !process.env.FTC_API_KEY))) {
	throw new Error('Use a configured database and a dedicated key for FTC backfills');
}
console.log(await replayDay(day, source, mode === '--apply', Number(offset)));
