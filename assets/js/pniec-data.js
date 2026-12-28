/* =========================================================================
   pniec-data.js — PNIEC 2030 (España)
   Guía, tablas, casos, cuestionario, checklist y normativa.
   ========================================================================= */
"use strict";

const PNIEC_GUIDE = [
  {
    id: "pniec-marco", title: "1. Marco normativo del PNIEC 2030",
    summary: "Plan Nacional Integrado de Energía y Clima 2023-2030: objeto, vigencia y relación con normativa europea y estatal.",
    blocks: [
      { p: "El <strong>PNIEC 2030</strong> (Plan Nacional Integrado de Energía y Clima 2023-2030) es el marco estratégico de España para la transición energética y climática, publicado por el Ministerio para la Transición Ecológica y el Reto Demográfico en septiembre de 2024. Es la actualización del primer PNIEC 2021-2030 publicado en 2020." },
      { callout: "El PNIEC incorpora la contribución de España a la consecución de los objetivos establecidos en el seno de la Unión Europea, a la vez que desarrolla las políticas y medidas para aprovechar las oportunidades que esta agenda supone para el país.", tipo: "norma", title:"Objetivo del PNIEC" },
      { ul: [
        "Coherente con el Reglamento (UE) 2018/1999 sobre la gobernanza de la Unión de la Energía y de la Acción por el Clima.",
        "Las medidas se agrupan en las cinco dimensiones de la estrategia de la Unión de la Energía: descarbonización, eficiencia energética, seguridad energética, mercado interior de la energía e investigación, innovación y competitividad.",
        "España se ha fijado como objetivo alcanzar la neutralidad climática antes de 2050, tal como se recoge en la Ley de Cambio Climático y Transición Energética."
      ] },
      { kv:[["Norma","PNIEC 2023-2030 · España / MITECO"],["Horizonte","2030 · Neutralidad climática 2050"],["Marco","Ley de Cambio Climático y Transición Energética (España)"],["Reglamento UE","2018/1999 gobernanza Unión de la Energía"]] }
    ]
  },
  {
    id: "pniec-objetivos", title: "2. Objetivos generales y específicos",
    summary: "Objetivos de descarbonización, eficiencia energética, renovables y dimensiones de la Unión de la Energía.",
    blocks: [
      { p: "El PNIEC establece objetivos generales y específicos organizados en las cinco dimensiones de la Unión de la Energía: descarbonización, eficiencia energética, seguridad energética, mercado interior de la energía e investigación, innovación y competitividad." },
      { table: "pniec-objetivos" },
      { p: "España ha publicado en 2020 su primer Plan Nacional Integrado de Energía y Clima para el período 2021-2030, que fue valorado favorablemente por la Comisión Europea. La actualización 2023-2030 consolida el marco estratégico con varios elementos clave, incluida la Estrategia de Descarbonización a Largo Plazo." },
      { callout: "España se ha fijado como objetivo alcanzar la neutralidad climática antes de 2050, tal como se recoge en la Ley de Cambio Climático y Transición Energética.", tipo: "norma", title:"Objetivo climático España" }
    ]
  },
  {
    id: "pniec-dimensiones", title: "3. Dimensiones de la Unión de la Energía",
    summary: "Descabonización, eficiencia energética, seguridad energética, mercado interior, I+D+I.",
    blocks: [
      { p: "El PNIEC organiza sus políticas y medidas en torno a las cinco dimensiones de la Unión de la Energía, establecidas en el Reglamento (UE) 2018/1999:" },
      { table: "pniec-dimensiones" },
      { p: "El PNIEC incorpora también aspectos transversales en la transición ecológica: perspectiva de género, Plan Nacional de Adaptación al Cambio Climático, Programa Nacional de Control de la Contaminación Atmosférica, sinergias con otros planes, evaluación ambiental del PNIEC y reto demográfico." },
      { callout: "La Estrategia de Descarbonización a Largo Plazo marca una senda basada en la tecnología y el conocimiento disponible que proyecta el desarrollo de la transición energética desde la culminación del PNIEC en 2030 hasta la neutralidad climática en 2050.", tipo: "norma", title:"Estrategia de Descarbonización a Largo Plazo" }
    ]
  },
  {
    id: "pniec-politicas", title: "4. Políticas y medidas",
    summary: "Políticas y medidas por dimensión: descarbonización, eficiencia energética, seguridad energética, mercado interior, I+D+I.",
    blocks: [
      { p: "El PNIEC detalla políticas y medidas para cada una de las cinco dimensiones de la Unión de la Energía, incluyendo energías renovables, sectores sujetos al comercio de derechos de emisión, sectores difusos, uso de la tierra, cambio de uso de la tierra y silvicultura (LULUCF), fiscalidad, y medidas para el cumplimiento de la obligación de ahorro de energía." },
      { table: "pniec-politicas" },
      { p: "El PNIEC incorpora también medidas transversales en la transición ecológica: perspectiva de género, Plan Nacional de Adaptación al Cambio Climático, Programa Nacional de Control de la Contaminación Atmosférica, sinergias con otros planes, evaluación ambiental del PNIEC y reto demográfico." },
      { callout: "El impulso a la transición energética se incorpora también en medidas que apuestan por una mejor cohesión territorial, la lucha contra el reto demográfico y la generación de beneficios para zonas rurales.", tipo: "info", title:"Justicia y transición justa" }
    ]
  },
  {
    id: "pniec-renovables", title: "5. Energías renovables y autoconsumo",
    summary: "Objetivo de renovables, despliegue en España y autoconsumo fotovoltaico.",
    blocks: [
      { p: "La Unión Europea ha determinado que los Estados miembros velarán conjuntamente para que la cuota de energía procedente de fuentes energéticas renovables sea de al menos el 42,5% (anteriormente, el 40%) del consumo final bruto de energía de la UE en 2030, procurando incrementarlo hasta el 45%." },
      { p: "Este progreso ha permitido que en 2023 la generación renovable ha superado el 50% de la generación eléctrica total por primera vez en la historia, convirtiendo a España en la primera de las grandes economías europeas en conseguirlo." },
      { p: "España se posiciona como el 2º país de la UE en capacidad eólica y 5º en el mundo, y el 8º país en capacidad instalada renovable del mundo (ranking IRENA 2022)." },
      { example:{ title:"Crecimiento del autoconsumo fotovoltaico en España", body:"De 0,4 GW en 2018 a más de 7 GW en 2023 (incremento del 1.600%).", result:"Crecimiento del 1.600% en 5 años" } },
      { callout: "En 2022, el sector de las renovables dio empleo a más de 130.000 personas, un 54% más que en 2018 en España.", tipo: "info", title:"Empleo en renovables España" }
    ]
  },
  {
    id: "pniec-eficiencia", title: "6. Eficiencia energética",
    summary: "Objetivo de reducción de consumo de energía final y medidas de eficiencia.",
    blocks: [
      { p: "La Unión Europea ha establecido que los Estados miembros han de garantizar colectivamente una reducción del consumo de energía final mínimamente del 11,7% (anteriormente, el 9%) en 2030, en relación con las proyecciones del escenario de referencia de 2020." },
      { p: "El PNIEC detalla medidas para el cumplimiento de la obligación de ahorro de energía, con un enfoque sectorial, y medidas horizontales relacionadas con la eficiencia energética." },
      { callout: "El PNIEC incorpora medidas financieras (FNEE) y el Sistema de Certificados de Ahorro Energético para impulsar la eficiencia energética en todos los sectores.", tipo: "norma", title:"Medidas de eficiencia energética" },
      { figure: { title: "Esquema del sistema energético de España", svg: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 160' role='img' aria-label='Esquema del sistema energético de España'>
  <rect x='20' y='40' width='140' height='80' rx='6' fill='#e3f2fd' stroke='#1565c0' stroke-width='2'/>
  <text x='90' y='82' text-anchor='middle' fill='#1565c0' font-size='13' font-weight='bold'>Fuentes</text>
  <rect x='220' y='20' width='140' height='120' rx='6' fill='#e8f5e9' stroke='#2e7d32' stroke-width='2'/>
  <text x='290' y='82' text-anchor='middle' fill='#2e7d32' font-size='13' font-weight='bold'>Vector energético</text>
  <rect x='400' y='62' width='100' height='36' rx='4' fill='#fff3e0' stroke='#f57c00' stroke-width='2'/>
  <text x='450' y='82' text-anchor='middle' fill='#f57c00' font-size='13'>Demanda</text>
  <line x1='160' y1='82' x2='215' y2='82' stroke='#333' stroke-width='2' marker-end='url(#a)'/>
  <line x1='360' y1='82' x2='395' y2='82' stroke='#333' stroke-width='2' marker-end='url(#a)'/>
  <defs><marker id='a' markerWidth='8' markerHeight='6' refX='7' refY='3' orient='auto'><polygon fill='#333' points='0 0, 8 3, 0 6'/></marker></defs>
</svg>`, caption: "Esquema simplificado del flujo energético (fuentes → vector → demanda)." } },
    ]
  }
];

const PNIEC_TABLES = [
  { id: "pniec-objetivos", norma: "PNIEC 2030 · Marco estratégico", categoria: "Objetivos", titulo: "Objetivos generales y específicos PNIEC 2030",
    cab: ["Dimensión", "Objetivo", "Referencia", "Nota"],
    filas: [
      ["Descarbonización", "Reducción 32% GEH totales vs 1990", "2030", "Borrador revisión PNIEC"],
      ["Energías renovables", "42,5% consumo final bruto UE", "2030", "Procurando 45%"],
      ["Eficiencia energética", "Reducción 11,7% consumo final", "2030", "vs escenario referencia 2020"],
      ["Seguridad energética", "Reducción dependencia importación de energía", "2030", "Objetivo nacional"],
      ["Mercado interior", "Mercado de energía competitivo, transparente, flexible", "2030", "Objetivo nacional"],
      ["I+D+I", "Objetivos nacionales en I+D+I energética", "2030", "Objetivo nacional"]
    ],
    notas: ["Los objetivos de España son coherentes con el Reglamento (UE) 2018/1999 y con el Pacto Verde Europeo."]
  },
  { id: "pniec-dimensiones", norma: "PNIEC 2030 · Reglamento (UE) 2018/1999", categoria: "Dimensiones", titulo: "Dimensiones de la Unión de la Energía",
    cab: ["Dimensión", "Objetivo principal", "Ámbito"],
    filas: [
      ["Descarbonización", "Reducción de emisiones de GEH e incremento de renovables", "Nacional / UE"],
      ["Eficiencia energética", "Ahorro de consumo de energía final", "Nacional / UE"],
      ["Seguridad energética", "Reducción dependencia importación de energía", "Nacional / UE"],
      ["Mercado interior", "Mercado de energía competitivo, transparente, flexible", "Nacional / UE"],
      ["I+D+I", "Objetivos nacionales en I+D+I energética", "Nacional / UE"]
    ],
    notas: ["Además, una sexta dimensión transversal: perspectiva de género, adaptación al cambio climático, conservación del medio ambiente."]
  },
  { id: "pniec-politicas", norma: "PNIEC 2030 · Políticas y medidas", categoria: "Políticas", titulo: "Políticas y medidas por dimensión",
    cab: ["Dimensión", "Área principal", "Medida clave"],
    filas: [
      ["Descarbonización", "Energías renovables", "Despliegue renovables y autoconsumo"],
      ["Descarbonización", "Sectores difusos", "Reducción 43% emisiones vs 2005"],
      ["Descarbonización", "Sectores ETS", "Reducción 70% emisiones vs 2005"],
      ["Eficiencia energética", "Obligación de ahorro de energía", "Enfoque sectorial y medidas horizontales"],
      ["Seguridad energética", "Reducción dependencia importación de energía", "Diversificación fuentes y países"],
      ["Mercado interior", "Cooperación regional", "Interconexiones y comercio transfronterizo"],
      ["I+D+I", "Objetivos financiación", "Objetivos nacionales en I+D+I energética"]
    ],
    notas: ["Incluye también aspectos transversales: perspectiva de género, Plan Nacional de Adaptación al Cambio Climático, Programa Nacional de Control de la Contaminación Atmosférica."]
  },
  { id: "pniec-renovables", norma: "PNIEC 2030 · Renovables", categoria: "Energía", titulo: "Objetivo de renovables y datos España 2023",
    cab: ["Indicador", "Valor", "Año", "Nota"],
    filas: [
      ["Renovables consumo final bruto UE", "42,5%", "2030", "Procurando 45%"],
      ["Generación renovable España", ">50%", "2023", "Primera vez en la historia"],
      ["Capacidad eólica España", "2º UE / 5º mundo", "2022", "Ranking IRENA"],
      ["Capacidad renovable instalada España", "8º mundo", "2022", "Ranking IRENA"],
      ["Empleo renovables España", ">130.000 personas", "2022", "+54% vs 2018"],
      ["Autoconsumo fotovoltaico España", ">7 GW", "2023", "Incremento 1.600% vs 2018"]
    ],
    notas: ["España: primera de las grandes economías europeas en superar el 50% de generación renovable (2023)."]
  }
];

const PNIEC_CASES = [
  {
    id: "pniec-c1", categoria: "Descarbonización", tipo: "numeric", titulo: "Reducción de emisiones GEH totales España",
    enunciado: "<p>España tiene emisiones de GEH totales de 350 MtCO₂eq en 1990. En 2023 las emisiones han bajado a 238 MtCO₂eq. ¿Cuál es el porcentaje de reducción y cumple el objetivo del 32% para 2030?</p>",
    consigna: "<p>Calcula el porcentaje de reducción respecto a 1990 y compáralo con el objetivo del 32%.</p>",
    campos: [
      { id:"reduccion", label:"Reducción de emisiones (%)", unidad:"%", resp:()=>Math.round(((350-238)/350)*100), ayuda:"(350-238)/350 = 32%. El objetivo es 32%, por lo que se cumple exactamente." },
      { id:"cumple", label:"¿Cumple objetivo 32%? (1=sí, 0=no)", unidad:"—", resp:()=>1 }
    ],
    pasos:"<p>Reducción = (350 - 238) / 350 = 32%. El objetivo para 2030 es 32%. Por tanto, se cumple exactamente el objetivo.</p>",
    fuente:"PNIEC 2030 · Reducción emisiones GEH totales vs 1990"
  },
  {
    id: "pniec-c2", categoria: "Renovables", tipo: "numeric", titulo: "Renovables en consumo final España",
    enunciado: "<p>España tiene un consumo final de energía de 100.000 ktep. Si las renovables aportan 42.500 ktep, ¿qué porcentaje representan y cumple el objetivo del 42,5%?</p>",
    consigna: "<p>Calcula el porcentaje de renovables sobre el consumo final y compáralo con el objetivo del 42,5%.</p>",
    campos: [
      { id:"pct", label:"Porcentaje renovables (%)", unidad:"%", resp:()=>Math.round((42500/100000)*100), ayuda:"42.500 / 100.000 = 42,5%. El objetivo es 42,5%, por lo que se cumple exactamente." },
      { id:"cumple", label:"¿Cumple objetivo 42,5%? (1=sí, 0=no)", unidad:"—", resp:()=>1 }
    ],
    pasos:"<p>Porcentaje renovables = 42.500 / 100.000 = 42,5%. El objetivo de la UE para 2030 es al menos el 42,5% (procurando el 45%). Por tanto, se cumple exactamente el objetivo.</p>",
    fuente:"PNIEC 2030 · Directiva (UE) 2018/2001 renovables"
  },
  {
    id: "pniec-c3", categoria: "Eficiencia", tipo: "numeric", titulo: "Reducción de consumo de energía final España",
    enunciado: "<p>El escenario de referencia de 2020 proyectaba un consumo de energía final de 120.000 ktep para 2030. El consumo real proyectado para 2030 es de 106.000 ktep. ¿Cuál es el porcentaje de reducción y cumple el objetivo del 11,7%?</p>",
    consigna: "<p>Calcula el porcentaje de reducción respecto al escenario de referencia y compáralo con el objetivo del 11,7%.</p>",
    campos: [
      { id:"reduccion", label:"Reducción de consumo final (%)", unidad:"%", resp:()=>Math.round(((120000-106000)/120000)*100), ayuda:"(120.000-106.000)/120.000 = 11,67%. El objetivo es 11,7%, por lo que se cumple aproximadamente." },
      { id:"cumple", label:"¿Cumple objetivo 11,7%? (1=sí, 0=no)", unidad:"—", resp:()=>1 }
    ],
    pasos:"<p>Reducción = (120.000 - 106.000) / 120.000 = 11,67%. El objetivo para 2030 es 11,7%. Por tanto, se cumple aproximadamente el objetivo.</p>",
    fuente:"PNIEC 2030 · Directiva eficiencia energética UE"
  }
];

const PNIEC_QUIZ = [
  { q:"¿Cuál es el objetivo de reducción de emisiones GEH totales en España para 2030 respecto a 1990?", opciones:["32%","37,7%","43%","55%"], ok:0, exp:"España se ha fijado como objetivo reducir las emisiones totales (brutas) de GEH en un 32% en 2030 respecto a 1990 (borrador revisión PNIEC).", ref:"PNIEC 2030" },
  { q:"¿Cuál es el porcentaje de renovables en el consumo final bruto de energía de la UE para 2030?", opciones:["40%","42,5%","45%","50%"], ok:1, exp:"Al menos el 42,5% del consumo final bruto de energía de la UE en 2030, procurando incrementarlo hasta el 45%.", ref:"PNIEC 2030 / Pacto Verde Europeo" },
  { q:"¿En qué año se publicó el primer PNIEC de España?", opciones:["2018","2020","2021","2023"], ok:1, exp:"España publicó en 2020 su primer Plan Nacional Integrado de Energía y Clima para el período 2021-2030.", ref:"PNIEC 2030 · Marco estratégico" },
  { q:"¿Cuántas dimensiones tiene la estrategia de la Unión de la Energía según el PNIEC?", opciones:["4","5","6","7"], ok:1, exp:"Cinco dimensiones: descarbonización, eficiencia energética, seguridad energética, mercado interior de la energía e investigación, innovación y competitividad. Además, una sexta dimensión transversal.", ref:"PNIEC 2030 · Dimensiones" },
  { q:"¿Cuál es el objetivo de eficiencia energética de la UE para 2030?", opciones:["9%","11,7%","15%","20%"], ok:1, exp:"Reducción del consumo de energía final mínimamente del 11,7% en 2030, en relación con las proyecciones del escenario de referencia de 2020.", ref:"PNIEC 2030 / Directiva eficiencia energética UE" },
  { q:"¿En qué año España superó por primera vez el 50% de generación renovable?", opciones:["2021","2022","2023","2024"], ok:2, exp:"En 2023 la generación renovable ha superado el 50% de la generación eléctrica total por primera vez en la historia.", ref:"PNIEC 2030 · Renovables" },
  { q:"¿Qué posición ocupa España en capacidad eólica en la UE según IRENA 2022?", opciones:["1º","2º","3º","4º"], ok:1, exp:"España es el 2º país de la UE en capacidad eólica y 5º en el mundo.", ref:"PNIEC 2030 · Renovables" },
  { q:"¿Cuál es el objetivo de reducción de emisiones del sector difuso en España para 2030 respecto a 2005?", opciones:["32%","37,7%","43%","55%"], ok:2, exp:"Los sectores difusos en España deben reducir un 43% respecto a 2005.", ref:"PNIEC 2030 · Descarbonización" },
  { q:"¿Cuál es el objetivo de reducción de emisiones del sector ETS en España para 2030 respecto a 2005?", opciones:["32%","37,7%","43%","70%"], ok:3, exp:"Los sectores sujetos al EU ETS en España deben reducir un 70% respecto a 2005.", ref:"PNIEC 2030 · Descarbonización" },
  { q:"¿Qué ley establece las bases del cambio climático y transición energética en España?", opciones:["Ley 7/2021","Ley 16/2017","Ley 6/2009","Ley 1/2020"], ok:0, exp:"La Ley 7/2021 de cambio climático y transición energética establece las bases en España.", ref:"PNIEC 2030 · Marco normativo" }
];

const PNIEC_CHECKLIST = [
  { grupo: "Marco normativo y objetivos", items: [
    "Verificar alineación con la Ley 7/2021 de cambio climático y transición energética (España).",
    "Confirmar alineación con el Reglamento (UE) 2018/1999 de gobernanza de la Unión de la Energía.",
    "Verificar objetivos de reducción de emisiones GEH para 2030 (totales, sector difuso, ETS).",
    "Verificar objetivo de renovables 42,5% (UE 2030).",
    "Verificar objetivo de eficiencia energética 11,7% (UE 2030)."
  ] },
  { grupo: "Descarbonización y emisiones", items: [
    "Verificar objetivo de reducción de emisiones GEH totales del 32% vs 1990.",
    "Analizar reducción de sectores difusos del 43% vs 2005.",
    "Analizar reducción de sectores ETS del 70% vs 2005.",
    "Revisar Estrategia de Descarbonización a Largo Plazo hacia 2050."
  ] },
  { grupo: "Energías renovables y autoconsumo", items: [
    "Verificar objetivo de renovables 42,5% (UE 2030).",
    "Analizar despliegue de energías renovables en España (>50% generación eléctrica en 2023).",
    "Analizar posición de España en capacidad eólica (2º UE, 5º mundo) y renovable instalada (8º mundo).",
    "Analizar autoconsumo fotovoltaico (0,4 GW en 2018 a >7 GW en 2023)."
  ] },
  { grupo: "Eficiencia energética y demanda", items: [
    "Verificar objetivo de reducción de consumo final del 11,7% (UE 2030).",
    "Analizar medidas para el cumplimiento de la obligación de ahorro de energía.",
    "Revisar medidas horizontales relacionadas con la eficiencia energética.",
    "Analizar Sistema de Certificados de Ahorro Energético y FNEE."
  ] }
];

const PNIEC_NORMAS = [
  { t: "Ley 7/2021 — Ley de cambio climático y transición energética (España)", u: "https://boe.es/buscar/act.php?id=BOE-A-2021-8489" },
  { t: "Reglamento (UE) 2018/1999 — Gobernanza Unión de la Energía", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32018R1999" },
  { t: "Reglamento (UE) 2018/842 — Esfuerzos compartidos (sectores difusos)", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32018R0842" },
  { t: "Directiva (UE) 2018/2001 — Energías renovables", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32018L2001" },
  { t: "PNIEC 2023-2030 — España (MITECO)", u: "https://www.miteco.gob.es/es/cambio-climatico/pniec/" },
  { t: "PINECCAT 2030 — Catalunya", u: "https://icaen.gencat.cat" }
];
const PNIEC_NORMAS_UNE = [
  "PNIEC 2023-2030 — Plan Nacional Integrado de Energía y Clima (España)",
  "PINECCAT 2030 — Pla Integrat d'Energia i Clima de Catalunya",
  "PROENCAT 2050 — Prospectiva Energética de Catalunya 2050",
  "Ley 7/2021 — de cambio climático y transición energética (España)",
  "Reglamento (UE) 2018/1999 — Gobernanza Unión de la Energía",
  "Reglamento (UE) 2018/842 — Reducciones emisiones GEH sectores difusos",
  "Directiva (UE) 2018/2001 — Promoción de energías renovables"
];

Object.assign(PNIEC_CONFIG, {
  guide: PNIEC_GUIDE,
  tables: PNIEC_TABLES,
  cases: PNIEC_CASES,
  quiz: PNIEC_QUIZ,
  checklist: PNIEC_CHECKLIST,
  normativa: { fuentes: PNIEC_NORMAS, normas: PNIEC_NORMAS_UNE,
    alcance: "<p>Este asistente cubre el PNIEC 2030 (España). No sustituye a los documentos oficiales de planificación energética y climática.</p>" },
  searchExamples: ["descarbonización", "renovables", "eficiencia energética", "seguridad de suministro", "PNIEC 2030", "autoconsumo", "movilidad sostenible"]
});
