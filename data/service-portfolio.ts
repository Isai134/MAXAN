const auditorTraining = (reference: string) => [
  `Formación de auditores internos según ${reference}`,
  `Formación de auditores líderes según ${reference}`,
];

export const equalityCourses = [
  'Inducción a la NMX-R-025-SCFI-2015',
  'Interpretación de la norma',
  'Formación del equipo auditor',
  'Herramientas para implantar la norma',
  'Interpretación y análisis de resultados del cuestionario de clima laboral y no discriminación',
  'Diagnóstico inicial y plan de acción',
  'Programa de mantenimiento de la norma',
];

export const inspectionCourses = [
  'Formación de personas inspectoras o auditoras internas de la NOM-035-STPS-2018',
  'Gestión eficaz del protocolo de violencia laboral',
];

export const managementSystemStandards = [
  {
    code: 'ISO 9001',
    editions: '2026 / 2015',
    title: 'Gestión de la calidad',
    description:
      'Ayuda a ofrecer productos y servicios que cumplan de forma constante los requisitos del cliente y la legislación aplicable. Promueve la mejora de los procesos y la satisfacción del cliente.',
    courses: [
      'Introducción a ISO 9001:2026',
      ...auditorTraining('ISO 19011:2026'),
      'Determinación, análisis y mapeo de procesos',
      'Herramientas básicas de la calidad',
      'Gestión de riesgos y oportunidades con ISO 31000:2018 e ISO 31010:2019',
    ],
  },
  {
    code: 'ISO 37001',
    editions: '2025',
    title: 'Gestión antisoborno',
    description:
      'Ayuda a prevenir, detectar y atender el soborno directo e indirecto en organizaciones públicas, privadas y sin fines de lucro. Incluye a la organización, su personal y sus socios de negocio, tanto al ofrecer como al recibir sobornos.',
    courses: [
      'Introducción a ISO 37001',
      ...auditorTraining('ISO 19011:2026'),
      'Taller de gestión de riesgos de soborno',
      'Diseño de mecanismos de prevención y control del soborno',
      'Diseño e implementación de mecanismos de debida diligencia',
      'Recepción y atención de denuncias con ISO 37002:2022 e ISO 37008:2023',
    ],
  },
  {
    code: 'ISO 45001',
    editions: '2018',
    title: 'Seguridad y salud en el trabajo',
    description:
      'Orienta a las organizaciones para eliminar peligros, reducir riesgos laborales y prevenir lesiones y deterioros de la salud. Permite evaluar y mejorar las condiciones de trabajo.',
    courses: [
      'Introducción a ISO 45001:2018',
      ...auditorTraining('ISO 19011:2026'),
      'Taller de identificación de peligros y evaluación de riesgos y oportunidades en seguridad y salud laboral',
      'Taller de identificación y evaluación de requisitos legales de seguridad y salud en el trabajo',
    ],
  },
  {
    code: 'ISO 21001',
    editions: '2025',
    title: 'Gestión para organizaciones educativas',
    description:
      'Apoya el desarrollo de competencias mediante la enseñanza, el aprendizaje y la investigación. Permite mejorar los procesos educativos y atender las necesidades del alumnado, el personal y otros beneficiarios.',
    courses: [
      'Introducción a ISO 21001:2025',
      'Interpretación de ISO 21001:2025',
      ...auditorTraining('ISO 21001:2025'),
    ],
  },
  {
    code: 'ISO 22000',
    editions: '2018',
    title: 'Inocuidad de los alimentos',
    description:
      'Permite identificar peligros y fortalecer los controles a lo largo de la cadena de suministro para que los alimentos sean aptos para el consumo.',
    courses: [
      'Introducción a ISO 22000:2018',
      'Interpretación de ISO 22000:2018',
      ...auditorTraining('ISO 22000:2018'),
    ],
  },
  {
    code: 'ISO 14001',
    editions: '2026 / 2015',
    title: 'Gestión ambiental',
    description:
      'Ayuda a organizaciones de cualquier tamaño y sector a reducir su huella ambiental, cumplir los requisitos legales y evaluar el avance hacia sus objetivos ambientales.',
    courses: [
      'Introducción a ISO 14001:2026',
      ...auditorTraining('ISO 19011:2026'),
      'Taller de identificación y evaluación de aspectos e impactos ambientales desde la perspectiva del ciclo de vida',
      'Taller de identificación y evaluación de requisitos legales ambientales',
    ],
  },
] as const;

export const serviceLines = [
  {
    title: 'Productos',
    description:
      'Conoce el Distintivo NMX-R-025-SCFI-2015 en Igualdad Laboral y No Discriminación.',
    href: '/productos',
  },
  {
    title: 'Sistemas de gestión',
    description: 'Servicios de certificación para sistemas de gestión basados en normas ISO.',
    href: '/sistemas-gestion',
  },
  {
    title: 'Unidades de inspección',
    description: 'Servicios de inspección y verificación de cumplimiento normativo.',
    href: '/unidades-inspeccion',
  },
] as const;
