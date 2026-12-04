import type { Lang } from './i18n'
import type { Program } from './program'

/**
 * Short marketing reels, read from the prompter: [seconds into the reel, line].
 *
 * Reel 1 is András's own wording, transcribed from his practice take (IMG_1618, 2026-10-29),
 * each line placed where he said it, breaks included, so it runs 55 s rather than 40. The
 * comic effects are added afterwards on the finished video, from the real recording's times.
 */
export const REEL1_FEHERKOPENY: [number, string][] = [
  [0, 'Előfordult már veled az, hogy orvosi rendelésen jóval magasabb értéket mértek, mint amire számítottál?'],
  [7.5, 'Ezt az effektust fehérköpeny-hatásnak hívjuk.'],
  [11.4, 'Ilyenkor nem csak a pulzus,'],
  [13.5, 'hanem a vérnyomás is megnőhet az orvosi helyzet által okozott stressz miatt.'],
  // Effect: pop on "Lazíts!".
  [21.2, 'Az sem segít, hogyha rád szólnak, hogy „Lazíts!”,'],
  [24.5, 'hiszen ebben az esetben legtöbbször nem tudod ellazítani magadat.'],
  [28.9, 'A hangulatod és egyéb szokásaid hatással lehetnek a vérnyomásodra.'],
  [35.1, 'Én most egy applikációt fejlesztek, a neve BePal,'],
  [38.5, 'hogy otthon nyugodtan naplózhasd a vérnyomásod, a kávét, az alvást, a mozgást'],
  [42, 'és minden egyebet, amit szeretnél,'],
  [43.9, 'és megmutasd ezeket az orvosodnak.'],
  [48.6, 'Az iPhone-applikáció novemberben jön.'],
  [50.6, 'Iratkozz fel a várólistára, link a profilomban!'],
]

/**
 * Reel 1 in English, translated from his final Hungarian take (IMG_1667, 2026-10-29), each line
 * placed where he said it in Hungarian (recording time - 9.2 s, the start tone), so the English
 * take keeps the same rhythm. The first line waits until 1.2 s so the start tone has died away.
 */
export const REEL1_WHITE_COAT_EN: [number, string][] = [
  [1.2, "Have you ever had a much higher blood pressure reading at the doctor's than you expected?"],
  [7.1, "That could be what's called the white coat effect."],
  [10.2, 'In that moment, not just your heart rate but your blood pressure can go up too,'],
  [13.5, "from the stress of being at the doctor's."],
  // Effect: pop + sleeping cat on "relax".
  [16.8, "And of course it doesn't help when someone tells you: “Relax, just let go!”"],
  [22.4, "Because it's really hard to relax in a doctor's office."],
  [25.8, "Your mood, your habits, even what you've eaten or drunk can affect your blood pressure."],
  [31.9, "We're building an app called BePal."],
  [35.1, 'It helps you log your blood pressure calmly at home,'],
  [39.3, 'along with coffee, sleep, exercise, and anything else you like.'],
  [43.5, 'Then you can talk it all through with your doctor,'],
  [46.5, 'who can help you work out what changes to your lifestyle you need.'],
  [50.4, 'The iPhone app arrives in November.'],
  [53, 'Join the waitlist: the link is in my profile.'],
  [55.5, 'And your first month of premium is free.'],
]

/**
 * The wall sit challenge in English, translated from his approved Hungarian takes (2026-11-09),
 * each line placed where he said it in Hungarian, so the English take keeps the same rhythm.
 * The first line waits until 1.2 s so the start tone has died away.
 * Intro from IMG_2621 (recording time - 17.04 s), demo from IMG_2628 (recording time - 6.16 s).
 */
export const WALL_SIT_INTRO_EN: [number, string][] = [
  [1.2, "Hi everyone! Today I'd like to invite you to a 90-day wall sit challenge."],
  [8.05, "During this challenge, we'll do this hold for two minutes every day."],
  [14.5, 'I should mention that two minutes is a really long time.'],
  [17.4, "So at the start, it's completely fine to do one minute, or one and a half."],
  [22.8, "It's also fine to do three rounds of thirty seconds,"],
  [26.2, "or, if that's too much, three rounds of twenty seconds."],
  [31.75, 'Another option, if you want to make it easier,'],
  [35.75, 'is to hold a higher position, so your thighs have less work to do.'],
  [41.95, "Let me show you how it's done."],
]

export const WALL_SIT_DEMO_EN: [number, string][] = [
  [1.2, "I'm standing about 25 to 30 centimeters from the wall,"],
  [4.3, 'with my feet shoulder-width apart.'],
  [8.25, 'Then I lean back against the wall,'],
  [11.25, 'and slide down a little.'],
  [13.4, 'This is a fairly high position, which is perfectly fine for beginners.'],
  [17.6, 'But if you want a real challenge, slide down lower.'],
  [22.75, 'That makes it harder,'],
  [25, "and it's going to be really tough to hold for two minutes."],
]

/**
 * One reel as a prompter session: a 5 s get-ready (its pips and start tone fall before the
 * first word, and give the edit a sync mark), then the lines, ending without a finish tone
 * so nothing sounds under the last words.
 */
function reelProgram(id: string, name: string, seconds: number, lines: [number, string][]): Program {
  return {
    id,
    name,
    prepSeconds: 5,
    repeatRounds: 1,
    rounds: [
      {
        name,
        blocks: [
          {
            id: `${id}-take`,
            name,
            seconds,
            kind: 'work',
            quietEnd: true,
            prompt: lines.map(([at, text]) => ({ at, text })),
          },
        ],
      },
    ],
  }
}

const WALL_SIT_COPY: Record<Lang, { name: string; intro: string; introNote: string; hold: string; holdNote: string; end: string; endNote: string }> = {
  hu: {
    name: 'Falülés — 2 perc',
    intro: 'Bevezető',
    introNote: 'Hát a falnak, lábak vállszélességben, csússz le lassan.',
    hold: 'Falülés',
    holdNote: 'Térd a boka fölött, folyamatosan lélegezz. Könnyítés: csússz kevésbé mélyre.',
    end: 'Kész',
    endNote: 'Állj fel lassan, és rázd meg a lábad.',
  },
  en: {
    name: 'Wall sit — 2 minutes',
    intro: 'Intro',
    introNote: 'Back against the wall, feet shoulder-width apart, slide down slowly.',
    hold: 'Wall sit',
    holdNote: 'Knees over your ankles, keep breathing. Easier: don’t slide down as far.',
    end: 'Done',
    endNote: 'Stand up slowly and shake out your legs.',
  },
  es: {
    name: 'Sentadilla en pared — 2 minutos',
    intro: 'Introducción',
    introNote: 'Espalda contra la pared, pies a la anchura de los hombros, baja despacio.',
    hold: 'Sentadilla en pared',
    holdNote: 'Rodillas sobre los tobillos, sigue respirando. Más fácil: baja menos.',
    end: 'Listo',
    endNote: 'Levántate despacio y sacude las piernas.',
  },
}

/**
 * The daily wall sit, in the soft tones: a tone at 0:00 to cut the video on, the
 * usual countdown into the start tone, the same countdown into the stop tone,
 * then it runs out with no more sound.
 */
const wallSit = (lang: Lang): Program => {
  const c = WALL_SIT_COPY[lang]
  return {
    id: 'reel-wall-sit-2min',
    name: c.name,
    prepSeconds: 0,
    repeatRounds: 1,
    sound: 'soft',
    rounds: [
      {
        name: c.hold,
        blocks: [
          { id: 'ws-intro', name: c.intro, seconds: 25, kind: 'prep', note: c.introNote },
          { id: 'ws-hold', name: c.hold, seconds: 120, kind: 'work', note: c.holdNote },
          { id: 'ws-end', name: c.end, seconds: 15, kind: 'rest', note: c.endNote, quietEnd: true },
        ],
      },
    ],
  }
}

type HoldCopy = { name: string; intro: string; introNote: string; rest: string; restNote: string; end: string; endNote: string; side1: string; side2: string; switchName: string; switchNote: string; holds: [string, string, boolean?][] }

