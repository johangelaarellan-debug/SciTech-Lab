import {
  BadgeDefinition,
  BusinessRound,
  ComparisonRow,
  EthicsCriterion,
  KnowledgeCardItem,
  ProjectScenario,
  TimelineEra,
} from '../types/scitech';

export const INSPIRATIONAL_QUOTES: { text: string; pillar: string }[] = [
  {
    text: 'La ciencia entiende, la investigación descubre, y la tecnología transforma nuestra realidad.',
    pillar: 'Propósito SciTech Lab',
  },
  {
    text: 'El conocimiento cotidiano observa el mundo; el método científico lo somete a prueba y evidencia.',
    pillar: 'Rigor Epistémico',
  },
  {
    text: 'Cada avance sostenible nace de medir con precisión, analizar sin sesgos y diseñar con ética.',
    pillar: 'Tecnología Responsable',
  },
  {
    text: 'Innovar en una organización no es solo comprar software: es alinear personas, datos y estrategia.',
    pillar: 'Gestión Inteligente',
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'epistemic_explorer',
    title: 'Explorador Epistémico',
    subtitle: 'Módulo 1 · Conocimiento y Ciencia',
    module: 'knowledge',
    requirement: 'Completa los 4 mini-quizzes de conocimiento y explora la línea de tiempo y el comparador.',
    accentColor: 'cyan',
  },
  {
    id: 'method_architect',
    title: 'Arquitecto del Método',
    subtitle: 'Módulo 2 · Método Científico',
    module: 'method',
    requirement: 'Finaliza un proyecto de 6 etapas y valida los 6 criterios del checklist de ética y rigor.',
    accentColor: 'emerald',
  },
  {
    id: 'eco_engineer',
    title: 'Ingeniero Eco-Sostenible',
    subtitle: 'Módulo 3 · Casa Eco-Friendly IoT',
    module: 'ecohouse',
    requirement: 'Alimenta al menos 4 dispositivos solares y alcanza 85% o más de eficiencia hídrica.',
    accentColor: 'emerald',
  },
  {
    id: 'ethical_strategist',
    title: 'Estratega Digital Ético',
    subtitle: 'Módulo 4 · Gestión Empresarial',
    module: 'business',
    requirement: 'Supera el caso empresarial con KPIs promedio ≥ 75% y riesgo ético ≤ 25%.',
    accentColor: 'amber',
  },
  {
    id: 'playful_master',
    title: 'Maestro Lúdico SciTech',
    subtitle: 'Módulo 5 · Juegos Interactivos',
    module: 'games',
    requirement: 'Completa al menos 2 retos educativos en la pestaña de Juegos Interactivos.',
    accentColor: 'cyan',
  },
];

