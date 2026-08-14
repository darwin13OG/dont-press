import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'rebelde',
    title: 'Rebelde',
    description: 'Presionaste el botón por primera vez a pesar del cartel.',
    icon: 'MousePointerClick',
    unlocked: false,
    category: 'clicks'
  },
  {
    id: 'persistente',
    title: 'Persistente',
    description: 'Alcanzaste 10 clics. ¿No tienes nada mejor que hacer?',
    icon: 'Flame',
    unlocked: false,
    category: 'clicks'
  },
  {
    id: 'bravucon',
    title: 'Bravucón de Botones',
    description: 'Llegaste a 25 clics y el botón está comenzando a sudar.',
    icon: 'Zap',
    unlocked: false,
    category: 'clicks'
  },
  {
    id: 'paciencia_hierro',
    title: 'Paciencia de Hierro',
    description: 'Alcanzaste 50 clics. ¡El botón ha colapsado emocionalmente!',
    icon: 'ShieldAlert',
    unlocked: false,
    category: 'clicks'
  },
  {
    id: 'ninjas_reflejos',
    title: 'Reflejos de Ninja',
    description: 'Atrapaste al botón 3 veces mientras intentaba esquivarte.',
    icon: 'Wind',
    unlocked: false,
    category: 'minigame'
  },
  {
    id: 'detector_ilusiones',
    title: 'Cazador de Señuelos',
    description: 'Hiciste clic en el botón verdadero entre una plaga de clones.',
    icon: 'Eye',
    unlocked: false,
    category: 'minigame'
  },
  {
    id: 'victima_falsa',
    title: 'Caíste en la Trampa',
    description: 'Le diste clic a un botón falso señuelo. El botón se burló de ti.',
    icon: 'Skull',
    unlocked: false,
    category: 'secret',
    secret: true
  },
  {
    id: 'hackerman',
    title: 'Hackerman',
    description: 'Superaste la alerta falsa de autodestrucción del sistema.',
    icon: 'Terminal',
    unlocked: false,
    category: 'minigame'
  },
  {
    id: 'zen_master',
    title: 'Maestro Zen',
    description: 'Mantuviste el botón presionado durante 5 segundos continuos sin soltar.',
    icon: 'Timer',
    unlocked: false,
    category: 'patience'
  },
  {
    id: 'no_muevas_cursor',
    title: 'Estatua Humana',
    description: 'Completaste la prueba de no mover el cursor.',
    icon: 'PauseCircle',
    unlocked: false,
    category: 'patience'
  },
  {
    id: 'soberano_matrix',
    title: 'Soberano de Matrix',
    description: 'Sobreviviste a la pantalla azul falsa (BSoD) y al CAPTCHA.',
    icon: 'Binary',
    unlocked: false,
    category: 'secret',
    secret: true
  },
  {
    id: 'mudo_voluntario',
    title: 'Silencio Por Favor',
    description: 'Desactivaste y reactivaste el sonido porque el botón gritaba mucho.',
    icon: 'VolumeX',
    unlocked: false,
    category: 'secret',
    secret: true
  },
  {
    id: 'conector_ia',
    title: 'Sarcasmo Artificial',
    description: 'Activaste el Modo Narrador IA con Gemini.',
    icon: 'Sparkles',
    unlocked: false,
    category: 'secret'
  },
  {
    id: 'de_cabeza',
    title: 'Perspectiva Invertida',
    description: 'Presionaste el botón mientras la pantalla estaba dada vuelta.',
    icon: 'RotateCcw',
    unlocked: false,
    category: 'secret',
    secret: true
  },
  {
    id: 'centenario',
    title: '100 Clics Imparables',
    description: '100 clics... Definitivamente esto es obsesión.',
    icon: 'Trophy',
    unlocked: false,
    category: 'clicks'
  },
  {
    id: 'domador_gravedad',
    title: 'Leyes de la Física',
    description: 'Lanzaste al botón por los aires en el modo Gravedad.',
    icon: 'Move',
    unlocked: false,
    category: 'minigame'
  }
];