const HOLDS_COPY: Record<Lang, HoldCopy> = {
  hu: {
    name: 'Izometrikus tartás — 5 × 30 mp',
    intro: 'Bevezető',
    introNote: 'Első: plank. Helyezkedj el alkaron.',
    rest: 'Pihenő',
    restNote: 'Válts a következő gyakorlatra.',
    end: 'Kész',
    endNote: 'Lassan állj fel, és rázd meg a karod, lábad.',
    side1: 'egyik oldal',
    side2: 'másik oldal',
    switchName: 'Oldalváltás',
    switchNote: 'Fordulj át a másik oldaladra.',
    holds: [
      ['Plank', 'Alkaron, a test egy egyenes vonal, folyamatosan lélegezz.'],
      ['Oldalsó plank', 'Tenyéren, csípő fent, a felső kar felfelé nyújtva.', true],
      ['Szuperman', 'Hason fekve, kar és láb kicsit fent, nézz a földre.'],
      ['Csípőemelés tartva', 'Háton fekve, csípő fent, szorítsd a farizmod.'],
      ['Lábujjhegyen állás', 'Állj fel lábujjhegyre, és tartsd.'],
    ],
  },
  en: {
    name: 'Isometric holds — 5 × 30 s',
    intro: 'Intro',
    introNote: 'First: plank. Get down on your forearms.',
    rest: 'Rest',
    restNote: 'Get ready for the next hold.',
    end: 'Done',
    endNote: 'Get up slowly and shake out your arms and legs.',
    side1: 'first side',
    side2: 'other side',
    switchName: 'Switch sides',
    switchNote: 'Roll over onto your other side.',
    holds: [
      ['Plank', 'On your forearms, body in one straight line, keep breathing.'],
      ['Side plank', 'On your hand, hips up, top arm reaching up.', true],
      ['Superman hold', 'Face down, arms and legs just off the floor, look down.'],
      ['Glute bridge hold', 'On your back, hips up, squeeze your glutes.'],
      ['Calf raise hold', 'Rise onto your toes and hold.'],
    ],
  },
  es: {
    name: 'Isométricos — 5 × 30 s',
    intro: 'Introducción',
    introNote: 'Primero: plancha. Colócate sobre los antebrazos.',
    rest: 'Descanso',
    restNote: 'Prepárate para el siguiente.',
    end: 'Listo',
    endNote: 'Levántate despacio y sacude brazos y piernas.',
    side1: 'primer lado',
    side2: 'otro lado',
    switchName: 'Cambio de lado',
    switchNote: 'Gírate hacia el otro lado.',
    holds: [
      ['Plancha', 'Sobre los antebrazos, cuerpo en línea recta, sigue respirando.'],
      ['Plancha lateral', 'Sobre la mano, cadera arriba, el otro brazo hacia arriba.', true],
      ['Superman', 'Boca abajo, brazos y piernas un poco elevados, mira al suelo.'],
      ['Puente de glúteos', 'Boca arriba, cadera arriba, aprieta los glúteos.'],
      ['Elevación de talones', 'Ponte de puntillas y mantén.'],
    ],
  },
}

/**
 * Five 30 s isometric holds with 15 s rests (15 s, his call 2026-11-21), filmed silent.
 * His changes 2026-11-22: the side plank is 15 s a side with a 5 s switch between, and the
 * superman comes before the glute bridge (the bridge was hard straight after the side plank).
 * Then: a 25 s intro to get into the first
 * position (its tone at 0:00 is the cut mark), the usual countdown into each hold,
 * and a quiet end with no more sound.
 */
export const holdChallenge = (lang: Lang): Program => {
  const c = HOLDS_COPY[lang]
  const blocks: Program['rounds'][number]['blocks'] = [
    { id: 'hc-intro', name: c.intro, seconds: 25, kind: 'prep', note: c.introNote },
  ]
  c.holds.forEach(([name, note, sides], i) => {
    if (i > 0) blocks.push({ id: `hc-rest-${i}`, name: c.rest, seconds: 15, kind: 'rest', note: `${c.restNote} ${name}.` })
    if (sides) {
      blocks.push({ id: `hc-hold-${i + 1}a`, name: `${name} — ${c.side1}`, seconds: 15, kind: 'work', note })
      blocks.push({ id: `hc-switch-${i + 1}`, name: c.switchName, seconds: 5, kind: 'rest', note: c.switchNote })
      blocks.push({ id: `hc-hold-${i + 1}b`, name: `${name} — ${c.side2}`, seconds: 15, kind: 'work', note })
    } else {
      blocks.push({ id: `hc-hold-${i + 1}`, name, seconds: 30, kind: 'work', note })
    }
  })
  blocks.push({ id: 'hc-end', name: c.end, seconds: 15, kind: 'rest', note: c.endNote, quietEnd: true })
  return {
    id: 'reel-hold-challenge-5x30',
    name: c.name,
    prepSeconds: 0,
    repeatRounds: 1,
    sound: 'soft',
    rounds: [{ name: c.name, blocks }],
  }
}

type Holds3Copy = {
  name: string; intro: string; introNote: string; rest: string; restNote: string; round: (n: number) => string
  roundBreak: string; roundBreakNote: (n: number) => string; end: string; endNote: string; holds: [string, string][]
}

const HOLDS3_COPY: Record<Lang, Holds3Copy> = {
  hu: {
    name: 'Izometrikus tartás — 3 kör',
    intro: 'Bevezető',
    introNote: 'Első: plank. Helyezkedj el alkaron.',
    rest: 'Pihenő',
    restNote: 'Válts a következő gyakorlatra.',
    round: (n) => `${n}. kör`,
    roundBreak: 'Körszünet',
    roundBreakNote: (n) => `Pihenj egy kicsit. Következik a ${n}. kör: plank.`,
    end: 'Kész',
    endNote: 'Lassan állj fel, és rázd meg a karod, lábad.',
    holds: [
      ['Plank', 'Alkaron, a test egy egyenes vonal, folyamatosan lélegezz.'],
      ['Medvetartás', 'Tenyéren és lábujjhegyen, a térd pár centire a föld fölött, a hát egyenes.'],
      ['Dead bug tartás', 'Háton fekve, karok fel, térd 90 fokban a csípő fölött, a derekad a földön.'],
      ['Csípőemelés tartva', 'Háton fekve, csípő fent, szorítsd a farizmod.'],
      ['Guggolás tartva', 'Guggolj le és tartsd, ha még nehéz, elég a félguggolás. Karok előre, a súly a sarkadon.'],
    ],
  },
  en: {
    name: 'Isometric holds — 3 rounds',
    intro: 'Intro',
    introNote: 'First: plank. Get down on your forearms.',
    rest: 'Rest',
    restNote: 'Get ready for the next hold.',
    round: (n) => `Round ${n}`,
    roundBreak: 'Round break',
    roundBreakNote: (n) => `Have a short rest. Round ${n} is next: plank.`,
    end: 'Done',
    endNote: 'Get up slowly and shake out your arms and legs.',
    holds: [
      ['Plank', 'On your forearms, body in one straight line, keep breathing.'],
      ['Bear crawl hold', 'Hands and toes, knees just off the floor, back flat.'],
      ['Dead bug hold', 'On your back, arms up, knees bent over your hips, lower back on the floor.'],
      ['Glute bridge hold', 'On your back, hips up, squeeze your glutes.'],
      ['Squat hold', 'Squat down and hold; a half squat is fine too. Arms forward, weight in your heels.'],
    ],
  },
  es: {
    name: 'Isométricos — 3 rondas',
    intro: 'Introducción',
    introNote: 'Primero: plancha. Colócate sobre los antebrazos.',
    rest: 'Descanso',
    restNote: 'Prepárate para el siguiente.',
    round: (n) => `Ronda ${n}`,
    roundBreak: 'Descanso entre rondas',
    roundBreakNote: (n) => `Descansa un poco. Sigue la ronda ${n}: plancha.`,
    end: 'Listo',
    endNote: 'Levántate despacio y sacude brazos y piernas.',
    holds: [
      ['Plancha', 'Sobre los antebrazos, cuerpo en línea recta, sigue respirando.'],
      ['Oso estático', 'Manos y puntas de los pies, rodillas a unos centímetros del suelo, espalda recta.'],
      ['Dead bug', 'Boca arriba, brazos arriba, rodillas dobladas sobre la cadera, zona lumbar pegada al suelo.'],
      ['Puente de glúteos', 'Boca arriba, cadera arriba, aprieta los glúteos.'],
      ['Sentadilla isométrica', 'Baja y mantén; media sentadilla también vale. Brazos al frente, peso en los talones.'],
    ],
  },
}

/**
 * Three rounds of five 30 s isometric holds (his plan 2026-11-22): plank, bear crawl hold, dead bug,
 * glute bridge, squat hold; dead bug before the bridge (his call: less dizzy right after the bear crawl); 15 s rests, 45 s between rounds. Filmed silent like the 5-hold video: a 25 s intro
 * to get into the first position (its tone at 0:00 is the cut mark) and a quiet end. Total 12:40.
 */