export const KNOWLEDGE_CARDS: KnowledgeCardItem[] = [
  {
    id: 'cotidiano',
    title: 'Conocimiento Cotidiano',
    tagline: 'Empírico · Experiencias diarias',
    summary:
      'Surge de la observación directa, la costumbre y la práctica diaria sin necesidad de aplicar métodos formales ni experimentos controlados.',
    characteristics: [
      'Se transmite por experiencia personal o tradición familiar.',
      'Resuelve necesidades inmediatas de la vida diaria.',
      'Es asistemático: no busca leyes universales ni demostración estadística.',
    ],
    realExamples: [
      'Reconocer que el cielo gris y el viento frío anuncian lluvia próxima.',
      'Calcular el punto de cocción del arroz por el sonido y el aroma.',
      'Elegir la ruta con menos tráfico a cierta hora por experiencia previa.',
    ],
    accent: 'amber',
    quiz: {
      question: '¿Cuál de estas situaciones ilustra mejor el conocimiento cotidiano?',
      options: [
        {
          id: 'a',
          text: 'Saber que el pan está listo al notar su aroma tostado sin usar termómetro.',
          isCorrect: true,
          feedback: 'Correcto. Se apoya en la percepción sensorial y la práctica diaria, sin medición sistemática.',
        },
        {
          id: 'b',
          text: 'Medir la conductividad térmica de distintas harinas en un laboratorio.',
          isCorrect: false,
          feedback: 'Eso corresponde al conocimiento científico, porque controla variables y mide con rigor.',
        },
        {
          id: 'c',
          text: 'Debatir si la alimentación es un derecho moral universal.',
          isCorrect: false,
          feedback: 'Ese cuestionamiento ético pertenece al conocimiento filosófico.',
        },
      ],
    },
  },
  {
    id: 'religioso',
    title: 'Conocimiento Religioso',
    tagline: 'Dogmático · Fe y creencias',
    summary:
      'Se fundamenta en la fe, la revelación espiritual y textos o tradiciones sagradas aceptadas como verdades incuestionables dentro de una comunidad.',
    characteristics: [
      'No requiere comprobación empírica en laboratorio.',
      'Ofrece sentido existencial, moral y vínculo espiritual.',
      'Se sostiene en la confianza, la tradición y la autoridad sagrada.',
    ],
    realExamples: [
      'Explicar el origen del universo desde relatos sagrados de creación.',
      'Participar en rituales de gratitud por la cosecha como acto de fe.',
      'Practicar normas de conducta basadas en mandamientos espirituales.',
    ],
    accent: 'slate',
    quiz: {
      question: 'Identifica el ejemplo que representa el conocimiento religioso:',
      options: [
        {
          id: 'a',
          text: 'Calcular el ángulo de inclinación de un templo usando trigonometría.',
          isCorrect: false,
          feedback: 'El cálculo trigonométrico es conocimiento científico y matemático.',
        },
        {
          id: 'b',
          text: 'Aceptar por fe una promesa espiritual transmitida en escrituras sagradas.',
          isCorrect: true,
          feedback: 'Exacto. El conocimiento religioso se basa en la fe y no exige verificación experimental.',
        },
        {
          id: 'c',
          text: 'Aprender a encender leña seca porque ayer funcionó bien.',
          isCorrect: false,
          feedback: 'Eso es aprendizaje empírico del conocimiento cotidiano.',
        },
      ],
    },
  },
  {
    id: 'filosofico',
    title: 'Conocimiento Filosófico',
    tagline: 'Crítico · Reflexión y lógica',
    summary:
      'Indaga las causas últimas, la ética, el sentido de la existencia y los límites del propio saber humano mediante la razón y la argumentación lógica.',
    characteristics: [
      'Formula preguntas profundas más allá de lo observable.',
      'Usa la lógica, el análisis conceptual y el debate racional.',
      'Evalúa los fines éticos de la ciencia y la tecnología.',
    ],
    realExamples: [
      'Cuestionar qué límites éticos debe tener la inteligencia artificial autónoma.',
      'Analizar qué significa la justicia en una sociedad digital.',
      'Reflexionar sobre si podemos conocer la realidad de forma totalmente objetiva.',
    ],
    accent: 'cyan',
    quiz: {
      question: '¿Qué situación corresponde al conocimiento filosófico?',
      options: [
        {
          id: 'a',
          text: 'Programar un sensor de humedad para regar macetas.',
          isCorrect: false,
          feedback: 'Eso es aplicación tecnológica basada en ingeniería.',
        },
        {
          id: 'b',
          text: 'Analizar racionalmente si una máquina puede ser considerada responsable moralmente.',
          isCorrect: true,
          feedback: 'Correcto. Utiliza la reflexión lógica y ética sobre conceptos fundamentales.',
        },
        {
          id: 'c',
          text: 'Memorizar una oración tradicional antes de dormir.',
          isCorrect: false,
          feedback: 'Esa práctica corresponde al ámbito del conocimiento religioso.',
        },
      ],
    },
  },
  {
    id: 'cientifico',
    title: 'Conocimiento Científico',
    tagline: 'Verificable · Método y evidencia',
    summary:
      'Obtiene explicaciones sistemáticas, objetivas y comprobables sobre fenómenos naturales o sociales mediante observación, hipótesis, experimentación y análisis.',
    characteristics: [
      'Es metódico, reproducible y susceptible de refutación.',
      'Separa opiniones personales de datos medibles y verificables.',
      'Genera teorías y modelos que impulsan innovaciones tecnológicas.',
    ],
    realExamples: [
      'Comprobar mediante ensayo clínico doble ciego la eficacia de una vacuna.',
      'Medir cómo varía la generación de un panel solar según el ángulo de incidencia.',
      'Analizar datos de ventas de 12 meses para validar por qué cayó la demanda.',
    ],
    accent: 'emerald',
    quiz: {
      question: '¿Por qué el siguiente caso es conocimiento científico? "Se compararon 2 grupos de cultivo con igual riego y distinta luz durante 30 días".',
      options: [
        {
          id: 'a',
          text: 'Porque controla variables, mide resultados y permite que otros lo verifiquen.',
          isCorrect: true,
          feedback: 'Exacto. La reproducibilidad, el control experimental y la evidencia objetiva definen a la ciencia.',
        },
        {
          id: 'b',
          text: 'Porque el agricultor confía en que la luna llena ayuda siempre.',
          isCorrect: false,
          feedback: 'Una creencia no verificada pertenece al saber cotidiano o tradicional.',
        },
        {
          id: 'c',
          text: 'Porque no admite ninguna revisión ni cambio futuro.',
          isCorrect: false,
          feedback: 'Al contrario: la ciencia es autocorrectiva y siempre abierta a nueva evidencia.',
        },
      ],
    },
  },
];

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'paleolitico',
    period: '300,000 a.C.',
    title: 'Paleolítico: Supervivencia y Primeras Técnicas',
    keyFigures: 'Comunidades nómadas tempranas',
    scienceFocus: 'Observación empírica de ciclos solares, estaciones y propiedades de piedras y maderas.',
    researchFocus: 'Ensayo y error sistemático para perfeccionar filos, pigmentos y control del fuego.',
    techOutput: 'Dominio del fuego, herramientas líticas talladas y refugios portátiles.',
    impactSummary: 'La técnica precedió a la ciencia formal, multiplicando la capacidad humana de adaptación.',
  },
  {
    id: 'antigua',
    period: '3000 a.C. – 476 d.C.',
    title: 'Edad Antigua: Rueda, Cálculo y Astronomía',
    keyFigures: 'Civilizaciones de Mesopotamia, Egipto y Grecia (Euclides, Arquímedes)',
    scienceFocus: 'Nacimiento de la geometría, la astronomía de calendarios y la lógica deductiva.',
    researchFocus: 'Registro escrito de eclipses, crecidas de ríos y demostraciones matemáticas.',
    techOutput: 'La rueda, escritura cuneiforme, acueductos, poleas y tornillo de Arquímedes.',
    impactSummary: 'El paso de la transmisión oral al registro escrito permitió acumular y revisar el saber.',
  },
  {
    id: 'copernico',
    period: '1543',
    title: 'Revolución Copernicana: El Giro Heliocéntrico',
    keyFigures: 'Nicolás Copérnico, Galileo Galilei y Johannes Kepler',
    scienceFocus: 'El Sol ocupa el centro del sistema planetario; las leyes físicas son matemáticas.',
    researchFocus: 'Observación telescópica rigurosa frente al dogma establecido sin evidencia.',
    techOutput: 'Telescopio refractor perfeccionado, tablas astronómicas precisas e imprenta científica.',
    impactSummary: 'Nació el método experimental moderno: la observación directa supera la autoridad ciega.',
  },
  {
    id: 'newton',
    period: '1687',
    title: 'Física Clásica: Leyes del Movimiento y Gravedad',
    keyFigures: 'Isaac Newton',
    scienceFocus: 'Unificación de la mecánica terrestre y celeste mediante leyes universales.',
    researchFocus: 'Modelado matemático (cálculo) validado con mediciones reproducibles.',
    techOutput: 'Impulso teórico para máquinas de vapor, ingeniería civil y navegación de precisión.',
    impactSummary: 'La ciencia demostró capacidad predictiva exacta, detonando la Revolución Industrial.',
  },
  {
    id: 'einstein',
    period: '1905 – 1915',
    title: 'Física Moderna: Relatividad y Era Atómica',
    keyFigures: 'Albert Einstein, Marie Curie y Max Planck',
    scienceFocus: 'El espacio y el tiempo son relativos; energía y materia son equivalentes (E = mc²).',
    researchFocus: 'Experimentación subatómica, espectroscopia y predicción de fenómenos cósmicos.',
    techOutput: 'Células fotovoltaicas (efecto fotoeléctrico), láser, GPS y diagnóstico médico por imagen.',
    impactSummary: 'La investigación teórica aparentemente abstracta creó las tecnologías de nuestra vida diaria.',
  },
  {
    id: 'digital',
    period: '1970 – Actualidad',
    title: 'Revolución Digital, IoT y Sostenibilidad',
    keyFigures: 'Redes científicas globales y equipos interdisciplinarios',
    scienceFocus: 'Ciencia de datos, energías renovables, biotecnología y sistemas complejos.',
    researchFocus: 'Simulación computacional, sensores en tiempo real y ciencia abierta colaborativa.',
    techOutput: 'Internet, sensores IoT eco-friendly, ERP/CRM empresariales e inteligencia artificial ética.',
    impactSummary: 'Hoy ciencia, investigación y tecnología operan en ciclos continuos con impacto global inmediato.',
  },
];

