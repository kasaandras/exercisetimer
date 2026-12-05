/**
 * Poems for the poem learner (/vers). To add one, append it here: each stanza is a list of
 * lines, exactly as printed.
 */
export type Poem = {
  id: string
  author: string
  title: string
  stanzas: string[][]
}

export const POEMS: Poem[] = [
  {
    // Text: József Attila összes versei, Magyar Elektronikus Könyvtár
    // (mek.oszk.hu/00700/00707), dated there "1929. nov. / 1931. febr."
    id: 'jozsef-attila-favago',
    author: 'József Attila',
    title: 'Favágó',
    stanzas: [
      [
        'Vágom a fát hűvös halomba,',
        'fényesül a görcse sikongva,',
        'zúzmara hull szárnyas hajamra,',
        'csiklándani benyúl nyakamba –',
        'bársonyon futnak perceim.',
      ],
      [
        'Fönn, fönn a fagy baltája villog,',
        'szikrádzik föld, ég, szem, a homlok,',
        'hajnal suhint, forgács-fény röppen –',
        'amott is vág egy s dörmög közben:',
        'tövit töröm s a gallya jut.',
      ],
      [
        '– Ejh, döntsd a tőkét, ne siránkozz,',
        'ne szisszenj minden kis szilánkhoz!',
        'Ha odasujtsz körül a sorshoz,',
        'az úri pusztaság rikoltoz –',
        'a széles fejsze mosolyog.',
      ],
    ],
  },
]

export type PoemLine = { text: string; stanza: number; lineInStanza: number; stanzaLines: number }

/** The lines to practise: the whole poem, or one stanza (0-based) of it. */
export function poemLines(poem: Poem, stanza: number | 'all'): PoemLine[] {
  return poem.stanzas.flatMap((lines, s) =>
    stanza === 'all' || stanza === s
      ? lines.map((text, i) => ({ text, stanza: s, lineInStanza: i, stanzaLines: lines.length }))
      : [],
  )
}

/**
 * The lines as screens of two: lines 1-2, 3-4 and so on within each stanza, so a stanza with
 * an odd number of lines ends on a screen of one, and no screen runs across a stanza break.
 */
export function poemScreens(poem: Poem, stanza: number | 'all'): PoemLine[][] {
  const screens: PoemLine[][] = []
  for (const line of poemLines(poem, stanza)) {
    const last = screens[screens.length - 1]
    if (last && last.length < 2 && last[0].stanza === line.stanza) last.push(line)
    else screens.push([line])
  }
  return screens
}

export type Help = 'full' | 'initials' | 'first' | 'hidden'

/** How much of a line is shown: all of it, each word's first letter, the first word, or nothing. */
export function maskLine(text: string, help: Help): string {
  if (help === 'full') return text
  if (help === 'hidden') return '…'
  if (help === 'initials') {
    return text.replace(/(\p{L})(\p{L}*)/gu, (_, first: string, rest: string) => first + '·'.repeat(rest.length))
  }
  // Up to and including the first real word, so an opening dash does not count as the word.
  const words = text.split(' ')
  const firstWord = words.findIndex((w) => /\p{L}/u.test(w))
  return `${words.slice(0, firstWord + 1).join(' ')} …`
}

export type Pace = 'slow' | 'medium' | 'fast'

/** Seconds a line stays up: a base plus time per character, and a breath at a stanza's end. */
export function lineSeconds(line: PoemLine, pace: Pace): number {
  const [base, perChar] = pace === 'slow' ? [4, 0.12] : pace === 'medium' ? [2.5, 0.09] : [1.5, 0.06]
  const stanzaEnd = line.lineInStanza === line.stanzaLines - 1 ? 1.5 : 0
  return base + perChar * line.text.length + stanzaEnd
}