export const holds3Rounds = (lang: Lang): Program => {
  const c = HOLDS3_COPY[lang]
  const rounds: Program['rounds'] = [
    { name: c.intro, blocks: [{ id: 'h3-intro', name: c.intro, seconds: 25, kind: 'prep', note: c.introNote }] },
  ]
  for (let r = 1; r <= 3; r++) {
    const blocks: Program['rounds'][number]['blocks'] = []
    c.holds.forEach(([name, note], i) => {
      if (i > 0) blocks.push({ id: `h3-r${r}-rest-${i}`, name: c.rest, seconds: 15, kind: 'rest', note: `${c.restNote} ${name}.` })
      blocks.push({ id: `h3-r${r}-hold-${i + 1}`, name, seconds: 30, kind: 'work', note })
    })
    if (r < 3) blocks.push({ id: `h3-r${r}-break`, name: c.roundBreak, seconds: 45, kind: 'rest', note: c.roundBreakNote(r + 1) })
    else blocks.push({ id: 'h3-end', name: c.end, seconds: 15, kind: 'rest', note: c.endNote, quietEnd: true })
    rounds.push({ name: c.round(r), blocks })
  }
  return {
    id: 'reel-holds-3rounds',
    name: c.name,
    prepSeconds: 0,
    repeatRounds: 1,
    sound: 'soft',
    rounds,
  }
}

type IntervalCopy = {
  name: string; ready: string; readyNote: string; rest: string; next: string; end: string; endNote: string
  warm: [string, string][]; moves: [string, string][]; cool: [string, string]
}

const INTERVAL_COPY: Record<Lang, IntervalCopy> = {
  hu: {
    name: 'Intervall edzés — 12 perc',
    ready: 'Készülj!',
    readyNote: 'Állj fel. Két gyakorlathoz kell könnyű súly; jó a kis vizes palack is, vagy súly nélkül.',
    rest: 'Pihenő',
    next: 'Következik:',
    end: 'Kész',
    endNote: 'Szuper munka volt. Igyál egy kis vizet.',
    warm: [
      ['Bemelegítés: karemelés', 'Lazán, felváltva emeld a karod.'],
      ['Bemelegítés: golflendítés', 'Átlósan, lazán lendítsd a karod.'],
      ['Bemelegítés: helyben járás', 'Nyugodt tempó, karok lazán.'],
    ],
    moves: [
      ['Oldallépés egyenes ütésekkel', 'Lépj oldalra, és üss előre, súly nélkül. Könnyítés: lassabban.'],
      ['Oldalazás (shuffle)', 'Gyors, kis lépések oldalra, hajlított térddel érintsd meg a talajt. Könnyítés: csak kicsit hajolj le, lassabb oldallépés.'],
      ['Csillaglépés', 'Lépj ki oldalra, a karok T-be. Könnyítés: a kar csak mellmagasságig.'],
      ['Sarokfelrúgás helyben', 'A sarok a fenék felé. Könnyítés: helyben járás.'],
      ['Guggolás nyomással, könnyű súllyal', 'Guggolj, felálláskor nyomd fel a súlyt; 8–10 is elég. Könnyítés: félguggolás, súly nélkül.'],
      ['Térdemelés, helyben futás', 'Gyors térdemelés, a karral képzeletbeli kötélen mászol. Könnyítés: helyben járás, kisebb térdemelés.'],
      ['Felütés (uppercut), gyorsan', 'Alulról felfelé ütés, súly nélkül, enyhe térdhajlítással. Könnyítés: lassabban.'],
      ['Ollózó lépés', 'Ellentétes kar és láb előre. Könnyítés: lépésben, ugrás nélkül.'],
      ['Oldallépés bicepszhajlítással, könnyű súllyal', 'Lépj oldalra, közben hajlítsd fel a súlyt; nehezítés: emeld a sarkad is. Könnyítés: súly nélkül vagy vizes palackkal.'],
      ['Kis szökdelés', 'Kis ugrások, mintha képzeletbeli ugrókötelet hajtanál. Könnyítés: ugrás nélkül, csak sarokemelés vagy helyben járás.'],
    ],
    cool: ['Levezetés: lassú járás, légzés', 'Belégzésre karok fel, kilégzésre le. Könnyítés: karok lent, csak lassú légzés.'],
  },
  en: {
    name: 'Interval workout — 12 minutes',
    ready: 'Get ready',
    readyNote: 'Stand up. Two moves use light weights; small water bottles work too, or none at all.',
    rest: 'Rest',
    next: 'Next:',
    end: 'Done',
    endNote: 'Great work. Have a sip of water.',
    warm: [
      ['Warm-up: arm raises', 'Easy pace, one arm after the other.'],
      ['Warm-up: golf swings', 'Swing your arms loosely on a diagonal.'],
      ['Warm-up: marching', 'Easy pace, arms loose.'],
    ],
    moves: [
      ['Step-touch with punches', 'Step to the side and punch forward, no weights. Easier: slower.'],
      ['Side shuffle', 'Quick small steps to the side, knees bent, touch the floor. Easier: just bend a little, slower side steps.'],
      ['Star steps', 'Step out to the side, arms out to a T. Easier: arms to chest height.'],
      ['Heel kicks on the spot', 'Heels towards your bottom. Easier: march on the spot.'],
      ['Squat and press, light weights', 'Squat, then push the weights up as you stand; 8–10 is enough. Easier: half squat, no weights.'],
      ['Knee lifts / running on the spot', 'Quick knee lifts, arms climbing an imaginary rope. Easier: march on the spot, knees lower.'],
      ['Fast uppercuts', 'Punch upwards from below, no weights, knees soft. Easier: slower.'],
      ['Scissor steps', 'Opposite arm and leg forward. Easier: step it, no hop.'],
      ['Side step with biceps curl, light weights', 'Step to the side and curl the weights; harder: lift your heel too. Easier: no weights, or water bottles.'],
      ['Small hops', 'Small hops, as if skipping an imaginary rope. Easier: no jumping, just lift your heels or march.'],
    ],
    cool: ['Cool-down: slow marching, breathing', 'Arms up as you breathe in, down as you breathe out. Easier: arms down, slow breaths only.'],
  },
  es: {
    name: 'Entrenamiento por intervalos — 12 minutos',
    ready: 'Prepárate',
    readyNote: 'De pie. Dos ejercicios usan peso ligero; valen botellas pequeñas, o sin peso.',
    rest: 'Descanso',
    next: 'Siguiente:',
    end: 'Listo',
    endNote: 'Buen trabajo. Bebe un poco de agua.',
    warm: [
      ['Calentamiento: elevación de brazos', 'Ritmo suave, un brazo tras otro.'],
      ['Calentamiento: swing de golf', 'Balancea los brazos en diagonal, sueltos.'],
      ['Calentamiento: marcha', 'Ritmo suave, brazos sueltos.'],
    ],
    moves: [
      ['Paso lateral con golpes', 'Paso al lado y golpe al frente, sin peso. Más fácil: más despacio.'],
      ['Desplazamiento lateral (shuffle)', 'Pasos cortos y rápidos al lado y de vuelta, rodillas suaves. Más fácil: pasos laterales lentos.'],
      ['Pasos en estrella', 'Paso al lado, brazos en T. Más fácil: brazos hasta el pecho.'],
      ['Talones al glúteo', 'Talones hacia atrás. Más fácil: marcha en el sitio.'],
      ['Sentadilla con press, peso ligero', 'Baja y al subir empuja las pesas arriba. Más fácil: media sentadilla, sin peso.'],
      ['Rodillas arriba / correr en el sitio', 'Rodillas rápidas. Más fácil: marcha, rodillas más bajas.'],
      ['Uppercuts rápidos', 'Golpe de abajo hacia arriba, sin peso, rodillas suaves. Más fácil: más despacio.'],
      ['Pasos de tijera', 'Brazo y pierna contrarios al frente. Más fácil: sin salto.'],
      ['Paso lateral con curl de bíceps, peso ligero', 'Paso al lado y flexiona las pesas. Más fácil: sin peso.'],
      ['Saltitos', 'Saltos pequeños, brazos en movimiento. Más fácil: sin salto, solo talones o marcha.'],
    ],
    cool: ['Vuelta a la calma: marcha lenta, respiración', 'Brazos arriba al inhalar, abajo al exhalar. Más fácil: brazos abajo, solo respiración lenta.'],
  },
}