export const RESEARCH_COMPARISON: ComparisonRow[] = [
  {
    criterion: 'Definición',
    leftTitle: 'Investigación Vulgar / General',
    leftDetail: 'Indagación informal basada en intuición, opiniones rápidas o búsqueda superficial sin protocolo.',
    rightTitle: 'Investigación Científica',
    rightDetail: 'Proceso estructurado, metódico y riguroso orientado a responder preguntas con evidencia verificable.',
  },
  {
    criterion: 'Rigurosidad',
    leftTitle: 'Sin control de variables',
    leftDetail: 'Acepta coincidencias o anécdotas aisladas como si fueran causas demostradas.',
    rightTitle: 'Control y reproducibilidad',
    rightDetail: 'Define objetivos, diseña instrumentos válidos, controla sesgos y documenta cada paso.',
  },
  {
    criterion: 'Objetividad',
    leftTitle: 'Subjetiva y sesgada',
    leftDetail: 'Suele buscar confirmar lo que la persona ya creía de antemano (sesgo de confirmación).',
    rightTitle: 'Basada en datos contrastables',
    rightDetail: 'Los resultados se someten a revisión entre pares y pueden refutar la hipótesis inicial.',
  },
  {
    criterion: 'Alcance',
    leftTitle: 'Limitado al caso inmediato',
    leftDetail: 'Resuelve dudas puntuales sin construir modelos transferibles a otros contextos.',
    rightTitle: 'Generalizable y acumulativo',
    rightDetail: 'Genera conocimiento confiable aplicable a nuevas tecnologías, políticas y soluciones escalables.',
  },
];

