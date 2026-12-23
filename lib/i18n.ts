export type Lang = 'en' | 'es' | 'hu'

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'hu', label: 'Magyar' },
]

export type Dict = {
  appName: string
  tagline: string
  navRun: string
  navPrograms: string
  navReels: string
  reelsTitle: string
  reelsIntro: string
  navCues: string

  ready: string
  start: string
  pause: string
  resume: string
  reset: string
  back: string
  forward: string
  sessionComplete: string
  roundOf: (round: number, total: number) => string
  leftInSession: (clock: string) => string
  upNext: (name: string) => string
  nothingNext: string
  labelNow: string
  labelNext: string
  noteLabel: string
  countdownPips: string
  countingDown: string
  getReady: string
  breatheIn: string
  breatheOut: string
  noseBreathing: string
  interrupted: string
  totalLength: (clock: string) => string

  cuesTitle: string
  cuesIntro: string
  cuePips: string
  cuePipsMeaning: string
  cueWork: string
  cueWorkMeaning: string
  cueRest: string
  cueRestMeaning: string
  cueDone: string
  cueDoneMeaning: string
  play: string
  cuesNote: string

  programsTitle: string
  programsIntro: string
  use: string
  duplicate: string
  edit: string
  del: string
  share: string
  linkCopied: string
  copyFailed: string
  newProgram: string
  programName: string
  prepSeconds: string
  repeatRounds: string
  addRound: string
  addBlock: string
  blockName: string
  seconds: string
  kind: string
  kindWork: string
  kindRest: string
  save: string
  cancel: string
  removeRound: string
  removeBlock: string
  roundLabel: (n: number) => string
  importedProgram: string
  deleteConfirm: (name: string) => string

  exportTitle: string
  exportIntro: string
  exportButton: string
  exportRendering: string
  exportSaved: (clock: string) => string
  exportFailed: string
  leadInLabel: string

  exampleSimple: string
  exampleCircuit: string
  exampleChair: string
  exampleKettlebell: string
  exampleArmsChest: string
  blockSwing: string
  blockThrusters: string
  blockPushUpPullThrough: string
  blockRowLeft: string
  blockRowRight: string
  blockBicepCurl: string
  blockRunningOnSpot: string
  blockPunches: string
  blockShoulderPress: string
  blockBridge: string
  blockMarching: string
  blockWallSit: string
  blockChestOpener: string
  blockBreak: string
  blockExercise: string
  blockSitToStand: string
  blockArmCircles: string
  blockAnkleRaises: string
  exampleArms200: string
  blockCurlToPress: string
  blockOverheadExtension: string
  blockHalo: string
  blockCrushPushUp: string
  blockLongRest: string
  note10Reps: string
  exampleKettlebellFull: string
  blockDeadlift: string
  blockPushUp: string
  noteBellOnHips: string
  exampleCardio: string
  blockMountainClimbers: string
  blockSquat: string
  blockPlank: string
  exampleWeightsCardio: string
  blockPushPress: string
  blockRenegadeRow: string
  blockRussianTwist: string
  exampleHiit3: string
  blockSwingLeft: string
  blockSwingRight: string
  blockPullUp: string
  exampleHiit4: string
  blockJumpingJacks: string
  blockBurpee: string
  blockChestPress: string
  exampleWeightsCardio2: string
  blockStepUp: string
  exampleQigong: string
  blockLymphaticHops: string
  blockBodyWaves: string
  blockTrunkTwists: string
  blockArmSwings: string
  blockDeadArms: string
  blockGolfSwings: string
  blockWindmills: string
  blockBalletSquats: string
  blockHorseStance: string
  blockChange: string
  exampleKettlebell7: string
  blockUprightRow: string
  blockClean: string
  blockCrushPress: string
  blockAroundTheWorld: string
  blockTrident: string
  blockLegPassOver: string
  blockSwings: string
  roundCircuit: string
  roundWarmUp: string
}