/**
 * 12-minute interval workout (his plan 2026-11-22): tai chi warm-up 3 x 20 s, ten moves 40 s work / 20 s rest,
 * mostly cardio from the circulation booster, light weights in only 2 moves (his rethink: "less weights, more cardio"), cool-down 1:00.
 * Every card names the easier version. 10 s get-ready first (its tone at 0:00 is the cut mark), quiet 10 s end.
 */
const interval12 = (lang: Lang): Program => {
  const c = INTERVAL_COPY[lang]
  const blocks: Program['rounds'][number]['blocks'] = [
    { id: 'iv-ready', name: c.ready, seconds: 10, kind: 'prep', note: c.readyNote },
  ]
  c.warm.forEach(([name, note], i) => blocks.push({ id: `iv-warm-${i + 1}`, name, seconds: 20, kind: 'work', note }))
  c.moves.forEach(([name, note], i) => {
    blocks.push({ id: `iv-move-${i + 1}`, name, seconds: 40, kind: 'work', note })
    // no note: the card's own "next" line already names the next move (his note 2026-11-22: it said it twice)
    blocks.push({ id: `iv-rest-${i + 1}`, name: c.rest, seconds: 20, kind: 'rest' })
  })
  blocks.push({ id: 'iv-cool', name: c.cool[0], seconds: 60, kind: 'work', note: c.cool[1] })
  blocks.push({ id: 'iv-end', name: c.end, seconds: 10, kind: 'rest', note: c.endNote, quietEnd: true })
  return { id: 'reel-interval-12', name: c.name, prepSeconds: 0, repeatRounds: 1, sound: 'soft', rounds: [{ name: c.name, blocks }] }
}

/**
 * Tai chi intro in English, translated from his Hungarian take (IMG_2780, 2026-11-21), which
 * he ad-libbed beyond the script. Each line sits where he said it in Hungarian (recording
 * time - 1.63 s), so the English take keeps the same rhythm; first line at 1.2 s.
 */
export const TAI_CHI_INTRO_EN: [number, string][] = [
  [1.2, "Hi everyone! Today we're going to do a tai chi style warm-up together."],
  [6.38, 'This routine has become really popular online lately,'],
  [9.4, "so I thought we'd make a video of it and show it to you."],
  [13.68, 'There are ten simple moves. We do each one for a minute, with short breaks in between.'],
  [20.32, 'It can be good in the morning after you wake up, or as a warm-up before a workout or a walk,'],
  [27.18, 'but it works well on its own too, because it gets your joints moving,'],
  [32.88, 'warms up your muscles, and you also have to keep your balance, which is very important.'],
  [38.82, "Before you start, if you have any health condition, or you haven't exercised in a while,"],
  [44.58, 'please talk to your doctor. In fact, I always suggest going through the moves with them,'],
  [49.38, 'because some of them may not be right for you.'],
  [51.46, 'If you feel dizzy, feel pain, or get out of breath, please stop and rest.'],
  [57.64, "Go at your own pace. You don't have to go as low as I do, as you'll see in the video"],
  [63.52, "in one or two of the moves. You don't have to go fast either. Speed comes on its own later."],
  [68.26, "In the first move we'll do small hops. If you'd rather not jump, just lift your heels."],
  [74.78, 'In the corner of the screen, you can always see which move is coming next,'],
  [79.08, 'which helps you get ready for what comes after.'],
  [83.56, "Please stand up, give yourself a bit of room, and let's begin!"],
]

type TaiChiCopy = {
  name: string
  intro: string
  change: string
  next: string
  end: string
  speech: [number, string][]
  goodbye: string
  moves: [string, string][]
}

/** Intro lines, each up for its own length plus a 1 s pause (tightened 2026-11-21, his call). */
const TAI_CHI_EN_SPEECH: [number, string][] = [
  [1.5, "Hi everyone! Today we're going to do a tai chi style warm-up together."],
  [7.5, 'There are ten simple moves, a minute each, with a short break in between.'],
  [14, "It's good first thing in the morning, or as a warm-up before a workout or a walk."],
  [21.5, 'It gets your joints moving, warms up your muscles, and lets you work on your balance.'],
  [28.5, "Before you start: if you have a health condition, or you haven't exercised in a while, talk to your doctor first."],
  [37.5, 'If you feel dizzy, feel pain, or get out of breath, stop and rest.'],
  [44, "Go at your own pace. You don't have to go as low as I do."],
  [51, "The first move has small hops. If you'd rather not jump, just lift your heels."],
  [57.5, "In the corner of the screen, you'll always see the next move coming up."],
  [64, "Stand up, give yourself a bit of room, and let's begin!"],
]

const TAI_CHI_COPY: Record<Lang, TaiChiCopy> = {
  hu: {
    name: 'Reggeli tai chi — 10 gyakorlat',
    intro: 'Bevezető',
    change: 'Váltás',
    next: 'Következő:',
    end: 'Kész',
    speech: [
      [1.5, 'Sziasztok! Ma egy tai chi jellegű átmozgatást csinálunk együtt.'],
      [7, 'Tíz egyszerű gyakorlat jön, mindegyik egy percig tart, közöttük rövid szünettel.'],
      [13, 'Jó reggel, ébredés után, vagy bemelegítésnek egy edzés vagy séta előtt.'],
      [19.5, 'Átmozgatja az ízületeket, felmelegíti az izmokat, és közben az egyensúlyodra is figyelsz.'],
      [26, 'Mielőtt elkezded: ha valamilyen betegséged van, vagy régóta nem mozogtál, beszélj előbb az orvosoddal.'],
      [33.5, 'Ha szédülsz, fájdalmat érzel, vagy kifulladsz, állj meg, és pihenj.'],
      [39.5, 'Mindent a saját tempódban csinálj. Nem kell olyan mélyre menni, mint én.'],
      [46, 'Az első gyakorlatban van szökdelés. Ha nem szeretnél ugrani, csak emelgesd a sarkadat.'],
      [53.5, 'A képernyő sarkában mindig látod, melyik gyakorlat jön következőnek.'],
      [58.5, 'Állj fel, legyen körülötted egy kis hely, és kezdjük!'],
    ],
    goodbye: 'Köszönöm, hogy velem tartottál. Sziasztok!',
    moves: [
      ['Nyirokmozgató szökdelés', 'Piciket ugrálunk, a kezünket is mozgatjuk. Ha nem szeretnél ugrálni, csak emelgesd a lábad.'],
      ['Egész test hullám', 'Karok fel, majd lazán le, enyhe térdhajlítással, hullámszerűen.'],
      ['Törzsfordítás', 'Kezek összekulcsolva elöl, forgasd a törzsed lendületesen.'],
      ['Karemelés', 'Egyik kar a másik után, ritmusosan, lendületesen.'],
      ['Laza karok', 'Rázd meg lazán a karjaidat, a váll lent marad.'],
      ['Golflendítés', 'A karok átlósan lendülnek át a test előtt, oldalt váltva.'],
      ['Térdemelés', 'Emeld a térded, fogd meg két kézzel, majd lendítsd a karokat oldalra.'],
      ['Szélmalom', 'Széles terpesz, hajolj előre, és nyúlj a kezeddel a másik lábad felé, váltott oldallal.'],
      ['Balett guggolás', 'Guggolj le karok keresztben, felálláskor karok fel és oldalra. Könnyítés: kisebb guggolás.'],
      ['Lovaglóállás', 'Széles terpesz, guggolj le és tartsd, kezek imatartásban a mellkas előtt.'],
    ],
  },
  en: {
    name: 'Morning tai chi — 10 moves',
    intro: 'Intro',
    change: 'Change',
    next: 'Next:',
    end: 'Done',
    speech: TAI_CHI_EN_SPEECH,
    goodbye: 'Thanks for joining me. Bye!',
    moves: [
      ['Lymphatic hops', 'Small, soft bounces, body loose. Easier: heel lifts, no jumping.'],
      ['Full body wave', 'Arms up, then roll down with soft knees, like a wave.'],
      ['Trunk twists', 'Hands clasped in front, turn your upper body with some swing.'],
      ['Arm raises', 'One arm after the other, rhythmic and lively.'],
      ['Loose arms', 'Shake your arms out loosely, shoulders down.'],
      ['Golf swings', 'Swing your arms across your body on a diagonal, switching sides.'],
      ['Knee lifts', 'Lift a knee and hold it with both hands, then swing your arms out.'],
      ['Windmills', 'Feet wide, bend forward and reach toward the opposite foot, switching sides.'],
      ['Ballet squats', 'Squat with arms crossed, then rise with arms up and out. Easier: a smaller squat.'],
      ['Horse stance', 'Feet wide, squat down and hold, hands in a prayer position at your chest.'],
    ],
  },
  es: {
    name: 'Tai chi matutino — 10 ejercicios',
    intro: 'Introducción',
    change: 'Cambio',
    next: 'Siguiente:',
    end: 'Listo',
    speech: TAI_CHI_EN_SPEECH,
    goodbye: 'Gracias por acompañarme. ¡Adiós!',
    moves: [
      ['Saltitos linfáticos', 'Saltitos pequeños y suaves, cuerpo suelto. Más fácil: elevar talones, sin saltar.'],
      ['Onda corporal', 'Brazos arriba, luego baja suave con rodillas flexionadas, como una ola.'],
      ['Giros de tronco', 'Manos juntas delante, gira el tronco con impulso.'],
      ['Elevación de brazos', 'Un brazo tras otro, con ritmo y energía.'],
      ['Brazos sueltos', 'Sacude los brazos sueltos, hombros abajo.'],
      ['Swing de golf', 'Balancea los brazos en diagonal por delante del cuerpo, cambiando de lado.'],
      ['Elevación de rodillas', 'Sube la rodilla y sujétala con las manos, luego abre los brazos.'],
      ['Molinos', 'Piernas abiertas, inclínate y lleva la mano hacia el pie contrario, alternando.'],
      ['Sentadillas de ballet', 'Baja con los brazos cruzados y sube con los brazos arriba y abiertos. Más fácil: baja menos.'],
      ['Postura del caballo', 'Piernas abiertas, rodillas flexionadas, manos juntas ante el pecho, respira tranquilo.'],
    ],
  },
}