export const SOCIETY_COMPARISON: ComparisonRow[] = [
  {
    criterion: 'Tecnología',
    leftTitle: 'Sociedad Antigua',
    leftDetail: 'Herramientas manuales, tracción animal, molinos hidráulicos y energía basada en biomasa.',
    rightTitle: 'Sociedad Moderna',
    rightDetail: 'Automatización digital, sensores IoT, energías renovables inteligentes y computación en la nube.',
  },
  {
    criterion: 'Comunicación',
    leftTitle: 'Lenta y local',
    leftDetail: 'Mensajeros físicos, manuscritos escasos y semanas o meses para transmitir descubrimientos.',
    rightTitle: 'Instantánea y global',
    rightDetail: 'Redes de fibra óptica, colaboración científica remota en tiempo real y acceso abierto al saber.',
  },
  {
    criterion: 'Impacto Ambiental',
    leftTitle: 'Huella localizada y baja escala',
    leftDetail: 'Consumo limitado de recursos locales, aunque con deforestación regional o agotamiento de suelos.',
    rightTitle: 'Alto impacto y reto de sostenibilidad',
    rightDetail: 'Crisis climática por combustibles fósiles, pero con capacidad tecnológica para revertirla con energía limpia.',
  },
];

export const PROJECT_SCENARIOS: ProjectScenario[] = [
  {
    id: 'ventas_tienda',
    title: 'Caída de ventas en tienda comercial',
    context:
      'Una pyme de productos ecológicos registró una reducción del 28% en sus ventas mensuales durante el último trimestre sin haber cambiado sus precios.',
    observationClues: [
      'El tráfico en redes sociales se mantuvo estable, pero los carritos abandonados subieron del 25% al 62%.',
      'Varios clientes reportaron demoras de hasta 48 horas al consultar disponibilidad de inventario por chat.',
      'Los tiempos de despacho pasaron de 24 horas a 4 días hábiles.',
    ],
    problemOptions: [
      {
        id: 'p1',
        label: '“La gente ya no quiere comprar porque la economía está difícil.”',
        isWellDefined: false,
        feedback: 'Es una suposición general y vaga; ignora las pistas observables dentro de la propia tienda.',
      },
      {
        id: 'p2',
        label: '“¿En qué medida los retrasos en confirmación de stock y despacho explican la caída del 28% en ventas?”',
        isWellDefined: true,
        feedback: 'Excelente planteamiento: delimita variables medibles y conecta directamente con las observaciones.',
      },
      {
        id: 'p3',
        label: '“Necesitamos hacer más videos virales para vender el doble.”',
        isWellDefined: false,
        feedback: 'Eso es una solución apresurada antes de diagnosticar la causa real del problema.',
      },
    ],
    objectiveOptions: [
      {
        id: 'o1',
        label: 'Analizar la correlación entre el tiempo de respuesta de inventario y la tasa de conversión en los últimos 90 días.',
        isMeasurable: true,
        feedback: 'Objetivo claro, específico, medible y acotado en el tiempo.',
      },
      {
        id: 'o2',
        label: 'Hacer que todos los clientes estén felices con la tienda siempre.',
        isMeasurable: false,
        feedback: 'Demasiado amplio y sin indicadores verificables.',
      },
    ],
    hypothesisOptions: [
      {
        id: 'h1',
        label: 'Si se reduce el tiempo de confirmación de stock a menos de 5 minutos, la tasa de abandono disminuirá al menos en un 20%.',
        isTestable: true,
        feedback: 'Hipótesis falsable y cuantificable: establece causa, efecto y umbral verificable.',
      },
      {
        id: 'h2',
        label: 'Tal vez el problema es mala suerte del trimestre.',
        isTestable: false,
        feedback: 'No es una hipótesis científica porque no puede someterse a prueba empírica.',
      },
    ],
    researchTypes: {
      cualitativa: {
        name: 'Investigación Cualitativa',
        method: '15 entrevistas en profundidad a clientes que abandonaron su compra.',
        insight: 'Revela frustración emocional: "Me respondían al día siguiente cuando ya había comprado en otro lugar".',
        unit: '% menciones',
        sampleData: [
          { label: 'Demora en stock', value: 78 },
          { label: 'Despacho lento', value: 64 },
          { label: 'Precio alto', value: 18 },
        ],
      },
      cuantitativa: {
        name: 'Investigación Cuantitativa',
        method: 'Análisis estadístico de 1,240 sesiones de compra y tiempos de respuesta del último trimestre.',
        insight: 'Cuando la respuesta supera 3 horas, la conversión cae del 4.8% al 1.1%.',
        unit: '% conversión',
        sampleData: [
          { label: '< 5 min respuesta', value: 52 },
          { label: '1 - 3 horas', value: 27 },
          { label: '> 12 horas', value: 11 },
        ],
      },
      mixta: {
        name: 'Investigación Mixta (Triangulación)',
        method: 'Combina métricas de 1,240 sesiones con 15 entrevistas para explicar el porqué detrás de los números.',
        insight: 'Confirma estadísticamente la caída por demora y detalla qué mensajes generan confianza.',
        unit: 'índice impacto',
        sampleData: [
          { label: 'Stock tiempo real', value: 86 },
          { label: 'Notif. envío', value: 72 },
          { label: 'Diseño web', value: 31 },
        ],
      },
    },
    conclusionOptions: [
      {
        id: 'c1',
        label: 'Se valida la hipótesis: la causa principal fue la fricción operativa en confirmación de stock y despacho, por lo que urge integrar inventario en tiempo real.',
        isValid: true,
        feedback: 'Conclusión rigurosa respaldada por los datos recolectados y coherente con el objetivo inicial.',
      },
      {
        id: 'c2',
        label: 'Concluimos que hay que cerrar la tienda porque el mercado no funciona.',
        isValid: false,
        feedback: 'Ignora la evidencia encontrada: el tráfico existía y el problema es solucionable operativamente.',
      },
    ],
  },
  {
    id: 'desperdicio_agua',
    title: 'Desperdicio de agua en el hogar',
    context:
      'Una vivienda de 4 personas duplicó su consumo mensual de agua potable (de 14 m³ a 28 m³) sin aumentar el número de habitantes.',
    observationClues: [
      'El medidor gira lentamente incluso durante la madrugada cuando todas las llaves están cerradas.',
      'El riego del jardín se realiza a mediodía con manguera abierta durante 35 minutos.',
      'No existe recolección de agua lluvia en los canales del techo.',
    ],
    problemOptions: [
      {
        id: 'p1',
        label: '“¿Qué proporción del exceso de 14 m³ se debe a fugas ocultas frente a hábitos ineficientes de riego y limpieza?”',
        isWellDefined: true,
        feedback: 'Planteamiento preciso que permite aislar causas técnicas y conductuales con mediciones.',
      },
      {
        id: 'p2',
        label: '“La empresa de acueducto seguramente nos está cobrando mal.”',
        isWellDefined: false,
        feedback: 'Descarta la observación clave de que el medidor físico sí gira en la madrugada.',
      },
    ],
    objectiveOptions: [
      {
        id: 'o1',
        label: 'Cuantificar las pérdidas por fuga nocturna y evaluar el ahorro hídrico al implementar riego controlado y captación pluvial en 30 días.',
        isMeasurable: true,
        feedback: 'Objetivo medible, concreto y alineado con el método experimental.',
      },
      {
        id: 'o2',
        label: 'Gastar menos agua sin medir nada.',
        isMeasurable: false,
        feedback: 'Sin medición no es posible comprobar qué acción generó el ahorro.',
      },
    ],
    hypothesisOptions: [
      {
        id: 'h1',
        label: 'Si se repara la fuga detectada y se riega al amanecer con agua lluvia filtrada, el consumo volverá a ≤ 15 m³/mes.',
        isTestable: true,
        feedback: 'Hipótesis clara y verificable frente a la lectura del medidor al final del mes.',
      },
      {
        id: 'h2',
        label: 'El agua se evapora sola dentro de las tuberías.',
        isTestable: false,
        feedback: 'Contradice principios físicos básicos en un sistema de tubería cerrada a presión.',
      },
    ],
    researchTypes: {
      cualitativa: {
        name: 'Investigación Cualitativa',
        method: 'Bitácora de observación familiar sobre hábitos diarios de lavado, ducha y riego.',
        insight: 'Detecta desconocimiento sobre evaporación diurna y uso de manguera para barrer patios.',
        unit: '% frecuencia',
        sampleData: [
          { label: 'Riego mediodía', value: 82 },
          { label: 'Patio con manguera', value: 65 },
          { label: 'Duchas > 12 min', value: 54 },
        ],
      },
      cuantitativa: {
        name: 'Investigación Cuantitativa',
        method: 'Lectura cronometrada del medidor cada 6 horas y aforo de caudal de fugas en litros/día.',
        insight: 'Una cisterna con empaque dañado perdía 290 litros diarios (8.7 m³/mes).',
        unit: 'L/día perdidos',
        sampleData: [
          { label: 'Fuga cisterna', value: 290 },
          { label: 'Riego manguera', value: 145 },
          { label: 'Limpieza patio', value: 65 },
        ],
      },
      mixta: {
        name: 'Investigación Mixta (Triangulación)',
        method: 'Aforo cuantitativo del medidor combinado con registro cualitativo de rutinas del hogar.',
        insight: 'Une el dato exacto (290 L/día en fuga) con cambios de hábito sostenibles.',
        unit: '% ahorro potencial',
        sampleData: [
          { label: 'Reparar fuga', value: 62 },
          { label: 'Captación lluvia', value: 24 },
          { label: 'Riego nocturno', value: 14 },
        ],
      },
    },
    conclusionOptions: [
      {
        id: 'c1',
        label: 'La evidencia confirma que reparar la fuga técnica y aprovechar canales pluviales reduce el consumo en más de un 48%, validando la hipótesis.',
        isValid: true,
        feedback: 'Conclusión directa, verificable y orientada a una solución tecnológica sostenible.',
      },
      {
        id: 'c2',
        label: 'Basta con prohibir el riego del jardín para siempre.',
        isValid: false,
        feedback: 'No ataca la fuga principal que representaba la mayor pérdida diaria.',
      },
    ],
  },
];