const en: Dict = {
  appName: 'Cue Timer',
  tagline:
    'Three short pips count you into every change, then one long tone marks it. You never need to look at the screen.',
  navRun: 'Run',
  navPrograms: 'Programs',
  navReels: 'Reels',
  reelsTitle: 'Reels',
  reelsIntro: 'Short marketing videos: pick one and read the lines from the prompter.',
  navCues: 'Cue key',

  ready: 'Ready when you are',
  start: 'Start',
  pause: 'Pause',
  resume: 'Resume',
  reset: 'Reset',
  back: '◀ Back',
  forward: 'Forward ▶',
  sessionComplete: 'Session complete',
  roundOf: (round, total) => `Round ${round} of ${total}`,
  leftInSession: (clock) => `${clock} left in the session`,
  upNext: (name) => `Next: ${name}`,
  nothingNext: 'Last block',
  labelNow: 'Now',
  labelNext: 'Next',
  noteLabel: 'Instruction / easier variant',
  countdownPips: 'countdown pips',
  countingDown: 'counting down',
  getReady: 'Get ready',
  breatheIn: 'Breathe in',
  breatheOut: 'Breathe out',
  noseBreathing: 'Nose breathing',
  interrupted:
    'The audio was interrupted, so the timer is paused here. Press resume to carry on.',
  totalLength: (clock) => `${clock} total`,

  cuesTitle: 'The cues',
  cuesIntro:
    'Every change is announced by sound before it happens. The pitch tells you what changed, so you can keep your eyes off the screen.',
  cuePips: 'Three short pips',
  cuePipsMeaning: 'Three, two, one — get into position, a change is coming',
  cueWork: 'One long high tone',
  cueWorkMeaning: 'Start exercising now',
  cueRest: 'One long low tone',
  cueRestMeaning: 'Stop — your break starts now',
  cueDone: 'One rising tone',
  cueDoneMeaning: 'The session is finished',
  play: 'Play',
  cuesNote:
    'Worth playing these once at the top of a video so everyone knows the code before they start.',

  programsTitle: 'Programs',
  programsIntro: 'Pick a session, or build one from named blocks.',
  use: 'Use',
  duplicate: 'Duplicate',
  edit: 'Edit',
  del: 'Delete',
  share: 'Copy share link',
  linkCopied: 'Link copied — anyone opening it gets this program.',
  copyFailed: 'Could not copy automatically. The link is in the address bar.',
  newProgram: 'New program',
  programName: 'Program name',
  prepSeconds: 'Get ready (sec)',
  repeatRounds: 'Repeat the circuit',
  addRound: 'Add a round',
  addBlock: 'Add a block',
  blockName: 'Block name',
  seconds: 'Seconds',
  kind: 'Type',
  kindWork: 'Exercise',
  kindRest: 'Break',
  save: 'Save',
  cancel: 'Cancel',
  removeRound: 'Remove round',
  removeBlock: 'Remove block',
  roundLabel: (n) => `Round ${n}`,
  importedProgram: 'Program loaded from a shared link.',
  deleteConfirm: (name) => `Delete “${name}”?`,

  exportTitle: 'For video production',
  exportIntro:
    'A silent audio file with only the cues on it, to sit under your footage on an editing timeline.',
  exportButton: 'Download the cue track as WAV',
  exportRendering: 'Rendering…',
  exportSaved: (clock) => `Saved — ${clock} of audio.`,
  exportFailed: 'The render failed here. Try again in a normal browser tab.',
  leadInLabel: 'Add 2 seconds of silence before the first tone',

  exampleSimple: 'Simple intervals',
  exampleCircuit: 'Blood pressure circuit',
  exampleChair: 'Chair-based warm-up',
  exampleKettlebell: 'Simple kettlebell workout',
  exampleArmsChest: 'Kettlebell workout with cardio',
  blockSwing: 'Swing',
  blockThrusters: 'Thrusters',
  blockPushUpPullThrough: 'Push-up + pull-through',
  blockRowLeft: 'Row, left',
  blockRowRight: 'Row, right',
  blockBicepCurl: 'Biceps curl',
  blockRunningOnSpot: 'Running on the spot',
  blockPunches: 'Punches',
  blockShoulderPress: 'Shoulder press',
  blockBridge: 'Glute bridge',
  blockMarching: 'Marching on the spot',
  blockWallSit: 'Wall sit',
  blockChestOpener: 'Chest opener',
  blockBreak: 'Break',
  blockExercise: 'Exercise',
  blockSitToStand: 'Sit to stand',
  blockArmCircles: 'Arm circles',
  blockAnkleRaises: 'Ankle raises',
  exampleArms200: '200-rep arm workout',
  blockCurlToPress: 'Curl to press',
  blockOverheadExtension: 'Overhead extension',
  blockHalo: 'Halo',
  blockCrushPushUp: 'Crush push-up',
  blockLongRest: 'Long rest',
  note10Reps: '10 reps',
  exampleKettlebellFull: 'Full-body kettlebell, 35 min',
  blockDeadlift: 'Deadlift',
  blockPushUp: 'Push-up',
  noteBellOnHips: 'Bell resting on your hips',
  exampleCardio: 'Cardio circuit, 30 min',
  blockMountainClimbers: 'Mountain climbers',
  blockSquat: 'Squats',
  blockPlank: 'Plank',
  exampleWeightsCardio: 'Weights and cardio, 36 min',
  blockPushPress: 'Push press',
  blockRenegadeRow: 'Renegade row',
  blockRussianTwist: 'Russian twist',
  exampleHiit3: 'HIIT 3',
  blockSwingLeft: 'One-arm swing, left',
  blockSwingRight: 'One-arm swing, right',
  blockPullUp: 'Pull-up',
  exampleHiit4: 'HIIT 4',
  blockJumpingJacks: 'Jumping jacks',
  blockBurpee: 'Burpee',
  blockChestPress: 'Chest press',
  exampleWeightsCardio2: 'Weights and cardio 2, 36 min',
  blockStepUp: 'Step-ups',
  exampleQigong: 'Qigong morning warm-up, 12 min',
  blockLymphaticHops: 'Lymphatic hops',
  blockBodyWaves: 'Body waves',
  blockTrunkTwists: 'Trunk twists',
  blockArmSwings: 'Arm swings',
  blockDeadArms: 'Dead arms',
  blockGolfSwings: 'Golf swings',
  blockWindmills: 'Windmills',
  blockBalletSquats: 'Ballet squats',
  blockHorseStance: 'Horse stance',
  blockChange: 'Change',
  exampleKettlebell7: 'Kettlebell, 8 moves, 41 min',
  blockUprightRow: 'Upright rows',
  blockClean: 'Cleans',
  blockCrushPress: 'Crush press',
  blockAroundTheWorld: 'Around the world',
  blockTrident: 'Tridents',
  blockLegPassOver: 'Leg passes over bell',
  blockSwings: 'Swings',
  roundCircuit: 'Circuit',
  roundWarmUp: 'Warm-up',
}

