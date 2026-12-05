'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { formatClock } from '@/lib/program'
import { POEMS, lineSeconds, maskLine, poemScreens, type Help } from '@/lib/poems'

const SETTINGS_KEY = 'vers.settings'

type Settings = { poemId: string; speed: number; help: Help; stanza: number | 'all' }

const DEFAULTS: Settings = { poemId: POEMS[0].id, speed: 1, help: 'full', stanza: 'all' }

/** The speed dial: 1 is the pace of the first version; higher is faster. */
const SPEED = { min: 0.5, max: 2, step: 0.1 }
const HELPS: [Help, string][] = [
  ['full', 'Teljes szöveg'],
  ['initials', 'Szavak kezdőbetűi'],
  ['first', 'Csak az első szó'],
  ['hidden', 'Fejből'],
]

export default function VersPage() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS)
  const [index, setIndex] = useState(0)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [revealed, setRevealed] = useState(false)
  /** True once the practice has been started or stepped, until it is sent back to the start. */
  const [begun, setBegun] = useState(false)
  /** Whole seconds left in the practice, for the clock. */
  const [left, setLeft] = useState(0)
  /** Bumped on every step, so the line timer restarts even when the line stays the same. */
  const [stepCount, setStepCount] = useState(0)
  /** Seconds already spent on the current line; kept across a pause. */
  const held = useRef(0)
  const bar = useRef<HTMLElement | null>(null)

  // Saved choices are applied after the first paint, so the page matches its prerendered markup.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? 'null') as Partial<Settings> | null
      if (!saved) return
      const poem = POEMS.find((p) => p.id === saved.poemId) ?? POEMS[0]
      // Same pattern as the language setting in Providers: storage is only readable after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSettings({
        poemId: poem.id,
        speed: typeof saved.speed === 'number' && saved.speed >= SPEED.min && saved.speed <= SPEED.max ? saved.speed : DEFAULTS.speed,
        help: HELPS.some(([h]) => h === saved.help) ? saved.help! : DEFAULTS.help,
        stanza: typeof saved.stanza === 'number' && saved.stanza >= 0 && saved.stanza < poem.stanzas.length ? saved.stanza : 'all',
      })
    } catch {
      // Unreadable settings: the defaults stand.
    }
  }, [])

  const poem = POEMS.find((p) => p.id === settings.poemId) ?? POEMS[0]
  // Two lines to a screen (his ask 2026-12-05); `lines` holds the screens, `index` the current one.
  const lines = useMemo(() => poemScreens(poem, settings.stanza), [poem, settings.stanza])
  const seconds = useMemo(
    () => lines.map((screen) => screen.reduce((sum, line) => sum + lineSeconds(line) / settings.speed, 0)),
    [lines, settings.speed],
  )
  const screen = lines[Math.min(index, lines.length - 1)]
  const lineTotal = lines.reduce((sum, s) => sum + s.length, 0)
  const lineFrom = lines.slice(0, index).reduce((sum, s) => sum + s.length, 0) + 1
  const duration = seconds[Math.min(index, lines.length - 1)]

  const toStart = useCallback(() => {
    held.current = 0
    setIndex(0)
    setRunning(false)
    setFinished(false)
    setRevealed(false)
    setBegun(false)
    setStepCount((n) => n + 1)
  }, [])

  const change = (patch: Partial<Settings>) => {
    const next = { ...settings, ...patch }
    // Turning the dial mid-screen keeps the same share of the screen's time gone.
    if (patch.speed !== undefined) held.current *= settings.speed / patch.speed
    setSettings(next)
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(next))
    } catch {
      // The choice just will not be remembered.
    }
    // A different poem or part is a different set of lines; pace and help keep the place.
    if (patch.poemId !== undefined || patch.stanza !== undefined) toStart()
    if (patch.help !== undefined) setRevealed(false)
  }

  /** One screen back or forward. Works while running and while paused. */
  const step = useCallback(
    (delta: number) => {
      held.current = 0
      setRevealed(false)
      setBegun(true)
      setStepCount((n) => n + 1)
      if (finished) {
        // From the end, back returns to the last line.
        setFinished(false)
        if (delta < 0) setIndex(lines.length - 1)
        return
      }
      const target = index + delta
      if (target >= lines.length) {
        setRunning(false)
        setFinished(true)
      } else {
        setIndex(Math.max(target, 0))
      }
    },
    [finished, index, lines.length],
  )

  const toggle = useCallback(() => {
    if (finished) {
      toStart()
      setBegun(true)
      setRunning(true)
    } else {
      setBegun(true)
      setRunning((r) => !r)
    }
  }, [finished, toStart])

  // The line timer: counts the current line down, then moves to the next one.
  useEffect(() => {
    const rest = seconds.slice(index + 1).reduce((a, b) => a + b, 0)
    const show = (elapsed: number) => {
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(elapsed / duration, 1)})`
      setLeft(finished ? 0 : Math.ceil(rest + Math.max(duration - elapsed, 0)))
    }
    show(finished ? duration : held.current)
    if (!running || finished) return

    const started = performance.now() - held.current * 1000
    let frame = 0
    const tick = () => {
      const elapsed = (performance.now() - started) / 1000
      if (elapsed >= duration) {
        held.current = 0
        setRevealed(false)
        if (index + 1 >= lines.length) {
          setRunning(false)
          setFinished(true)
        } else {
          setIndex(index + 1)
        }
        return
      }
      held.current = elapsed
      show(elapsed)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, finished, index, stepCount, duration, seconds, lines.length])

  // Keep the screen on while the lines are moving.
  useEffect(() => {
    if (!running || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    let gone = false
    const request = () =>
      navigator.wakeLock
        .request('screen')
        .then((l) => {
          if (gone) void l.release().catch(() => {})
          else lock = l
        })
        .catch(() => {})
    const onVisible = () => {
      if (document.visibilityState === 'visible') void request()
    }
    void request()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      gone = true
      document.removeEventListener('visibilitychange', onVisible)
      void lock?.release().catch(() => {})
    }
  }, [running])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'BUTTON') return
      if (e.code === 'Space') {
        e.preventDefault()
        toggle()
      }
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [toggle, step])

  const help = revealed ? 'full' : settings.help
  const nextLine = lines[index + 1]
  const startLabel = running ? 'Szünet' : finished ? 'Újra' : begun ? 'Folytatás' : 'Indítás'

  return (
    <main
      className="wrap run prompter vers"
      lang="hu"
      style={{ ['--accent' as string]: `var(--${finished ? 'done' : running ? 'work' : 'ready'})` }}
      aria-label={`${poem.author}: ${poem.title}`}
    >
      <div className="prompterHead">
        <span className="prompterName">
          {poem.author}: {poem.title}
        </span>
        <span className="versCount" role="timer" aria-live="off">
          {finished ? lineTotal : screen.length > 1 ? `${lineFrom}–${lineFrom + screen.length - 1}` : lineFrom}/{lineTotal}
        </span>
      </div>
      <div className="versBar" aria-hidden="true">
        <i ref={bar} />
      </div>

      {/* The speed dial stays up while the lines run, so the pace can be turned as she goes. */}
      <div className="versSpeed">
        <label htmlFor="speed">Tempó</label>
        <input
          id="speed"
          type="range"
          min={SPEED.min}
          max={SPEED.max}
          step={SPEED.step}
          value={settings.speed}
          onChange={(e) => change({ speed: Number(e.target.value) })}
          aria-valuetext={`${settings.speed.toFixed(1).replace('.', ',')}-szeres`}
        />
        <output htmlFor="speed">{settings.speed.toFixed(1).replace('.', ',')}×</output>
      </div>

      {!running && (
        <div className="fields versSettings">
          {POEMS.length > 1 && (
            <div>
              <label htmlFor="poem">Vers</label>
              <select id="poem" value={poem.id} onChange={(e) => change({ poemId: e.target.value, stanza: 'all' })}>
                {POEMS.map((p) => (
                  <option key={p.id} value={p.id}>{p.author}: {p.title}</option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="stanza">Rész</label>
            <select
              id="stanza"
              value={String(settings.stanza)}
              onChange={(e) => change({ stanza: e.target.value === 'all' ? 'all' : Number(e.target.value) })}
            >
              <option value="all">Egész vers</option>
              {poem.stanzas.map((_, s) => (
                <option key={s} value={s}>{s + 1}. versszak</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="help">Segítség</label>
            <select id="help" value={settings.help} onChange={(e) => change({ help: e.target.value as Help })}>
              {HELPS.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <p className="prompterLine versLine" aria-live="polite">
        {finished ? (
          'Vége a versnek.'
        ) : (
          <span className="versPair">
            {screen.map((line) => (
              <span key={line.text}>{maskLine(line.text, help)}</span>
            ))}
          </span>
        )}
      </p>
      <p className="prompterNext">
        {!finished && nextLine && settings.help !== 'hidden' ? `→ ${nextLine.map((line) => maskLine(line.text, settings.help)).join(' / ')}` : ''}
      </p>

      <div className="versControls">
        <button className="ghost" onClick={() => step(-1)} disabled={!finished && index === 0} aria-label="Előző sorok">
          ◀ Vissza
        </button>
        <button onClick={toggle}>{startLabel}</button>
        <button className="ghost" onClick={() => step(1)} disabled={finished} aria-label="Következő sorok">
          Előre ▶
        </button>
      </div>
      <div className="row prompterControls versFoot">
        <button className="ghost tiny" onClick={toStart} disabled={!begun && !finished}>Elölről</button>
        {settings.help !== 'full' && !finished && (
          <button className="ghost tiny" onClick={() => setRevealed((r) => !r)}>
            {revealed ? 'Elrejtem' : 'Megnézem a sorokat'}
          </button>
        )}
        <span className="prompterMeta">
          {settings.stanza === 'all' && !finished ? `${screen[0].stanza + 1}. versszak · ` : ''}
          Hátravan: {formatClock(left)}
        </span>
      </div>
    </main>
  )
}