/**
 * Morning tai chi follow-along (2026-11-21): a 75 s spoken intro read from the prompter
 * (doctor line, what it is good for; speech ends about 64 s HU / 69 s EN so the pips stay clear of it),
 * then the ten qigong moves, 60 s each with 10 s changes, filmed silent and dubbed later.
 * The change cards name the next move, which the edit shows in the corner circle.
 * Soft tones; the tone at 0:00 is the cut mark. Ends on a quiet 20 s goodbye.
 */
const taiChiMorning = (lang: Lang): Program => {
  const c = TAI_CHI_COPY[lang]
  const blocks: Program['rounds'][number]['blocks'] = [
    {
      id: 'tc-intro',
      name: c.intro,
      seconds: 75,
      kind: 'prep',
      prompt: c.speech.map(([at, text]) => ({ at, text })),
    },
  ]
  c.moves.forEach(([name, note], i) => {
    if (i > 0) {
      const text = `${c.next} ${name}`
      blocks.push({ id: `tc-change-${i}`, name: c.change, seconds: 10, kind: 'rest', note: text, prompt: [{ at: 0, text }] })
    }
    blocks.push({ id: `tc-move-${i + 1}`, name, seconds: 60, kind: 'work', note, prompt: [{ at: 0, text: note }] })
  })
  blocks.push({
    id: 'tc-end',
    name: c.end,
    seconds: 20,
    kind: 'rest',
    note: c.goodbye,
    prompt: [{ at: 2, text: c.goodbye }],
    quietEnd: true,
  })
  return {
    id: 'reel-tai-chi-morning',
    name: c.name,
    prepSeconds: 0,
    repeatRounds: 1,
    sound: 'soft',
    rounds: [{ name: c.name, blocks }],
  }
}

/**
 * Hungarian intro: his own wording from the first standing take IMG_2827 (2026-11-21, deleted
 * for space), lightly cleaned up, at the same timings as HOLDS_INTRO_EN, for the re-record.
 */
export const HOLDS_INTRO_HU: [number, string][] = [
  [1.1, 'Sziasztok! Ma izometrikus gyakorlatokat fogunk együtt végezni.'],
  [5.1, 'Öt gyakorlat következik, mindegyiket harminc másodpercen keresztül tartjuk,'],
  [9.9, 'és közöttük tizenöt másodperc szünet lesz.'],
  [13.1, 'Az izometrikus gyakorlatok hozzájárulhatnak a vérnyomás csökkenéséhez,'],
  [17.4, 'viszont ehhez legalább hetente háromszor-négyszer kell végezni, hat héten keresztül.'],
  [22.1, 'Ezeknél a gyakorlatoknál nem mozogsz, hanem megtartasz egy bizonyos helyzetet,'],
  [26.7, 'és ezzel nagy izmokat dolgoztatsz, például a törzsizmaidat, a farizmodat vagy akár a vádlidat.'],
  [34.2, 'Szükséged lesz egy kis helyre és egy jógaszőnyegre.'],
  [37.8, 'Mielőtt belekezdesz, kérlek, beszélj az orvosoddal,'],
  [40.1, 'főleg, ha bármilyen betegséged van, vagy régóta nem mozogtál.'],
  [44.8, 'Tartás közben ne tartsd vissza a levegőt, folyamatosan lélegezz.'],
  [51.3, 'Ha fájdalmat érzel, szédülsz, vagy elfogy a levegőd, állj meg és pihenj.'],
  [56.5, 'Ha eleinte sok a harminc másodperces tartás, tartsd rövidebb ideig,'],
  [62.2, 'a plankot pedig nyugodtan csinálhatod térden is.'],
  [66.3, 'Kezdjük is! Az első feladat a plank.'],
]

/**
 * English intro, translated from his Hungarian take IMG_2827 (2026-11-21, standing), which he
 * ad-libbed. Each line sits where he said it in Hungarian (recording time - 5.0 s, the start
 * tone). The blood-pressure line stays in both languages: his call 2026-11-21.
 */
export const HOLDS_INTRO_EN: [number, string][] = [
  [1.1, "Hi everyone! Today we're going to do some isometric exercises together."],
  [5.1, 'There are five exercises. We hold each one for thirty seconds,'],
  [9.9, 'with a fifteen-second break in between.'],
  [13.1, 'Isometric exercises may help lower blood pressure,'],
  [17.4, 'but for that you need to do them at least three or four times a week for six weeks.'],
  [22.1, "In this type of exercise you don't move, you hold a certain position,"],
  [26.7, 'and that way you work big muscles, like your core, your glutes, or even your calves.'],
  [34.2, "You'll need a bit of room and a yoga mat."],
  [37.8, 'Before you start, please talk to your doctor,'],
  [40.1, "especially if you have any health condition, or you haven't exercised in a while."],
  [44.8, "During the holds, please don't hold your breath. Keep breathing."],
  [51.3, 'If you feel pain, feel dizzy, or get out of breath, stop and rest.'],
  [56.5, 'If thirty seconds is too much at first, hold for less,'],
  [62.2, 'and you can do the plank on your knees.'],
  [66.3, "Let's get started. The first one is the plank."],
]

/**
 * Body wave retake (2026-11-21): his tummy showed in the first take, so this one move is re-filmed and
 * dropped into IMG_2802 at raw 80-140. Same timing as the original so the existing dub fits: front view
 * first, turn to the side at 13 s ("Most mutatom oldalról" ends just before), up on the toes from 22 s.
 */
const bodyWaveRetake = (): Program => ({
  id: 'reel-tai-chi-wave-retake',
  name: 'Tai chi — egész test hullám újra',
  prepSeconds: 10,
  repeatRounds: 1,
  rounds: [
    {
      name: 'Egész test hullám',
      blocks: [
        {
          id: 'tcw-wave',
          name: 'Egész test hullám',
          seconds: 60,
          kind: 'work',
          quietEnd: true,
          prompt: [
            { at: 0, text: 'Szemből: karok fel, majd le, közben picit guggolj.' },
            { at: 13, text: 'Most fordulj oldalra.' },
            { at: 22, text: 'Lábujjhegyre, amikor felnyújtod a karod.' },
            { at: 55, text: 'Még 5 másodperc.' },
          ],
        },
      ],
    },
  ],
})

/** Isometric holds — 3 rounds: intro prompters (his OK 2026-11-22), adapted from his 5-hold intro, plus the line that the
 * workout was filmed silent and voiced afterwards, but done together. Standing (or seated chest-up), then the activity. */