export const ETHICS_CRITERIA: EthicsCriterion[] = [
  {
    id: 'planificada',
    title: 'Planificada',
    description: 'Define objetivos, etapas, recursos y cronograma antes de recolectar datos.',
    riskIfMissing: 'Improvisación, pérdida de datos críticos y resultados inconexos.',
  },
  {
    id: 'objetiva',
    title: 'Objetiva',
    description: 'Analiza los datos tal como ocurren, evitando sesgos personales o selección conveniente.',
    riskIfMissing: 'Conclusiones manipuladas para confirmar prejuicios previos.',
  },
  {
    id: 'original',
    title: 'Original',
    description: 'Aporta un enfoque propio, datos reales o nueva contextualización respetando autorías.',
    riskIfMissing: 'Plagio académico o duplicación estéril sin aporte real.',
  },
  {
    id: 'sistematica',
    title: 'Sistemática',
    description: 'Sigue una secuencia lógica ordenada donde cada paso fundamenta al siguiente.',
    riskIfMissing: 'Ruptura metodológica que impide explicar cómo se llegó al hallazgo.',
  },
  {
    id: 'verificable',
    title: 'Verificable',
    description: 'Documenta instrumentos y fuentes para que otros puedan replicar y comprobar el estudio.',
    riskIfMissing: 'Afirmaciones imposibles de auditar o contrastar científicamente.',
  },
  {
    id: 'etica',
    title: 'Ética y Privacidad',
    description: 'Protege datos personales, pide consentimiento informado y evita dañar a personas o entorno.',
    riskIfMissing: 'Vulneración de privacidad, brechas legales y pérdida de confianza social.',
  },
];

