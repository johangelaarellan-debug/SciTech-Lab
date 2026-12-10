import { BlitzCategory, BlitzQuestion, MemoryPairItem, WordSearchEntry } from '../types/scitech';

export const BLITZ_CATEGORY_LABELS: Record<BlitzCategory, string> = {
  cotidiano: 'Cotidiano',
  religioso: 'Religioso',
  filosofico: 'Filosófico',
  cientifico: 'Científico',
  riesgo: 'Riesgo Ético',
};

export const BLITZ_QUESTIONS: BlitzQuestion[] = [
  {
    id: 'b1',
    scenario: 'Comparar durante 30 días 2 grupos de cultivo con igual riego y distinta luz solar para medir crecimiento.',
    correctCategory: 'cientifico',
    explanation: 'Controla variables, mide resultados cuantitativos y permite verificar la hipótesis.',
  },
  {
    id: 'b2',
    scenario: 'Notar que el cielo se oscurece y el viento enfría, y deducir que pronto va a llover sin medir presión.',
    correctCategory: 'cotidiano',
    explanation: 'Se basa en experiencia diaria sensorial y práctica inmediata sin protocolo formal.',
  },
  {
    id: 'b3',
    scenario: 'Debatir con argumentos lógicos si una inteligencia artificial puede ser responsable moralmente.',
    correctCategory: 'filosofico',
    explanation: 'Explora fundamentos éticos y conceptuales mediante reflexión racional y lógica.',
  },
  {
    id: 'b4',
    scenario: 'Vender historiales de compras y teléfonos de clientes a terceros sin su consentimiento.',
    correctCategory: 'riesgo',
    explanation: 'Viola la privacidad de los datos y rompe el principio ético de consentimiento informado.',
  },
  {
    id: 'b5',
    scenario: 'Participar en una ceremonia espiritual agradeciendo por la cosecha según una tradición sagrada.',
    correctCategory: 'religioso',
    explanation: 'Se fundamenta en la fe, los valores sagrados y la creencia comunitaria.',
  },
  {
    id: 'b6',
    scenario: 'Aforar el medidor de agua de madrugada para comprobar si existe una fuga oculta en litros por hora.',
    correctCategory: 'cientifico',
    explanation: 'Recolecta evidencia objetiva y reproducible para diagnosticar un problema real.',
  },
  {
    id: 'b7',
    scenario: 'Instalar un software de monitoreo continuo de cámara y pantalla a empleados sin previo aviso.',
    correctCategory: 'riesgo',
    explanation: 'Genera vigilancia invasiva, deteriora la confianza y vulnera la ética laboral.',
  },
  {
    id: 'b8',
    scenario: 'Calcular el punto de ebullición del agua con sensor térmico calibrado a 2,600 metros de altitud.',
    correctCategory: 'cientifico',
    explanation: 'Utiliza instrumentación calibrada y observación sistemática bajo condiciones definidas.',
  },
];

// 8x8 deterministic grid with 6 core SciTech concepts (horizontal & vertical, verified coordinates)
// Row 0: C I E N C I A M
// Row 1: R A H O L A R E
// Row 2: I D I G I T A T
// Row 3: G A P L M S B O
// Row 4: O T O S O L A R
// Row 5: R O T E T I C A
// Row 6: E S E R P V X N
// Row 7: S I S T E M A D
// Wait - let's construct exact coordinates carefully!
// CIENCIA: row 0, col 0..6 (H) -> C I E N C I A
// METODO: col 7, row 0..5 (V) -> M E T O D O (row0 col7=M, row1 col7=E, row2 col7=T, row3 col7=O, row4 col7=D, row5 col7=O)
// RIGOR: col 0, row 1..5 (V) -> R I G O R (row1 col0=R, row2 col0=I, row3 col0=G, row4 col0=O, row5 col0=R)
// SOLAR: row 4, col 3..7? Wait row4 col7 is D! Let's put SOLAR at row 4, col 2..6 (H): S O L A R
// DATOS: col 1, row 2..6 (V)? Let's check: row2 col1=D, row3 col1=A, row4 col1=T, row5 col1=O, row6 col1=S -> DATOS!
// ETICA: row 5, col 2..6 (H): E T I C A
// ERP: row 6, col 3..5 (H): E R P