export const HOLDS3_INTRO_HU: [number, string][] = [
  [1.5, "Sziasztok! Ma izometrikus gyakorlatokat fogunk együtt végezni, ezúttal három körben."],
  [9, "Egy körben öt gyakorlat van: plank, medvetartás, dead bug, csípőemelés és guggolás tartva."],
  [17.5, "Mindegyiket harminc másodpercig tartjuk, közöttük tizenöt másodperc szünettel, a körök között pedig negyvenöt másodperc pihenő van. Az edzés nagyjából tizenhárom perc."],
  [31.5, "Az izometrikus gyakorlatok hozzájárulhatnak a vérnyomás csökkenéséhez, viszont ehhez legalább hetente háromszor-négyszer kell végezni, legalább hat héten keresztül."],
  [45, "Ezeknél a gyakorlatoknál nem mozogsz, hanem megtartasz egy bizonyos helyzetet, és közben nagy izmokat dolgoztatsz: a törzsizmaidat, a farizmodat és a combodat."],
  [58.5, "Egy kis helyre és egy jógaszőnyegre lesz szükséged."],
  [63.5, "Mielőtt belekezdesz, kérlek, beszélj az orvosoddal, főleg, ha bármilyen betegséged van, vagy régóta nem mozogtál."],
  [73.5, "Tartás közben ne tartsd vissza a levegőt, folyamatosan, nyugodtan lélegezz."],
  [80.5, "Ha fájdalmat érzel, szédülsz, vagy elfogy a levegőd, állj meg és pihenj."],
  [87.5, "Ha eleinte sok a harminc másodperc, tarts rövidebb ideig, mondjuk húsz másodpercig. A plankot és a medvetartást térden is csinálhatod."],
  [99, "Az edzés alatt nem beszélek, mert így jobban tudtam a gyakorlatokra figyelni. A hangot utólag mondtam rá, de minden tartást együtt csinálunk végig."],
  [111.5, "Kezdjük is! Az első gyakorlat a plank."],
]

export const HOLDS3_INTRO_EN: [number, string][] = [
  [1.2, "Hi everyone! Today we're doing isometric exercises together again, and this time it'll be a bit harder, in three rounds."],
  [9.2, "Each round has five exercises: plank, bear crawl hold, dead bug, glute bridge and squat hold."],
  [19.4, "We hold each one for thirty seconds, with a fifteen-second break in between, and a forty-five-second rest between rounds, so the workout takes about thirteen minutes."],
  [31.9, "As I said in the previous isometric video, these exercises may help lower blood pressure, but for that you need to do them at least three or four times a week, for at least six weeks."],
  [42.9, "Of course, this doesn't happen for everyone. It's the result of a clinical study, so it's worth keeping that in mind."],
  [49.4, "In these exercises you don't move, you hold certain positions, and you work big muscles, like your core, your glutes or your thighs."],
  [59.8, "What will you need? A bit of room and a yoga mat. Before you start, please talk to your doctor, especially if you have a health condition or haven't exercised in a while."],
  [76, "During the holds, don't hold your breath. Keep breathing calmly. If you feel pain, feel dizzy, or get out of breath, please stop and rest a little."],
  [87.3, "If thirty seconds is too much at first, hold for less, say twenty seconds. You can also do the plank on your knees."],
  [98.7, "I didn't talk during the workout, so I could focus on the exercises. I added my voice afterwards,"],
  [105.9, "but we do every hold together, and the video is uncut."],
  [110, "So let's get started. Our first exercise is the plank."],
]

/** Interval workout intro prompters (draft 2026-11-22, written while he films the workout). No blood-pressure claims. */
export const INTERVAL_INTRO_HU: [number, string][] = [
  [1.5, "Sziasztok! Ma egy tizenkét perces intervall edzést csinálunk együtt."],
  [8, "A tai chi elemeit és a keringésfokozó videóim gyakorlatait raktam össze benne, és egy kis boxolás is lesz."],
  [17.5, "Egy perc bemelegítéssel kezdünk, utána tíz gyakorlat jön: negyven másodperc mozgás, húsz másodperc pihenő. A végén egy perc levezetés."],
  [29, "Az edzés nagy része kardió, két gyakorlathoz használunk könnyű súlyt. Ha nincs súlyzód, jó a kis vizes palack is, vagy csináld súly nélkül."],
  [40.5, "Minden gyakorlatnál elmondom a könnyebb változatot is, és ugrani sem kell: mindennek van ugrás nélküli változata."],
  [50.5, "Mielőtt elkezded, kérlek, beszélj az orvosoddal, főleg, ha valamilyen betegséged van, vagy régóta nem mozogtál."],
  [60.5, "Mozgás közben ne tartsd vissza a levegőt. Ha fájdalmat érzel, szédülsz, vagy elfogy a levegőd, állj meg és pihenj."],
  [70.5, "Menj a saját tempódban, a könnyebb változat is ugyanúgy számít."],
  [76.5, "Az edzés alatt nem beszélek, mert így jobban tudtam a gyakorlatokra figyelni. A hangot utólag mondtam rá, de mindent együtt csinálunk végig."],
  [88.5, "Állj fel, készítsd magad mellé a súlyokat, és kezdjük!"],
]

export const INTERVAL_INTRO_EN: [number, string][] = [
  [1.5, "Hi everyone! Today we're doing a twelve-minute interval workout together."],
  [8, "I've put together moves from tai chi and from my circulation booster videos, and there's a bit of boxing too."],
  [17, "We start with a one-minute warm-up, then ten exercises: forty seconds of moving, twenty seconds of rest. We finish with a one-minute cool-down."],
  [28.5, "Most of it is cardio, and two exercises use light weights. If you don't have weights, small water bottles are fine, or do it without."],
  [39, "For every exercise I'll tell you the easier version too, and you don't have to jump: everything has a no-jump version."],
  [48.5, "Before you start, please talk to your doctor, especially if you have a health condition or haven't exercised in a while."],
  [58.5, "Don't hold your breath while you move. If you feel pain, feel dizzy, or get out of breath, stop and rest."],
  [67, "Go at your own pace. The easier version counts just as much."],
  [72.5, "I didn't talk during the workout, so I could focus on the exercises. I added my voice afterwards, but we do everything together."],
  [83, "Stand up, put your weights next to you, and let's begin!"],
]

/** Keringésfokozó 3 — intro prompter (2026-11-23), recorded separately like the holds/interval intros; the workout take
 * IMG_2982 is silent and dubbed. His points: 3 kg dumbbells, not too heavy, curls slow rather than heavy. */
export const SERIES3_INTRO_HU: [number, string][] = [
  [1.5, "Sziasztok! Köszöntök mindenkit a harmadik keringésfokozó edzésen."],
  [8, "Ma körülbelül huszonhét percig dolgozunk, és több gyakorlatot hoztam, mint a múltkor."],
  [15.5, "Először bemelegítünk, utána négy blokk jön, blokkonként három gyakorlattal: kardió, erősítés, majd megint kardió, egy-egy percig. A blokkok után egy perc pihenő van, a végén pedig levezetünk és nyújtunk."],
  [32, "Két könnyű súlyzóra lesz szükséged. Én most háromkilósat használok, ne legyen túl nehéz: a bicepszhajlítást is inkább lassan csináljuk, mint nehéz súllyal."],
  [45, "Kell még egy pad vagy kanapé, egy törölköző és egy szőnyeg."],
  [51, "Mielőtt belekezdesz, kérlek, nézd át a gyakorlatokat az orvosoddal, főleg, ha bármilyen betegséged van, vagy régóta nem mozogtál."],
  [61.5, "Ha valamelyik gyakorlat nem alkalmas számodra, cseréld ki egy neked megfelelőre."],
  [68, "Ha edzés közben rosszul érzed magad, nehezen kapsz levegőt, nagyon magas a pulzusod, vagy szédülsz, állj le, pihenj, és beszélj az orvosoddal."],
  [80, "Végig folyamatosan lélegezz, ne tartsd vissza a levegőt."],
  [85, "Minden gyakorlatnál megmutatom a könnyített változatot, és ugrani sem kell: mindennek van ugrás nélküli változata. Menj a saját tempódban, és edzésről edzésre fokozatosan építsd fel."],
  [100, "Az edzés alatt nem beszélek, mert így jobban tudtam a gyakorlatokra figyelni. A hangot utólag mondtam rá, de mindent együtt csinálunk végig."],
  [112, "Készítsd magad mellé a súlyzókat, és kezdjük is, helyben járással!"],
]