const es: Dict = {
  appName: 'Cue Timer',
  tagline:
    'Tres pitidos cortos te cuentan cada cambio y un tono largo lo marca. No hace falta mirar la pantalla.',
  navRun: 'Sesión',
  navPrograms: 'Programas',
  navReels: 'Reels',
  reelsTitle: 'Reels',
  reelsIntro: 'Vídeos cortos de marketing: elige uno y lee las frases en el apuntador.',
  navCues: 'Guía de señales',

  ready: 'Cuando quieras',
  start: 'Empezar',
  pause: 'Pausa',
  resume: 'Continuar',
  reset: 'Reiniciar',
  back: '◀ Atrás',
  forward: 'Adelante ▶',
  sessionComplete: 'Sesión terminada',
  roundOf: (round, total) => `Ronda ${round} de ${total}`,
  leftInSession: (clock) => `Quedan ${clock} de sesión`,
  upNext: (name) => `Siguiente: ${name}`,
  nothingNext: 'Último bloque',
  labelNow: 'Ahora',
  labelNext: 'Siguiente',
  noteLabel: 'Indicación / variante fácil',
  countdownPips: 'pitidos de cuenta atrás',
  countingDown: 'contando atrás',
  getReady: 'Prepárate',
  breatheIn: 'Inspira',
  breatheOut: 'Suelta el aire',
  noseBreathing: 'Por la nariz',
  interrupted:
    'El audio se interrumpió, así que el temporizador está en pausa aquí. Pulsa continuar para seguir.',
  totalLength: (clock) => `${clock} en total`,

  cuesTitle: 'Las señales',
  cuesIntro:
    'Cada cambio se anuncia con sonido antes de ocurrir. El tono te dice qué ha cambiado, así no necesitas mirar la pantalla.',
  cuePips: 'Tres pitidos cortos',
  cuePipsMeaning: 'Tres, dos, uno — colócate, viene un cambio',
  cueWork: 'Un tono largo agudo',
  cueWorkMeaning: 'Empieza a hacer ejercicio ahora',
  cueRest: 'Un tono largo grave',
  cueRestMeaning: 'Para — empieza tu descanso',
  cueDone: 'Un tono ascendente',
  cueDoneMeaning: 'La sesión ha terminado',
  play: 'Escuchar',
  cuesNote:
    'Conviene reproducirlas al principio de un vídeo para que todos conozcan el código antes de empezar.',

  programsTitle: 'Programas',
  programsIntro: 'Elige una sesión o crea una con bloques con nombre.',
  use: 'Usar',
  duplicate: 'Duplicar',
  edit: 'Editar',
  del: 'Eliminar',
  share: 'Copiar enlace',
  linkCopied: 'Enlace copiado — quien lo abra tendrá este programa.',
  copyFailed: 'No se pudo copiar automáticamente. El enlace está en la barra de direcciones.',
  newProgram: 'Programa nuevo',
  programName: 'Nombre del programa',
  prepSeconds: 'Preparación (seg)',
  repeatRounds: 'Repetir el circuito',
  addRound: 'Añadir ronda',
  addBlock: 'Añadir bloque',
  blockName: 'Nombre del bloque',
  seconds: 'Segundos',
  kind: 'Tipo',
  kindWork: 'Ejercicio',
  kindRest: 'Descanso',
  save: 'Guardar',
  cancel: 'Cancelar',
  removeRound: 'Quitar ronda',
  removeBlock: 'Quitar bloque',
  roundLabel: (n) => `Ronda ${n}`,
  importedProgram: 'Programa cargado desde un enlace compartido.',
  deleteConfirm: (name) => `¿Eliminar «${name}»?`,

  exportTitle: 'Para producción de vídeo',
  exportIntro:
    'Un archivo de audio silencioso con solo las señales, para colocar bajo tus imágenes en la línea de tiempo de edición.',
  exportButton: 'Descargar la pista de señales en WAV',
  exportRendering: 'Renderizando…',
  exportSaved: (clock) => `Guardado — ${clock} de audio.`,
  exportFailed: 'El renderizado falló aquí. Inténtalo en una pestaña normal del navegador.',
  leadInLabel: 'Añadir 2 segundos de silencio antes del primer tono',

  exampleSimple: 'Intervalos simples',
  exampleCircuit: 'Circuito para la tensión',
  exampleChair: 'Calentamiento en silla',
  exampleKettlebell: 'Entrenamiento sencillo con kettlebell',
  exampleArmsChest: 'Entrenamiento con kettlebell y cardio',
  blockSwing: 'Swing',
  blockThrusters: 'Thrusters',
  blockPushUpPullThrough: 'Flexión con arrastre',
  blockRowLeft: 'Remo, izquierda',
  blockRowRight: 'Remo, derecha',
  blockBicepCurl: 'Curl de bíceps',
  blockRunningOnSpot: 'Carrera en el sitio',
  blockPunches: 'Puñetazos',
  blockShoulderPress: 'Press de hombros',
  blockBridge: 'Puente de glúteos',
  blockMarching: 'Marcha en el sitio',
  blockWallSit: 'Sentadilla isométrica en pared',
  blockChestOpener: 'Apertura de pecho',
  blockBreak: 'Descanso',
  blockExercise: 'Ejercicio',
  blockSitToStand: 'Levantarse y sentarse',
  blockArmCircles: 'Círculos de brazos',
  blockAnkleRaises: 'Elevación de talones',
  exampleArms200: 'Brazos: 200 repeticiones',
  blockCurlToPress: 'Curl con press',
  blockOverheadExtension: 'Extensión sobre la cabeza',
  blockHalo: 'Halo',
  blockCrushPushUp: 'Flexiones sobre la kettlebell',
  blockLongRest: 'Descanso largo',
  note10Reps: '10 repeticiones',
  exampleKettlebellFull: 'Kettlebell cuerpo entero, 35 min',
  blockDeadlift: 'Peso muerto',
  blockPushUp: 'Flexiones',
  noteBellOnHips: 'Kettlebell apoyada en la cadera',
  exampleCardio: 'Circuito cardio, 30 min',
  blockMountainClimbers: 'Escaladores',
  blockSquat: 'Sentadillas',
  blockPlank: 'Plancha',
  exampleWeightsCardio: 'Pesas y cardio, 36 min',
  blockPushPress: 'Push press',
  blockRenegadeRow: 'Remo renegado',
  blockRussianTwist: 'Giro ruso',
  exampleHiit3: 'HIIT 3',
  blockSwingLeft: 'Swing a una mano, izquierda',
  blockSwingRight: 'Swing a una mano, derecha',
  blockPullUp: 'Dominada',
  exampleHiit4: 'HIIT 4',
  blockJumpingJacks: 'Saltos de tijera',
  blockBurpee: 'Burpee',
  blockChestPress: 'Press de pecho',
  exampleWeightsCardio2: 'Pesas y cardio 2, 36 min',
  blockStepUp: 'Subidas al escalón',
  exampleQigong: 'Calentamiento matutino qigong, 12 min',
  blockLymphaticHops: 'Saltitos linfáticos',
  blockBodyWaves: 'Ondas corporales',
  blockTrunkTwists: 'Giros de tronco',
  blockArmSwings: 'Balanceo de brazos',
  blockDeadArms: 'Brazos sueltos',
  blockGolfSwings: 'Swing de golf',
  blockWindmills: 'Molinos',
  blockBalletSquats: 'Sentadillas de ballet',
  blockHorseStance: 'Postura del caballo',
  blockChange: 'Cambio',
  exampleKettlebell7: 'Kettlebell, 8 ejercicios, 41 min',
  blockUprightRow: 'Upright rows',
  blockClean: 'Cleans',
  blockCrushPress: 'Crush press',
  blockAroundTheWorld: 'Around the world',
  blockTrident: 'Tridents',
  blockLegPassOver: 'Leg passes over bell',
  blockSwings: 'Swings',
  roundCircuit: 'Circuito',
  roundWarmUp: 'Calentamiento',
}

