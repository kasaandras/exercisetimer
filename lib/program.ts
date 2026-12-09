import type { CueName, CuePalette } from './cues'

export type BlockKind = 'work' | 'rest' | 'prep'

export type Block = {
  id: string
  name: string
  seconds: number
  kind: BlockKind
  /** Coaching note: form cue, breathing, or the easier variant. */
  note?: string
  /** Talking points to work through while this block runs. */
  points?: string[]
  /**
   * Starts without a sound: no opening tone, and no pips counting into it.
   * For a block that simply continues the one before, like an intro rolling
   * straight into the setup talk.
   */
  quiet?: boolean
  /** Ends without a sound: no pips counting out of it, and if it is the last
   *  block, no finish tone. For a goodbye that should just fade out. */
  quietEnd?: boolean
  /**
   * Lines to read, one at a time, for the prompter view: `at` is seconds into the
   * block. Shown large, so a presenter can read them from across the room.
   */
  prompt?: PromptLine[]
  /**
   * A breathing block: the first `breathIn` seconds are breathing in, the rest
   * breathing out. A softer, lower cue marks the switch, and the run screen
   * shows the block as a ring split into the two parts.
   */
  breathIn?: number
}

export type PromptLine = { at: number; text: string }

export type Round = {
  name: string
  blocks: Block[]
}

export type Program = {
  id: string
  name: string
  prepSeconds: number
  rounds: Round[]
  repeatRounds: number
  /** Which cue sounds the session uses; the standard workout set by default. */
  sound?: CuePalette
  /** Prompter text size: 'small' for long read-aloud sentences, such as interview answers. */
  promptSize?: 'small'
  /** On the Reels tab, show only the card, not its script line by line. */
  hideScript?: boolean
}

/** One block laid out on the session timeline, with absolute offsets from t0. */
export type Segment = {
  name: string
  kind: BlockKind
  seconds: number
  note?: string
  points?: string[]
  quiet?: boolean
  quietEnd?: boolean
  prompt?: PromptLine[]
  breathIn?: number
  startsAt: number
  endsAt: number
  /** 1-based pass through the circuit; 0 for the prep segment. */
  pass: number
  passCount: number
  roundName: string
  /** 1-based position of this round across the whole session; 0 for prep. */
  roundOrdinal: number
  roundTotal: number
}

export type CueEvent = { at: number; cue: CueName }

export function makeId(): string {
  return Math.random().toString(36).slice(2, 10)
}

/**
 * Flatten a program into the ordered list of segments it actually plays:
 * an optional prep block, then every round's blocks, repeated `repeatRounds`
 * times. Offsets are absolute seconds from the start of the session.
 */
export function expandProgram(program: Program, prepLabel = 'Get ready'): Segment[] {
  const segments: Segment[] = []
  const passCount = Math.max(1, Math.floor(program.repeatRounds))
  const roundTotal = passCount * program.rounds.length
  let at = 0
  let roundOrdinal = 0

  const push = (
    name: string,
    kind: BlockKind,
    seconds: number,
    pass: number,
    roundName: string,
    note?: string,
    points?: string[],
    quiet?: boolean,
    quietEnd?: boolean,
    prompt?: PromptLine[],
    breathIn?: number,
  ) => {
    if (seconds <= 0) return
    segments.push({
      name,
      kind,
      seconds,
      note,
      points,
      ...(quiet ? { quiet } : {}),
      ...(quietEnd ? { quietEnd } : {}),
      ...(prompt?.length ? { prompt } : {}),
      ...(breathIn && breathIn > 0 && breathIn < seconds ? { breathIn } : {}),
      startsAt: at,
      endsAt: at + seconds,
      pass,
      passCount,
      roundName,
      roundOrdinal,
      roundTotal,
    })
    at += seconds
  }

  if (program.prepSeconds > 0) {
    push(prepLabel, 'prep', program.prepSeconds, 0, '')
  }

  for (let pass = 1; pass <= passCount; pass++) {
    for (const round of program.rounds) {
      roundOrdinal++
      for (const block of round.blocks) {
        push(block.name, block.kind, block.seconds, pass, round.name, block.note, block.points, block.quiet, block.quietEnd, block.prompt, block.breathIn)
      }
    }
  }

  // A break followed immediately by "session finished" is dead air, so the
  // session always ends on the last piece of work. A quiet-ended break is kept:
  // no finish tone follows it, and its low tone is how the work is stopped.
  while (segments.length > 0) {
    const last = segments[segments.length - 1]
    if (last.kind !== 'rest' || last.quietEnd) break
    segments.pop()
  }

  return segments
}