/** English intro: his Hungarian intro take IMG_2986 (2026-11-23, seated) translated, at his timings (take time - 5.0 s tone). */
export const SERIES3_INTRO_EN: [number, string][] = [
  [1.1, "Hi everyone, welcome to the third circulation booster workout."],
  [6, "Today we'll work for about twenty-seven minutes. I've brought you more exercises than last time, and it'll be a bit harder too."],
  [15.3, "First, as usual, we warm up. Then there are four blocks with three exercises each: cardio, strength, then cardio again, one minute each, so the work time is longer this time."],
  [28.3, "As before, there's a one-minute rest after each block, and at the end we cool down."],
  [35.3, "You'll need two light dumbbells. I'm using three-kilo ones; it's important that they're not heavy. We do the bicep curls slowly rather than with heavy weights."],
  [48.2, "You'll also need a bench or a sofa, like this bench I'm sitting on, and a towel and a yoga mat won't hurt either."],
  [54.8, "Before you start, please talk to your doctor, especially if you have any health condition or haven't exercised in a while."],
  [63.1, "Keep breathing the whole time, don't hold your breath. If you feel dizzy or can't catch your breath, stop and rest."],
  [70.9, "For every exercise I'll show you the easier version too, and you don't have to jump: everything has a no-jump version. Please go at your own pace; you don't have to copy me."],
  [86.1, "I deliberately don't talk during the workout, so I could focus on the exercises. I'm adding my voice afterwards, but we do everything together, and as usual, the video isn't cut."],
  [99.5, "Now put your weights next to you, and let's begin!"],
]

/**
 * Novartis interview – practice (2026-12-04): Director, AI Enablement & Delivery Lead, Barcelona. His own answer
 * scripts, word for word; [FILL: …] gaps are left exactly as he wrote them. Each question is two cards:
 * the read-aloud script (question shown first, 3 s, then one sentence per line, timed at 140 words a minute; each
 * [FILL] gets an 8 s slot, 4 s for the salary range), and a cue-words card (question + 3-5 bullets on the normal
 * timer screen, at the target length) for practising without the script.
 * NO SOUND on any of these cards: no get-ready, the block is quiet and quiet-ended, so planCues() schedules nothing.
 */
function silentReel(id: string, name: string, seconds: number, lines: [number, string][]): Program {
  return {
    id,
    name,
    prepSeconds: 0,
    repeatRounds: 1,
    promptSize: 'small',
    rounds: [
      {
        name,
        blocks: [
          { id: `${id}-take`, name, seconds, kind: 'work', quiet: true, quietEnd: true, prompt: lines.map(([at, text]) => ({ at, text })) },
        ],
      },
    ],
  }
}

function cueWordsCard(id: string, name: string, seconds: number, question: string, bullets: string[]): Program {
  return {
    id,
    name,
    prepSeconds: 0,
    repeatRounds: 1,
    rounds: [
      {
        name,
        blocks: [{ id: `${id}-take`, name, seconds, kind: 'work', quiet: true, quietEnd: true, note: question, points: bullets }],
      },
    ],
  }
}

export const NOVARTIS_01_INTRO: [number, string][] = [
  [0, "Q: Tell me about yourself."],
  [3, "I'm András Kása."],
  [4.3, "I'm a mathematician and computer scientist by training, with more than fifteen years in clinical statistical programming, on both the CRO and the sponsor side: Quintiles, Grünenthal, and since 2019 UCB, where I'm a Senior Principal Programmer here in Barcelona."],
  [21.4, "I've worked across the whole clinical data flow, from raw data through SDTM and ADaM to submission, and I've led submissions to the FDA and PMDA."],
  [32.6, "Right now I'm leading a Japanese paediatric submission."],
  [36, "Over the last few years my focus has moved to building tools and getting them into production."],
  [43.3, "I'm an SME in the development of our new Domino-based computing environment, Domino Delta."],
  [49.3, "I built the PDF Bundler, the first Python application released there."],
  [54, "Six to eight programming teams now use it, and it turns a day of Adobe work into a few hours."],
  [62.6, "I also work on synthetic data, with an R package that generates thirty-five SDTM domains, and on an agentic framework for writing and checking specifications."],
  [73.3, "I completed an MSc in AI and Machine Learning here in Barcelona, and I present at PHUSE regularly."],
  [81, "In 2023 I received the Best Presenter award."],
  [84.4, "What connects all of this is that I like to take a real pain point in clinical development and turn it into a validated, reliable tool that people actually use."],
]

export const NOVARTIS_02_WHY_ROLE: [number, string][] = [
  [0, "Q: Why is this role interesting for you?"],
  [3, "Three reasons."],
  [3.9, "First, it's exactly where my last few years have been: making a Domino compute environment useful for real teams, and moving tools from prototype to validated production."],
  [15.4, "Second, it's about enablement, not only building."],
  [18.4, "The hardest part is never the model."],
  [21.4, "It's adoption, validation and trust in a GxP setting, and that's what I enjoy solving."],
  [27.9, "Third, I want a real mandate to build with a small group of motivated people and deliver AI solutions that are economical, reliable and respect privacy, for example developing without real patient data."],
  [42, "Novartis has the scale and the Barcelona hub to do that properly, and I'd like to help shape it."],
]

export const NOVARTIS_03_WHY_MOVE: [number, string][] = [
  [0, "Q: Why are you looking to move?"],
  [3, "I've had good years at UCB and I've built things I'm proud of."],
  [8.6, "But my work on tools and AI has grown faster than the formal mandate around it."],
  [15.4, "I'm looking for a role where enabling AI and delivering it is the actual job, not something done alongside submissions."],
  [24, "Novartis has made that a real function, and that's what attracts me."],
]

export const NOVARTIS_04_PRESSURE: [number, string][] = [
  [0, "Q: Tell me about a time you had to handle a difficult situation."],
  [3, "Situation: I led the US and Japanese PMDA submissions for an epilepsy compound, coordinating fifteen programmers, and we got dossier questions from the health authority with tight deadlines."],
  [15, "[FILL: what made it hard, e.g. timeline, number of questions, unexpected requests]"],
  [23, "Task: I was responsible for getting correct, consistent answers out on time without breaking what we had already submitted."],
  [31.1, "Action: [FILL: e.g. how you triaged the questions, split work across the team, set up QC, communicated with statistics and regulatory]"],
  [39.6, "Result: [FILL: e.g. delivered on time, accepted without further rounds]."],
  [48.4, "What I took from it: under pressure, a clear structure and early QC save more time than working faster."],
]

export const NOVARTIS_05_PROBLEM: [number, string][] = [
  [0, "Q: Give an example of a problem you solved."],
  [3, "Situation: bundling large listing packages for submission in Adobe took about a full day and wasn't reliable."],
  [10.3, "Task: replace it with something faster, in a validated environment, on a brand-new platform."],
  [16.3, "Action: I built the PDF Bundler in Python as the first application released on Domino Delta and wrote the validation test scripts myself."],
  [26.1, "To get adoption, [FILL: how you got teams to trust and use it, e.g. demos, early adopters, support]."],
  [35.9, "We're now merging the Citrix GUI and a Dash web app into one code base, and I'm building an automated testing framework."],
  [45.3, "Result: six to eight programming teams use it, and a big bundle takes a few hours instead of a day."],
  [53.9, "The lesson: in a regulated environment, validation and trust drive adoption as much as the features do."],
]

export const NOVARTIS_06_CREATIVE: [number, string][] = [
  [0, "Q: Tell me about a time you had to be creative."],
  [3, "We received vendor deliveries where we didn't have the underlying data, only the output PDFs, but we still had to check what had changed between deliveries."],
  [14.1, "Instead of comparing by hand, I built a PDF comparison tool that compares deliveries directly from the documents."],
  [21.9, "[FILL: impact, e.g. time saved, issues caught]."],
  [30.3, "My approach is to fix the underlying problem once in a tool, so the team doesn't have to keep working around it."],
]

export const NOVARTIS_07_LEADERSHIP: [number, string][] = [
  [0, "Q: Tell me about your leadership experience."],
  [3, "I haven't had formal direct reports, because UCB's programming track uses Principal grades rather than director titles."],
  [10.3, "But I've led through influence in a matrix for years."],
  [14.6, "I led fifteen programmers through the US and PMDA submissions."],
  [18.9, "On the agentic framework I work with two programmers and a team of ML engineers."],
  [25.3, "And as an SME for Domino Delta, I help bring other roles along with new technology."],
  [32.1, "[FILL: one concrete example of motivating or developing someone]."],
  [40.6, "In a matrix, you lead by making the goal clear, removing blockers, and making people's work visible."],
  [47.9, "That's the leadership I'd bring, and I'm ready to take on formal people management."],
]