const hu: Dict = {
  appName: 'Cue Timer',
  tagline:
    'Három rövid csipogás számol be minden váltást, majd egy hosszú hang jelzi. Nem kell a képernyőt nézned.',
  navRun: 'Edzés',
  navPrograms: 'Programok',
  navReels: 'Reels',
  reelsTitle: 'Reels',
  reelsIntro: 'Rövid marketingvideók: válassz egyet, és olvasd fel a sorokat a súgóról.',
  navCues: 'Hangjelzések',

  ready: 'Kezdheted, amikor készen állsz',
  start: 'Indítás',
  pause: 'Szünet',
  resume: 'Folytatás',
  reset: 'Alaphelyzet',
  back: '◀ Vissza',
  forward: 'Előre ▶',
  sessionComplete: 'Az edzés véget ért',
  roundOf: (round, total) => `${round}. kör a ${total}-ből`,
  leftInSession: (clock) => `Még ${clock} van hátra`,
  upNext: (name) => `Következik: ${name}`,
  nothingNext: 'Utolsó blokk',
  labelNow: 'Most',
  labelNext: 'Következik',
  noteLabel: 'Jelzés / könnyített változat',
  countdownPips: 'visszaszámláló csipogások',
  countingDown: 'visszaszámlálás',
  getReady: 'Készülj',
  breatheIn: 'Belégzés',
  breatheOut: 'Kifújás',
  noseBreathing: 'Orrlégzés',
  interrupted:
    'A hang megszakadt, ezért az időzítő itt megállt. Nyomd meg a folytatást.',
  totalLength: (clock) => `Összesen ${clock}`,

  cuesTitle: 'A hangjelzések',
  cuesIntro:
    'Minden váltást hang jelez, mielőtt bekövetkezne. A hangmagasság mondja meg, mi változott, így nem kell a képernyőt figyelned.',
  cuePips: 'Három rövid csipogás',
  cuePipsMeaning: 'Három, kettő, egy — vedd fel a pozíciót, jön a váltás',
  cueWork: 'Egy hosszú magas hang',
  cueWorkMeaning: 'Kezdd el a gyakorlatot',
  cueRest: 'Egy hosszú mély hang',
  cueRestMeaning: 'Állj meg — most jön a pihenő',
  cueDone: 'Egy emelkedő hang',
  cueDoneMeaning: 'Az edzés befejeződött',
  play: 'Lejátszás',
  cuesNote:
    'Érdemes ezeket egyszer lejátszani a videó elején, hogy mindenki ismerje a jelzéseket.',

  programsTitle: 'Programok',
  programsIntro: 'Válassz egy edzést, vagy állíts össze egyet elnevezett blokkokból.',
  use: 'Használom',
  duplicate: 'Másolat',
  edit: 'Szerkesztés',
  del: 'Törlés',
  share: 'Megosztó link másolása',
  linkCopied: 'Link másolva — aki megnyitja, megkapja ezt a programot.',
  copyFailed: 'Nem sikerült automatikusan másolni. A link a címsorban van.',
  newProgram: 'Új program',
  programName: 'Program neve',
  prepSeconds: 'Felkészülés (mp)',
  repeatRounds: 'A kör ismétlése',
  addRound: 'Kör hozzáadása',
  addBlock: 'Blokk hozzáadása',
  blockName: 'Blokk neve',
  seconds: 'Másodperc',
  kind: 'Típus',
  kindWork: 'Gyakorlat',
  kindRest: 'Pihenő',
  save: 'Mentés',
  cancel: 'Mégse',
  removeRound: 'Kör eltávolítása',
  removeBlock: 'Blokk eltávolítása',
  roundLabel: (n) => `${n}. kör`,
  importedProgram: 'A program megosztott linkről töltődött be.',
  deleteConfirm: (name) => `Törlöd ezt: „${name}”?`,

  exportTitle: 'Videókészítéshez',
  exportIntro:
    'Néma hangfájl, amelyen csak a jelzések hallhatók — a vágóidővonalon a felvétel alá helyezhető.',
  exportButton: 'Hangsáv letöltése WAV-ban',
  exportRendering: 'Renderelés…',
  exportSaved: (clock) => `Mentve — ${clock} hanganyag.`,
  exportFailed: 'A renderelés nem sikerült. Próbáld meg egy normál böngészőfülön.',
  leadInLabel: '2 másodperc csend az első hang előtt',

  exampleSimple: 'Egyszerű intervallumok',
  exampleCircuit: 'Vérnyomáscsökkentő kör',
  exampleChair: 'Széken végezhető bemelegítés',
  exampleKettlebell: 'Egyszerű kettlebell edzés',
  exampleArmsChest: 'Kettlebell edzés kardióval',
  blockSwing: 'Lendítés',
  blockThrusters: 'Thruster',
  blockPushUpPullThrough: 'Fekvőtámasz és áthúzás',
  blockRowLeft: 'Evezés, bal',
  blockRowRight: 'Evezés, jobb',
  blockBicepCurl: 'Bicepszhajlítás',
  blockRunningOnSpot: 'Helyben futás',
  blockPunches: 'Ütések',
  blockShoulderPress: 'Vállból nyomás',
  blockBridge: 'Csípőemelés',
  blockMarching: 'Helyben járás',
  blockWallSit: 'Fali ülés',
  blockChestOpener: 'Mellkasnyitás',
  blockBreak: 'Pihenő',
  blockExercise: 'Gyakorlat',
  blockSitToStand: 'Felállás és leülés',
  blockArmCircles: 'Karkörzés',
  blockAnkleRaises: 'Lábujjhegyre emelkedés',
  exampleArms200: 'Karedzés — 200 ismétlés',
  blockCurlToPress: 'Hajlítás és nyomás',
  blockOverheadExtension: 'Fej feletti tricepsznyújtás',
  blockHalo: 'Körzés a fej körül (halo)',
  blockCrushPushUp: 'Fekvőtámasz a kettlebellen',
  blockLongRest: 'Hosszú pihenő',
  note10Reps: '10 ismétlés',
  exampleKettlebellFull: 'Teljes test kettlebell, 35 perc',
  blockDeadlift: 'Felhúzás',
  blockPushUp: 'Fekvőtámasz',
  noteBellOnHips: 'Kettlebell a csípődön',
  exampleCardio: 'Kardió kör, 30 perc',
  blockMountainClimbers: 'Hegymászó',
  blockSquat: 'Guggolás',
  blockPlank: 'Plank',
  exampleWeightsCardio: 'Súlyzós kardió, 36 perc',
  blockPushPress: 'Lökőnyomás',
  blockRenegadeRow: 'Renegade evezés',
  blockRussianTwist: 'Orosz csavar',
  exampleHiit3: 'HIIT 3',
  blockSwingLeft: 'Egykezes lendítés, bal',
  blockSwingRight: 'Egykezes lendítés, jobb',
  blockPullUp: 'Húzódzkodás',
  exampleHiit4: 'HIIT 4',
  blockJumpingJacks: 'Terpeszugrás',
  blockBurpee: 'Burpee',
  blockChestPress: 'Mellnyomás',
  exampleWeightsCardio2: 'Súlyzós kardió 2, 36 perc',
  blockStepUp: 'Fellépés',
  exampleQigong: 'Reggeli qigong bemelegítés, 12 perc',
  blockLymphaticHops: 'Nyirokmozgató szökdelés',
  blockBodyWaves: 'Egész test hullám',
  blockTrunkTwists: 'Törzsfordítás',
  blockArmSwings: 'Karlendítés',
  blockDeadArms: 'Laza karok',
  blockGolfSwings: 'Golflendítés',
  blockWindmills: 'Szélmalom',
  blockBalletSquats: 'Balett guggolás',
  blockHorseStance: 'Lovaglóállás',
  blockChange: 'Váltás',
  exampleKettlebell7: 'Kettlebell, 8 gyakorlat, 41 perc',
  blockUprightRow: 'Upright rows',
  blockClean: 'Cleans',
  blockCrushPress: 'Crush press',
  blockAroundTheWorld: 'Around the world',
  blockTrident: 'Tridents',
  blockLegPassOver: 'Leg passes over bell',
  blockSwings: 'Swings',
  roundCircuit: 'Kör',
  roundWarmUp: 'Bemelegítés',
}

export const dictionaries: Record<Lang, Dict> = { en, es, hu }

export function detectLang(): Lang {
  if (typeof navigator === 'undefined') return 'en'
  for (const tag of navigator.languages ?? [navigator.language]) {
    const code = tag.slice(0, 2).toLowerCase()
    if (code === 'hu' || code === 'es' || code === 'en') return code
  }
  return 'en'
}