/**
 * Every cue in the session as an absolute offset from t0.
 *
 * Each segment opens with the tone for its kind, and the three pips sit at
 * T-3/T-2/T-1 before that segment *ends*, counting the listener into whatever
 * comes next. The session closes with the rising `done` tone. A quiet segment
 * has neither its own tone nor the pips counting into it; a quiet-ended one
 * has no pips counting out of it, and no finish tone when it closes the session.
 * A breathing block also marks the switch from breathing in to breathing out.
 */
export function planCues(segments: Segment[]): CueEvent[] {
  const events: CueEvent[] = []

  segments.forEach((segment, i) => {
    if (!segment.quiet) events.push({ at: segment.startsAt, cue: segment.kind })
    if (segment.breathIn) events.push({ at: segment.startsAt + segment.breathIn, cue: 'exhale' })
    if (segments[i + 1]?.quiet || segment.quietEnd) return
    for (let k = 3; k >= 1; k--) {
      const at = segment.endsAt - k
      // Skip pips that would land before the segment it counts down.
      if (at >= segment.startsAt) events.push({ at, cue: 'pip' })
    }
  })

  const last = segments[segments.length - 1]
  if (last && !last.quietEnd) {
    events.push({ at: last.endsAt, cue: 'done' })
  }

  return events.sort((a, b) => a.at - b.at)
}

export function totalSeconds(segments: Segment[]): number {
  return segments.length === 0 ? 0 : segments[segments.length - 1].endsAt
}

/** The segment covering `position` seconds, or null past the end. */
export function segmentAt(segments: Segment[], position: number): Segment | null {
  for (const segment of segments) {
    if (position < segment.endsAt) return segment
  }
  return null
}

export function formatClock(seconds: number): string {
  const whole = Math.max(Math.ceil(seconds), 0)
  const m = Math.floor(whole / 60)
  const s = whole % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

const KINDS: BlockKind[] = ['work', 'rest', 'prep']

/**
 * Coerce untrusted input (a share link or a stale localStorage entry) into a
 * usable Program. Anything unrecognised is dropped rather than trusted.
 */
export function normaliseProgram(input: unknown): Program | null {
  if (typeof input !== 'object' || input === null) return null
  const raw = input as Record<string, unknown>

  const clampSeconds = (value: unknown, fallback: number) => {
    const n = typeof value === 'number' ? value : Number(value)
    if (!Number.isFinite(n)) return fallback
    return Math.min(Math.max(Math.round(n), 0), 3600)
  }

  const rounds: Round[] = Array.isArray(raw.rounds)
    ? raw.rounds
        .map((round): Round | null => {
          if (typeof round !== 'object' || round === null) return null
          const r = round as Record<string, unknown>
          const blocks: Block[] = Array.isArray(r.blocks)
            ? r.blocks
                .map((block): Block | null => {
                  if (typeof block !== 'object' || block === null) return null
                  const b = block as Record<string, unknown>
                  const kind = KINDS.includes(b.kind as BlockKind)
                    ? (b.kind as BlockKind)
                    : 'work'
                  const seconds = clampSeconds(b.seconds, 30)
                  if (seconds <= 0) return null
                  return {
                    id: typeof b.id === 'string' ? b.id : makeId(),
                    name: typeof b.name === 'string' ? b.name.slice(0, 80) : 'Block',
                    seconds,
                    kind,
                    note: typeof b.note === 'string' ? b.note.slice(0, 240) : undefined,
                    points: Array.isArray(b.points)
                      ? b.points
                          .filter((x): x is string => typeof x === 'string')
                          .slice(0, 12)
                          .map((x) => x.slice(0, 160))
                      : undefined,
                    ...(typeof b.breathIn === 'number' && b.breathIn > 0 && b.breathIn < seconds
                      ? { breathIn: Math.round(b.breathIn) }
                      : {}),
                  }
                })
                .filter((b): b is Block => b !== null)
            : []
          if (blocks.length === 0) return null
          return {
            name: typeof r.name === 'string' ? r.name.slice(0, 80) : 'Round',
            blocks,
          }
        })
        .filter((r): r is Round => r !== null)
    : []

  if (rounds.length === 0) return null

  const repeat = Number(raw.repeatRounds)
  return {
    id: typeof raw.id === 'string' ? raw.id : makeId(),
    name: typeof raw.name === 'string' ? raw.name.slice(0, 120) : 'Shared program',
    prepSeconds: clampSeconds(raw.prepSeconds, 10),
    rounds,
    repeatRounds: Number.isFinite(repeat) ? Math.min(Math.max(Math.round(repeat), 1), 99) : 1,
    ...(raw.sound === 'soft' ? { sound: 'soft' as const } : {}),
  }
}