export const NOVARTIS_08_SETBACK: [number, string][] = [
  [0, "Q: Tell me about a time something didn't work out."],
  [3, "On the agentic framework I designed a knowledge-graph blueprint: LLMs extract information into a graph, and a second model checks it."],
  [12, "Some of the infrastructure I wanted, such as MCP, wasn't available at UCB, and I couldn't present the blueprint outside my team."],
  [21.4, "So I [FILL: how you adapted, e.g. scoped it down, built a spec-writing agent plus a checking agent within the constraints]."],
  [30.7, "What I learned is to design for the environment you actually have and show value early, and the mandate follows."],
]

export const NOVARTIS_09_WEAKNESS: [number, string][] = [
  [0, "Q: What's a weakness of yours?"],
  [3, "Of my three languages, R is the weakest."],
  [6.4, "SAS is my strongest after fourteen years, and I've used Python for five."],
  [12, "I'm addressing it in practice: I'm building a synthetic SDTM R package with a small team, with tests, and we're preparing an open-source release."],
]

export const NOVARTIS_10_SALARY: [number, string][] = [
  [0, "Q: What are your salary expectations?"],
  [3, "[FILL: your range]."],
  [7.4, "For me this is mainly about the role and the mandate, and I'm flexible within a fair range for the level."],
]

export const NOVARTIS_11_QUESTIONS: [number, string][] = [
  [0, "Q: Do you have any questions for us?"],
  [3, "What does success look like in this role after the first six to twelve months?"],
  [10.9, "How is AI enablement split today between the SCE / Domino platform team and the business teams?"],
  [19.7, "How do you handle validation and GxP for AI tools moving into production?"],
  [26.8, "What size of team would this role lead or work with, and what's the mandate for building versus buying?"],
]

/**
 * Finished reels were taken off the tab on 2026-11-22 (his ask): the isometric 5-hold and 3-round programmes and
 * intros, the wall-sit English intro/demo, BePal reel 1 (HU/EN). Their definitions stay in this file; add a line back
 * here to show one again.
 */
export function reelPrograms(lang: Lang = 'hu'): Program[] {
  return [
    silentReel("reel-novartis-01-intro", "Novartis interview – practice · 1. Introduce yourself", 100, NOVARTIS_01_INTRO),
    cueWordsCard("reel-novartis-01-intro-cues", "Novartis interview – practice · 1. Introduce yourself — cue words", 90, "Q: Tell me about yourself.", ["15+ yrs: Quintiles, Grünenthal, UCB", "FDA + PMDA submissions, Japanese paediatric now", "Domino Delta SME, PDF Bundler", "Synthetic SDTM, agentic specs", "MSc AI, PHUSE award, pain point → tool"]),
    silentReel("reel-novartis-02-why-role", "Novartis interview – practice · 2. Why this position?", 63, NOVARTIS_02_WHY_ROLE),
    cueWordsCard("reel-novartis-02-why-role-cues", "Novartis interview – practice · 2. Why this position? — cue words", 60, "Q: Why is this role interesting for you?", ["1. Domino, prototype → production", "2. Enablement: adoption, validation, trust", "3. Mandate, small team, economical, private", "Novartis scale + Barcelona hub"]),
    silentReel("reel-novartis-03-why-move", "Novartis interview – practice · 3. Why Novartis / why leave UCB?", 48, NOVARTIS_03_WHY_MOVE),
    cueWordsCard("reel-novartis-03-why-move-cues", "Novartis interview – practice · 3. Why Novartis / why leave UCB? — cue words", 45, "Q: Why are you looking to move?", ["Good years, proud of the tools", "Work outgrew the mandate", "AI enablement as the actual job", "Novartis made it a function"]),
    silentReel("reel-novartis-04-pressure", "Novartis interview – practice · 4. Difficult situation: submission under pressure", 123, NOVARTIS_04_PRESSURE),
    cueWordsCard("reel-novartis-04-pressure-cues", "Novartis interview – practice · 4. Difficult situation: submission under pressure — cue words", 120, "Q: Tell me about a time you had to handle a difficult situation.", ["S: epilepsy, US + PMDA, 15 programmers", "T: correct, consistent, on time", "A: triage, split, QC, communicate", "R: on time; structure + early QC"]),
    silentReel("reel-novartis-05-problem", "Novartis interview – practice · 5. Difficult problem: changing an established process", 123, NOVARTIS_05_PROBLEM),
    cueWordsCard("reel-novartis-05-problem-cues", "Novartis interview – practice · 5. Difficult problem: changing an established process — cue words", 120, "Q: Give an example of a problem you solved.", ["S: Adobe bundling, a full day", "A: PDF Bundler, first on Domino Delta", "Own validation scripts, adoption", "Citrix + Dash merge, test framework", "R: 6–8 teams, hours not a day"]),
    silentReel("reel-novartis-06-creative", "Novartis interview – practice · 6. Problem without the usual tools", 78, NOVARTIS_06_CREATIVE),
    cueWordsCard("reel-novartis-06-creative-cues", "Novartis interview – practice · 6. Problem without the usual tools — cue words", 75, "Q: Tell me about a time you had to be creative.", ["Vendor deliveries: only PDFs", "What changed between deliveries?", "PDF comparison tool", "Fix it once in a tool"]),
    silentReel("reel-novartis-07-leadership", "Novartis interview – practice · 7. Leading without line management", 93, NOVARTIS_07_LEADERSHIP),
    cueWordsCard("reel-novartis-07-leadership-cues", "Novartis interview – practice · 7. Leading without line management — cue words", 90, "Q: Tell me about your leadership experience.", ["No direct reports: Principal track", "15 programmers, US + PMDA", "Agentic: 2 programmers + ML team", "Clear goal, remove blockers, visible work", "Ready for people management"]),
    silentReel("reel-novartis-08-setback", "Novartis interview – practice · 8. Setback / when it didn't go your way", 78, NOVARTIS_08_SETBACK),
    cueWordsCard("reel-novartis-08-setback-cues", "Novartis interview – practice · 8. Setback / when it didn't go your way — cue words", 75, "Q: Tell me about a time something didn't work out.", ["Knowledge-graph blueprint", "No MCP, no wider audience", "Adapted within constraints", "Design for what you have, show value early"]),
    silentReel("reel-novartis-09-weakness", "Novartis interview – practice · 9. Weakness", 48, NOVARTIS_09_WEAKNESS),
    cueWordsCard("reel-novartis-09-weakness-cues", "Novartis interview – practice · 9. Weakness — cue words", 45, "Q: What's a weakness of yours?", ["R is the weakest", "SAS 14 yrs, Python 5", "Synthetic SDTM R package, tests", "Open-source release"]),
    silentReel("reel-novartis-10-salary", "Novartis interview – practice · 10. Salary expectations", 33, NOVARTIS_10_SALARY),
    cueWordsCard("reel-novartis-10-salary-cues", "Novartis interview – practice · 10. Salary expectations — cue words", 30, "Q: What are your salary expectations?", ["[FILL: your range]", "Role and mandate first", "Flexible, fair for the level"]),
    silentReel("reel-novartis-11-questions", "Novartis interview – practice · 11. Questions to ask them", 63, NOVARTIS_11_QUESTIONS),
    cueWordsCard("reel-novartis-11-questions-cues", "Novartis interview – practice · 11. Questions to ask them — cue words", 60, "Q: Do you have any questions for us?", ["Success after 6–12 months?", "AI enablement: SCE/Domino vs business?", "Validation + GxP for AI tools?", "Team size, build vs buy?"]),
    taiChiMorning(lang),
    bodyWaveRetake(),
    reelProgram('reel-tai-chi-intro-en', 'Morning tai chi — intro (English)', 92, TAI_CHI_INTRO_EN),
    wallSit(lang),
    interval12(lang),
    reelProgram('reel-interval-intro-hu', 'Intervall edzés — bevezető (magyar)', 96, INTERVAL_INTRO_HU),
    reelProgram('reel-interval-intro-en', 'Interval workout — intro (English)', 91, INTERVAL_INTRO_EN),
    reelProgram('reel-series3-intro-hu', 'Keringésfokozó 3 — bevezető (magyar)', 119, SERIES3_INTRO_HU),
    reelProgram('reel-series3-intro-en', 'Circulation Booster 3 — intro (English)', 106, SERIES3_INTRO_EN),
  ]
}

/** Reels live on their own tab, not in the program list. */
export function isReel(program: Program): boolean {
  return program.id.startsWith('reel-')
}