export const WORD_SEARCH_GRID: string[][] = [
  ['C', 'I', 'E', 'N', 'C', 'I', 'A', 'M'],
  ['R', 'L', 'U', 'Z', 'A', 'G', 'U', 'E'],
  ['I', 'D', 'A', 'T', 'E', 'C', 'N', 'T'],
  ['G', 'A', 'P', 'R', 'U', 'E', 'B', 'O'],
  ['O', 'T', 'S', 'O', 'L', 'A', 'R', 'D'],
  ['R', 'O', 'E', 'T', 'I', 'C', 'A', 'O'],
  ['B', 'S', 'I', 'E', 'R', 'P', 'L', 'N'],
  ['H', 'I', 'P', 'O', 'T', 'E', 'S', 'I'],
];

export const WORD_SEARCH_WORDS: WordSearchEntry[] = [
  {
    word: 'CIENCIA',
    topic: 'Módulo 1 · Conocimiento',
    definition: 'Conjunto sistemático de saberes verificables que explican fenómenos mediante observación y método.',
    row: 0,
    col: 0,
    dir: 'H',
  },
  {
    word: 'METODO',
    topic: 'Módulo 2 · Investigación',
    definition: 'Secuencia lógica (observación, hipótesis, análisis y conclusión) que garantiza rigor científico.',
    row: 0,
    col: 7,
    dir: 'V',
  },
  {
    word: 'RIGOR',
    topic: 'Módulo 2 · Ética',
    definition: 'Disciplina objetiva y reproducible que evita sesgos y valida cada etapa de un estudio.',
    row: 1,
    col: 0,
    dir: 'V',
  },
  {
    word: 'DATOS',
    topic: 'Módulo 2 y 4 · Análisis',
    definition: 'Registros cuantitativos o cualitativos recolectados para contrastar hipótesis y guiar decisiones.',
    row: 2,
    col: 1,
    dir: 'V',
  },
  {
    word: 'SOLAR',
    topic: 'Módulo 3 · Casa Eco IoT',
    definition: 'Energía renovable captada por paneles fotovoltaicos que reduce emisiones de CO₂ en el hogar.',
    row: 4,
    col: 2,
    dir: 'H',
  },
  {
    word: 'ETICA',
    topic: 'Módulo 2 y 4 · Responsabilidad',
    definition: 'Principio rector que protege la privacidad, el consentimiento informado y el bien común.',
    row: 5,
    col: 2,
    dir: 'H',
  },
  {
    word: 'ERP',
    topic: 'Módulo 4 · Gestión Empresarial',
    definition: 'Sistema de planificación que integra inventarios, ventas y finanzas en tiempo real.',
    row: 6,
    col: 3,
    dir: 'H',
  },
];

export const MEMORY_PAIRS: MemoryPairItem[] = [
  {
    id: 'photoelectric',
    concept: 'Efecto Fotoeléctrico (Einstein)',
    application: 'Paneles Solares Casa Eco',
    lesson: 'La física teórica de los fotones hizo posible convertir radiación solar en electricidad limpia.',
  },
  {
    id: 'hypothesis',
    concept: 'Hipótesis Falsable',
    application: 'Prueba A/B con Datos Reales',
    lesson: 'Toda hipótesis científica debe poder medirse y comprobarse frente a evidencia empírica.',
  },
  {
    id: 'rainwater',
    concept: 'Canales de Techo + Filtro',
    application: 'Riego y Limpieza Sostenible',
    lesson: 'Captar y filtrar agua lluvia disminuye la demanda de agua potable en usos domésticos.',
  },
  {
    id: 'erp',
    concept: 'Desorden en Inventarios',
    application: 'ERP en la Nube + Capacitación',
    lesson: 'La tecnología dura (software) solo triunfa cuando se une a tecnología blanda (equipo capacitado).',
  },
  {
    id: 'ethics',
    concept: 'Privacidad y Consentimiento',
    application: 'Analítica BI Anonimizada',
    lesson: 'La investigación y la empresa moderna requieren proteger los datos personales de los usuarios.',
  },
  {
    id: 'newton',
    concept: 'Leyes del Movimiento (Newton)',
    application: 'Ingeniería y Máquinas Clásicas',
    lesson: 'Comprender las leyes mecánicas permitió diseñar desde poleas hasta sistemas industriales.',
  },
];