export const BUSINESS_ROUNDS: BusinessRound[] = [
  {
    id: 'inventarios',
    area: 'Gestión de Inventarios',
    crisisSymptom: 'Desorden crónico: se vende mercancía agotada y sobran productos sin rotación en bodega.',
    prompt: '¿Qué solución tecnológica implementas para ordenar el inventario?',
    options: [
      {
        id: 'inv_manual',
        title: 'Mantener cuadernos y hojas de cálculo sueltas por turno',
        techCategory: 'Tecnología blanda básica sin integración',
        cost: 5,
        description: 'Bajo costo inicial, pero cada vendedor edita su propia copia local sin sincronización.',
        kpiDelta: { organization: 4, timeSaved: -4, customerSatisfaction: -5, ethicalRisk: 10 },
        consequence: 'Persisten duplicados y quiebres de stock; el equipo pierde horas conciliando archivos.',
        isBalanced: false,
      },
      {
        id: 'inv_erp',
        title: 'ERP modular en la nube + códigos de barras + capacitación',
        techCategory: 'Tecnología dura + Tecnología blanda (procesos)',
        cost: 28,
        description: 'Sincroniza bodega y punto de venta en tiempo real con entrenamiento al personal.',
        kpiDelta: { organization: 26, timeSaved: 22, customerSatisfaction: 16, ethicalRisk: 4 },
        consequence: 'Visibilidad exacta del stock y reducción inmediata de errores de despacho.',
        isBalanced: true,
      },
      {
        id: 'inv_lockin',
        title: 'Software propietario cerrado de un único proveedor sin respaldo exportable',
        techCategory: 'Tecnología dura rígida',
        cost: 35,
        description: 'Automatiza bodega, pero bloquea tus datos en formato propietario y exige licencias crecientes.',
        kpiDelta: { organization: 18, timeSaved: 14, customerSatisfaction: 10, ethicalRisk: 28 },
        consequence: 'Mejora el orden hoy, pero genera alta dependencia tecnológica y costos cautivos.',
        isBalanced: false,
      },
    ],
  },
  {
    id: 'ventas',
    area: 'Ventas y Atención al Cliente',
    crisisSymptom: 'Errores en cotizaciones, pedidos perdidos en chats personales y cero seguimiento posventa.',
    prompt: '¿Cómo modernizas el proceso comercial sin perder cercanía humana?',
    options: [
      {
        id: 'ven_crm',
        title: 'CRM omnicanal integrado con facturación e historial',
        techCategory: 'Tecnología dura + protocolo de servicio',
        cost: 25,
        description: 'Centraliza pedidos, alertas de seguimiento y respuesta rápida verificada por asesores.',
        kpiDelta: { organization: 20, timeSaved: 20, customerSatisfaction: 26, ethicalRisk: 4 },
        consequence: 'Cero cotizaciones perdidas y atención ágil con trazabilidad completa.',
        isBalanced: true,
      },
      {
        id: 'ven_bot',
        title: 'Chatbot automático cerrado sin opción de hablar con un humano',
        techCategory: 'Automatización extrema sin empatía',
        cost: 16,
        description: 'Responde rápido con menús rígidos, pero bloquea reclamos complejos.',
        kpiDelta: { organization: 10, timeSaved: 18, customerSatisfaction: -14, ethicalRisk: 14 },
        consequence: 'Ahorra tiempo interno, pero frustra a clientes con casos especiales y daña la reputación.',
        isBalanced: false,
      },
      {
        id: 'ven_whatsapp',
        title: 'Seguir usando teléfonos personales de cada vendedor',
        techCategory: 'Práctica informal',
        cost: 0,
        description: 'Sin inversión, pero si un vendedor renuncia se lleva la cartera de clientes.',
        kpiDelta: { organization: -6, timeSaved: -5, customerSatisfaction: -4, ethicalRisk: 18 },
        consequence: 'Fuga de información comercial y descontrol en garantías.',
        isBalanced: false,
      },
    ],
  },
  {
    id: 'talento',
    area: 'Talento Humano y Comunicación',
    crisisSymptom: 'Órdenes contradictorias por pasillos, duplicidad de tareas y desmotivación del personal.',
    prompt: '¿Qué estrategia digital aplicas para alinear al equipo?',
    options: [
      {
        id: 'th_vigilancia',
        title: 'Software de vigilancia intrusiva (capturas de pantalla y cámara constante)',
        techCategory: 'Control punitivo digital',
        cost: 18,
        description: 'Monitorea cada segundo sin consentimiento ni foco en objetivos reales.',
        kpiDelta: { organization: 6, timeSaved: 2, customerSatisfaction: -8, ethicalRisk: 34 },
        consequence: 'Clima laboral tóxico, rotación alta y grave riesgo legal por invasión de privacidad.',
        isBalanced: false,
      },
      {
        id: 'th_colab',
        title: 'Canales digitales por área + tablero de metas + micro-capacitación',
        techCategory: 'Tecnología blanda organizacional',
        cost: 18,
        description: 'Define flujos claros de comunicación, roles visibles y formación continua.',
        kpiDelta: { organization: 20, timeSaved: 18, customerSatisfaction: 16, ethicalRisk: 2 },
        consequence: 'Equipos coordinados, menor estrés operativo y cultura abierta al aprendizaje.',
        isBalanced: true,
      },
    ],
  },
  {
    id: 'analitica',
    area: 'Analítica de Datos y Ética Digital',
    crisisSymptom: 'Las decisiones gerenciales se toman por intuición sin datos confiables ni protección de clientes.',
    prompt: '¿Cómo cierras la transformación digital en inteligencia de negocio?',
    options: [
      {
        id: 'ana_bi',
        title: 'Tablero de analítica BI con datos anonimizados, cifrado y consentimiento',
        techCategory: 'Ciencia de datos ética',
        cost: 22,
        description: 'Mide rotación, márgenes y demanda respetando la privacidad y buenas prácticas.',
        kpiDelta: { organization: 18, timeSaved: 20, customerSatisfaction: 20, ethicalRisk: 3 },
        consequence: 'Decisiones basadas en evidencia real, máxima confianza y sostenibilidad a largo plazo.',
        isBalanced: true,
      },
      {
        id: 'ana_venta_datos',
        title: 'Recopilar datos personales sin permiso y vender bases a terceros',
        techCategory: 'Práctica antiética de alto riesgo',
        cost: 5,
        description: 'Genera ingreso rápido vendiendo historiales de contacto sin autorización.',
        kpiDelta: { organization: 4, timeSaved: 5, customerSatisfaction: -26, ethicalRisk: 48 },
        consequence: 'Brecha grave de privacidad, sanciones regulatorias y rechazo público de los clientes.',
        isBalanced: false,
      },
    ],
  },
];
