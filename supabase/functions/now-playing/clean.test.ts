// Run: node --test supabase/functions/now-playing/clean.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { clean, cleanOr } from './clean.ts';

const cases: [string, string][] = [
  ['Fuck off Fuck yo', 'off yo'],
  ['Song (Fuck You)', 'Song (You)'],
  ['Song (Shit)', 'Song'],
  ['What the Fuck?', 'What the?'],
  ['Fuck, Marry, Kill', 'Marry, Kill'],
  ['F**k It Up', 'It Up'],
  ['Sh*t Happens', 'Happens'],
  ['Bitch, Don’t Kill My Vibe', 'Don’t Kill My Vibe'],
  ['Motherfucker', ''],
  ["Fuckin' Perfect", 'Perfect'],
  ['Ass Like That', 'Like That'],
  ['Ex Sex', 'Ex'],
  ['Highway to Hell', 'Highway to'],
  // Untouched
  ['Class of Dickens in Scunthorpe', 'Class of Dickens in Scunthorpe'],
  ['Peacock Assassin', 'Peacock Assassin'],
  ['...Baby One More Time', '...Baby One More Time'],
  ['Hello', 'Hello'],
  ['She’ll Be Shell Shocked', 'She’ll Be Shell Shocked'],
  ['He’ll Stay', 'He’ll Stay'],
];
for (const [input, want] of cases) test(input, () => assert.equal(clean(input), want));
test('all swearing falls back', () => assert.equal(cleanOr('Fuck', 'Untitled'), 'Untitled'));
