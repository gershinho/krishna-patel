// Swear words dropped from song, artist and album names. Whole words only, so
// "Scunthorpe", "Dickens" or "Class" stay intact. "*" covers titles that Spotify
// already lists half-censored, like "F**k" or "Sh*t".
const WORDS = [
  '(?:mother|mutha|cluster)?f[u*][c*]k(?:s|a|as|e[dr]|ers|in|ing|boys?|face)?',
  'fuk(?:s|in|ing)?',
  '(?:bull|horse|dip)?sh[i*]t(?:s|ty|tier|tiest|ting|head|heads|show)?',
  'b[i*][t*]ch(?:es|y|in|ing)?',
  '(?:dumb|jack|bad|fat|punk)?ass(?:es|holes?)?',
  'a[s*]{2}holes?',
  'c[u*]nts?',
  'd[i*]cks?(?:head|heads)?',
  'p[u*]ss(?:y|ies)',
  'cocks?(?:sucker|suckers)?',
  'n[i*]gg(?:a|as|az|er|ers)',
  'f[a*]g(?:s|gots?)?',
  'bastards?',
  'whores?',
  'sluts?',
  'twats?',
  'sex',
  'hells?',
];
const BAD = new RegExp(`(?<![\\p{L}\\p{N}])(?:${WORDS.join('|')})(?:['’](?:s|(?![\\p{L}\\p{N}])))?(?![\\p{L}\\p{N}*])`, 'giu');

/** Removes swear words and closes the gap they leave. Clean text comes back unchanged. */
export function clean(text: string): string {
  const cut = text.replace(BAD, '');
  if (cut === text) return text;
  return cut
    .replace(/\(\s*\)|\[\s*\]/g, '')
    .replace(/([(\[])\s+/g, '$1')
    .replace(/\s+([)\],.!?;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/^[\s,.!?;:&\-–—]+|[\s,;:&\-–—]+$/g, '');
}

/** Like clean(), with a stand-in when nothing but swearing was there. */
export function cleanOr(text: string, fallback: string): string {
  return clean(text) || fallback;
}
