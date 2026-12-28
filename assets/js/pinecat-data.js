/* =========================================================================
   pinecat-data.js — PINECCAT 2030 (Catalunya)
   Guía, tablas, casos, cuestionario, checklist y normativa.
   ========================================================================= */
"use strict";

const PINECAT_GUIDE = [
  {
    id: "pinecat-marco", title: "1. Marco normativo del PINECCAT 2030",
    summary: "Pla Integrat d'Energia i Clima de Catalunya 2030: objeto, vigencia y relación con normativa europea y estatal.",
    blocks: [
      { p: `El <strong>PINECCAT 2030</strong> (Pla Integrat d'Energia i Clima de Catalunya 2030) constituye el marco estratégico de referencia de mitigación de Catalunya, aprobado en el marco de la Llei 16/2017, de l'1 d'agost, del canvi climàtic. Su horizonte temporal es el año 2030 y debe favorecer la transición de Catalunya hacia un modelo neutro en emisiones de GEH, descentralizado y con energías 100% renovables.` },
      { callout: "Este documento técnico presenta el marco estratégico de referencia para el plan del PINECCAT30. No entra en el detalle de las acciones concretas que nutrirán las líneas estratégicas; esas se definirán más adelante en el documento final del plan.", tipo: "norma", title:"Alcance del documento técnico" },
      { ul: [
        "Coherente con el Reglamento (UE) 2018/1999 sobre la gobernanza de la Unión de la Energía y de la Acción por el Clima.",
        "Las medidas se agrupan en las cinco dimensiones de la estrategia de la Unión de la Energía: seguridad energética, mercado interior de la energía, eficiencia energética, descarbonización e investigación, innovación y competitividad.",
        "Incluye una sexta dimensión transversal: perspectiva de género, adaptación al cambio climático y elementos relacionados con la conservación del medio ambiente."
      ] },
      { kv:[["Norma","PINECCAT 2030 · Generalitat de Catalunya"],["Horizonte","2030 · Neuutralitat climàtica"],["GEH","-37,7% <small>sectors difusos vs 2005</small>"],["Renovables","42,5% <small>UE 2030</small>"]] }
    ]
  },
  {
    id: "pinecat-objetivos", title: "2. Objetivos energéticos y climáticos a 2030",
    summary: "Reducción de emisiones de GEH, energías renovables y eficiencia energética.",
    blocks: [
      { p: "El PINECCAT 2030 establece los objetivos principales en materia de energía y clima, así como las líneas estratégicas para alcanzarlos." },
      { table: "pinecat-objetivos" },
      { p: "A escala de Cataluña, el consumo de energía final en 2022 ha sido de 14.786,4 ktep, aproximadamente equivalente al consumo de energía final de los años 2016 y de los años 2000 y 2001." },
      { p: "Tal como indica la Figura 3.2 del texto, la principal fuente energética en términos de consumo de energía final corresponden a los productos derivados del petróleo, fuertemente vinculados al sector transporte. Así, en el año 2022, el 71,4% del consumo de energía final se encuentra asociado al consumo de combustibles fósiles, mientras que el 23,9% corresponde al consumo de energía eléctrica." },
      { p: "Por la estructura del consumo de energía final por sectores, el consumo más elevado corresponde al sector transporte (41,9% en el año 2022), presentando una tendencia creciente en su evolución, mientras que el sector industrial ha ido reduciendo su peso respecto al total del consumo de energía final (30,7% en el año 2022). Finalmente, los sectores doméstico, servicios y primario representan, en conjunto, un 27,4% del consumo de energía final a Cataluña en el año 2022." },
      { callout: "La Unión Europea se ha comprometido a reducir sus emisiones netas de GEH en, al menos, un 55% en 2030 en comparación con los niveles de 1990 (Acuerdo de París, Pacto Verde Europeo, Paquete Fit for 55).", tipo: "norma", title:"Marco europeo" }
    ]
  },
  {
    id: "pinecat-sectores", title: "3. Sectores energéticos de Cataluña",
    summary: "Transporte, industrial, doméstico, servicios y primario: consumo y emisiones.",
    blocks: [
      { p: "El análisis de la intensidad energética final (consumo de energía final en relación al producto interior bruto) muestra una reducción de este indicador desde el año 2015. Concretamente, sin tener en cuenta el período posterior al año 2020, la intensidad energética ha mejorado en un 21,1% en el período 2005-2019, alcanzando los 65,4 tep/M€." },
      { table: "pinecat-sectores" },
      { p: "Hasta el año 2019, el sector transporte ha reducido un 13,2% su intensidad energética en relación a 2005 (medido en relación al PIB), mientras que el sector industrial ha disminuido la intensidad energética en un 12,1% (medido en relación al VAB industrial). Para los sectores doméstico y servicios, sus intensidades energéticas se han reducido en un 30,1% y 32,9% en este período, medidos en relación al número de hogares y al VAB del sector servicios, respectivamente." },
      { callout: "La producción bruta de energía eléctrica a Cataluña en 2022 ha sido de 44.535,8 GWh. La energía nuclear ha sido la principal fuente energética para la producción de energía eléctrica, representando un 56,2% de la producción total. También cabe destacar la producción de energía eléctrica mediante los ciclos combinados y la cogeneración, que han representado el 18,6% y el 8,3%, respectivamente, de la producción total. En conjunto, la producción de energía eléctrica con fuentes energéticas no renovables a Cataluña ha sido del 84,4% en el año 2022.", tipo: "info", title:"Generación eléctrica Cataluña 2022" }
    ]
  },
  {
    id: "pinecat-renovables", title: "4. Energías renovables",
    summary: "Objetivo de renovables, autoconsumo fotovoltaico y despliegue en Cataluña.",
    blocks: [
      { p: "La Unión Europea ha determinado que los Estados miembros velarán conjuntamente para que la cuota de energía procedente de fuentes energéticas renovables sea de al menos el 42,5% (anteriormente, el 40%) del consumo final bruto de energía de la UE en 2030, procurando incrementarlo hasta el 45%." },
      { p: "En Cataluña, la energía hidroeléctrica y la energía eólica han sido las principales fuentes energéticas renovables para la producción de energía eléctrica, representando un 6,8% y 5,8%, respectivamente." },
      { p: "El hecho más significativo es el despliegue del autoconsumo fotovoltaico, que en 2022 ha alcanzado una potencia instalada de 475,6 MW, alcanzando los 736,6 MW si se considera el total de las instalaciones fotovoltaicas. Según las primeras estimaciones, se prevé haber finalizado el año 2023 con 990,5 MW de autoconsumo fotovoltaico, superando los 1.200 MW de potencia total fotovoltaica." },
      { example:{ title:"Crecimiento del autoconsumo fotovoltaico", body:"De 0,4 GW en 2018 a más de 7 GW en 2023 (incremento del 1.600%).", result:"Crecimiento del 1.600% en 5 años" } },
      { callout: "España es el 2º país de la UE en capacidad eólica y 5º en el mundo, y el 8º país en capacidad instalada renovable del mundo (ranking IRENA 2022).", tipo: "info", title:"Posicionamiento España" }
    ]
  },
  {
    id: "pinecat-eficiencia", title: "5. Eficiencia energética",
    summary: "Intensidad energética y objetivos de reducción de consumo.",
    blocks: [
      { p: "La eficiencia energética tiene como objetivo conseguir ahorros en el consumo de energía final que permitan mejorar la intensidad energética, entendida como la cantidad de energía necesaria para obtener una unidad productiva." },
      { p: "La Unión Europea ha establecido que los Estados miembros han de garantizar colectivamente una reducción del consumo de energía final mínimamente del 11,7% (anteriormente, el 9%) en 2030, en relación con las proyecciones del escenario de referencia de 2020." },
      { callout: "Intensidad energética final a Cataluña: reducción del 21,1% en el período 2005-2019, alcanzando los 65,4 tep/M€.", tipo: "norma", title:"Intensidad energética Cataluña" },
      { figure: { title: "Esquema del sistema energético de Cataluña", svg: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 160' role='img' aria-label='Esquema del sistema energético de Cataluña'>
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

const PINECAT_TABLES = [
  { id: "pinecat-objetivos", norma: "PINECCAT 2030 · Marco estratégico", categoria: "Objetivos", titulo: "Objetivos energéticos y climáticos a 2030",
    cab: ["Objetivo", "Valor", "Referencia", "Nota"],
    filas: [
      ["Reducción emisiones GEH totales (España)", "32%", "1990", "Borrador revisión PNIEC"],
      ["Reducción emisiones GEH difusas (España)", "37,7%", "2005", "Reglamento esfuerzos compartidos"],
      ["Reducción emisiones GEH ETS (España)", "70%", "2005", "Sectores sujetos a EU ETS"],
      ["Renovables consumo final bruto (UE)", "42,5%", "2030", "Procurando 45%"],
      ["Eficiencia energética consumo final (UE)", "11,7%", "2030", "vs escenario referencia 2020"],
      ["Consumo energía final Cataluña 2022", "14.786,4 ktep", "2022", "Igual que 2016, 2000, 2001"]
    ],
    notas: ["Los objetivos de Cataluña son coherentes con el Reglamento (UE) 2018/1999 y con el Pacto Verde Europeo."]
  },
  { id: "pinecat-sectores", norma: "PINECCAT 2030 · Diagnóstico energético Cataluña", categoria: "Sectores", titulo: "Consumo de energía final por sectores (2022)",
    cab: ["Sector", "% consumo final", "Tendencia"],
    filas: [
      ["Transporte", "41,9%", "Creciente"],
      ["Industrial", "30,7%", "Decreciente"],
      ["Doméstico, servicios y primario", "27,4%", "Estable/decreciente"]
    ],
    notas: ["Fuente: PINECCAT 2030, diagnóstico energético y climático de Catalunya (2022)."]
  },
  { id: "pinecat-generacion", norma: "PINECCAT 2030 · Generación eléctrica Cataluña", categoria: "Energía", titulo: "Producción bruta de energía eléctrica Cataluña (2022)",
    cab: ["Fuente", "% producción", "Tipo"],
    filas: [
      ["Nuclear", "56,2%", "No renovable"],
      ["Ciclos combinados", "18,6%", "No renovable"],
      ["Cogeneración", "8,3%", "No renovable"],
      ["Hidroeléctrica", "6,8%", "Renovable"],
      ["Eólica", "5,8%", "Renovable"],
      ["Otras renovables", "1,4%", "Renovable"]
    ],
    notas: ["Energías renovables total: 15,6% (2022). Energías no renovables: 84,4% (2022). Total: 44.535,8 GWh."]
  },
  { id: "pinecat-autoconsumo", norma: "PINECCAT 2030 · Autoconsumo fotovoltaico", categoria: "Energía", titulo: "Potencia instalada autoconsumo fotovoltaico Cataluña",
    cab: ["Año", "Potencia (MW)", "Nota"],
    filas: [
      ["2018", "0,4", "Inicio del despliegue"],
      ["2022", "475,6", "Autoconsumo"],
      ["2022 (total)", "736,6", "Total fotovoltaica"],
      ["2023 (estimado)", "990,5", "Autoconsumo previsto"],
      ["2023 (estimado total)", ">1.200", "Total fotovoltaica previsto"]
    ],
    notas: ["Incremento del 1.600% desde 2018 hasta 2023 (de 0,4 GW a >7 GW)."]
  }
];

const PINECAT_CASES = [
  {
    id: "pinecat-c1", categoria: "Emisiones", tipo: "numeric", titulo: "Reducción de emisiones GEH difusas Cataluña",
    enunciado: "<p>Cataluña tiene emisiones de GEH del sector difuso de 18 MtCO₂eq en 2005. En 2023 ha reducido las emisiones a 12 MtCO₂eq. ¿Cuál es el porcentaje de reducción y cumple el objetivo del 37,7% para 2030?</p>",
    consigna: "<p>Calcula el porcentaje de reducción respecto a 2005 y compáralo con el objetivo del 37,7%.</p>",
    campos: [
      { id:"reduccion", label:"Reducción de emisiones (%)", unidad:"%", resp:()=>Math.round(((18-12)/18)*100), ayuda:"(18-12)/18 = 33,33%. El objetivo es 37,7%, por lo que no cumple aún." },
      { id:"cumple", label:"¿Cumple objetivo 37,7%? (1=sí, 0=no)", unidad:"—", resp:()=>0 }
    ],
    pasos:"<p>Reducción = (18 - 12) / 18 = 33,33%. El objetivo para 2030 es 37,7%. Por tanto, aún no se cumple el objetivo y es necesario seguir reduciendo emisiones.</p>",
    fuente:"PINECCAT 2030 · Reglamento esfuerzos compartidos (UE 2018/842 modificado por UE 2023/857)"
  },
  {
    id: "pinecat-c2", categoria: "Renovables", tipo: "numeric", titulo: "Energías renovables en consumo final",
    enunciado: "<p>Cataluña tiene un consumo final de energía de 14.786,4 ktep en 2022. Si las renovables aportan 2.500 ktep, ¿qué porcentaje representan y cuál es el objetivo de renovables de la UE para 2030?</p>",
    consigna: "<p>Calcula el porcentaje de renovables sobre el consumo final y compáralo con el objetivo europeo del 42,5%.</p>",
    campos: [
      { id:"pct", label:"Porcentaje renovables (%)", unidad:"%", resp:()=>Math.round((2500/14786.4)*100), ayuda:"2.500 / 14.786,4 = 16,91%. El objetivo UE es 42,5%." },
      { id:"obj", label:"Objetivo renovables UE 2030 (%)", unidad:"%", resp:()=>42.5 }
    ],
    pasos:"<p>Porcentaje renovables = 2.500 / 14.786,4 = 16,91%. El objetivo de la UE para 2030 es al menos el 42,5% (procurando el 45%). Cataluña está muy por debajo del objetivo europeo.</p>",
    fuente:"PINECCAT 2030 · Directiva (UE) 2018/2001 renovables"
  },
  {
    id: "pinecat-c3", categoria: "Eficiencia", tipo: "numeric", titulo: "Intensidad energética Cataluña",
    enunciado: "<p>La intensidad energética final de Cataluña era de 82,9 tep/M€ en 2005 y se ha reducido a 65,4 tep/M€ en 2019. ¿Cuál es el porcentaje de mejora?</p>",
    consigna: "<p>Calcula el porcentaje de reducción de la intensidad energética entre 2005 y 2019.</p>",
    campos: [
      { id:"reduccion", label:"Reducción intensidad energética (%)", unidad:"%", resp:()=>Math.round(((82.9-65.4)/82.9)*100), ayuda:"(82,9-65,4)/82,9 = 21,1%. El documento cita una mejora del 21,1%." },
      { id:"valor", label:"Intensidad 2019 (tep/M€)", unidad:"tep/M€", resp:()=>65.4 }
    ],
    pasos:"<p>Reducción = (82,9 - 65,4) / 82,9 = 21,1%. La intensidad energética final de Cataluña ha mejorado un 21,1% en el período 2005-2019.</p>",
    fuente:"PINECCAT 2030 · Diagnóstico energético y climático de Catalunya"
  }
];

const PINECAT_QUIZ = [
  { q:"¿Cuál es el objetivo de reducción de emisiones GEH del sector difuso en España para 2030 respecto a 2005?", opciones:["32%","37,7%","43%","55%"], ok:1, exp:"El sector difuso en España debe reducir un 37,7% respecto a 2005 (Reglamento esfuerzos compartidos UE 2018/842 modificado por UE 2023/857).", ref:"PINECCAT 2030" },
  { q:"¿Cuál es el porcentaje de renovables en el consumo final bruto de energía de la UE para 2030?", opciones:["40%","42,5%","45%","50%"], ok:1, exp:"Al menos el 42,5% del consumo final bruto de energía de la UE en 2030, procurando incrementarlo hasta el 45%.", ref:"PINECCAT 2030 / Pacto Verde Europeo" },
  { q:"¿Cuál fue el consumo de energía final de Cataluña en 2022?", opciones:["14.786,4 ktep","12.500 ktep","16.200 ktep","10.000 ktep"], ok:0, exp:"El consumo de energía final de Cataluña en 2022 fue de 14.786,4 ktep.", ref:"PINECCAT 2030 · Diagnóstico energético" },
  { q:"¿Qué sector tiene el mayor consumo de energía final en Cataluña (2022)?", opciones:["Industrial","Transporte","Doméstico","Servicios"], ok:1, exp:"El sector transporte representa el 41,9% del consumo de energía final en 2022.", ref:"PINECCAT 2030 · Diagnóstico energético" },
  { q:"¿Qué porcentaje de la producción de energía eléctrica de Cataluña en 2022 provino de renovables?", opciones:["15,6%","56,2%","18,6%","8,3%"], ok:0, exp:"Las energías renovables representaron el 15,6% de la producción de energía eléctrica en Cataluña en 2022.", ref:"PINECCAT 2030 · Generación eléctrica" },
  { q:"¿Qué potencia instalada de autoconsumo fotovoltaico tenía Cataluña en 2022?", opciones:["475,6 MW","736,6 MW","990,5 MW","1.200 MW"], ok:0, exp:"475,6 MW de autoconsumo fotovoltaico en 2022, alcanzando los 736,6 MW si se considera el total de instalaciones fotovoltaicas.", ref:"PINECCAT 2030 · Autoconsumo fotovoltaico" },
  { q:"¿Qué horizonte temporal tiene el PINECCAT 2030?", opciones:["2030","2050","2040","2025"], ok:0, exp:"El horizonte temporal del PINECCAT 2030 es el año 2030.", ref:"PINECCAT 2030 · Objeto del documento" },
  { q:"¿Qué ley establece las bases del cambio climático en Cataluña?", opciones:["Ley 16/2017","Ley 6/2009","Ley 7/2021","Ley 1/2020"], ok:0, exp:"La Ley 16/2017, de l'1 d'agost, del canvi climàtic, establece las bases derivadas de la legislación comunitaria europea.", ref:"PINECCAT 2030 · Marco normativo" },
  { q:"¿Cuál es el objetivo de eficiencia energética de la UE para 2030?", opciones:["9%","11,7%","15%","20%"], ok:1, exp:"Reducción del consumo de energía final mínimamente del 11,7% en 2030, en relación con las proyecciones del escenario de referencia de 2020.", ref:"PINECCAT 2030 / Directiva eficiencia energética UE" },
  { q:"¿Cuántas dimensiones tiene la estrategia de la Unión de la Energía según el PINECCAT 2030?", opciones:["4","5","6","7"], ok:1, exp:"Cinco dimensiones: descarbonización, eficiencia energética, seguridad energética, mercado interior de la energía e investigación, innovación y competitividad. Además, una sexta dimensión transversal.", ref:"PINECCAT 2030 · Contenido del plan" }
];

const PINECAT_CHECKLIST = [
  { grupo: "Marco normativo y objetivos", items: [
    "Verificar alineación con la Llei 16/2017 del canvi climàtic de Catalunya.",
    "Confirmar alineación con el Reglamento (UE) 2018/1999 de gobernanza de la Unión de la Energía.",
    "Verificar objetivos de reducción de emisiones GEH para 2030 (sector difuso y ETS).",
    "Verificar objetivo de renovables 42,5% (UE 2030).",
    "Verificar objetivo de eficiencia energética 11,7% (UE 2030)."
  ] },
  { grupo: "Diagnóstico energético Cataluña", items: [
    "Revisar consumo de energía final (14.786,4 ktep en 2022).",
    "Analizar consumo por sectores (transporte 41,9%, industrial 30,7%, doméstico/servicios/primario 27,4%).",
    "Analizar producción bruta de energía eléctrica (44.535,8 GWh en 2022).",
    "Verificar mix de generación: nuclear 56,2%, renovables 15,6%, no renovables 84,4%."
  ] },
  { grupo: "Energías renovables y autoconsumo", items: [
    "Verificar objetivo de renovables 42,5% (UE 2030).",
    "Revisar potencia instalada de autoconsumo fotovoltaico (475,6 MW en 2022, 736,6 MW total).",
    "Verificar objetivo de 990,5 MW de autoconsumo fotovoltaico a final de 2023.",
    "Analizar despliegue de energía hidroeléctrica (6,8%) y eólica (5,8%)."
  ] },
  { grupo: "Eficiencia energética", items: [
    "Verificar objetivo de reducción de consumo final 11,7% (UE 2030).",
    "Revisar mejora de intensidad energética del 21,1% (2005-2019, Cataluña).",
    "Analizar reducción de intensidad por sectores (transporte 13,2%, industrial 12,1%, doméstico 30,1%, servicios 32,9%)."
  ] }
];

const PINECAT_NORMAS = [
  { t: "Real Decreto 16/2017 — Ley de cambio climático de Catalunya", u: "https://boe.es/buscar/act.php?id=BOE-A-2017-10998" },
  { t: "Reglamento (UE) 2018/1999 — Gobernanza Unión de la Energía", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32018R1999" },
  { t: "Reglamento (UE) 2018/842 — Esfuerzos compartidos (sectores difusos)", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32018R0842" },
  { t: "Directiva (UE) 2018/2001 — Energías renovables", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32018L2001" },
  { t: "PNIEC 2023-2030 — España (MITECO)", u: "https://www.miteco.gob.es/es/cambio-climatico/pniec/" },
  { t: "PROENCAT 2050 — ICAEN", u: "https://icaen.gencat.cat" }
];
const PINECAT_NORMAS_UNE = [
  "PINECCAT 2030 — Pla Integrat d'Energia i Clima de Catalunya",
  "PNIEC 2023-2030 — Plan Nacional Integrado de Energía y Clima (España)",
  "PROENCAT 2050 — Prospectiva Energética de Catalunya 2050",
  "Llei 16/2017 — del canvi climàtic (Catalunya)",
  "Reglamento (UE) 2018/1999 — Gobernanza Unión de la Energía",
  "Reglamento (UE) 2018/842 — Reducciones emisiones GEH sectores difusos",
  "Directiva (UE) 2018/2001 — Promoción de energías renovables"
];

Object.assign(PINECAT_CONFIG, {
  guide: PINECAT_GUIDE,
  tables: PINECAT_TABLES,
  cases: PINECAT_CASES,
  quiz: PINECAT_QUIZ,
  checklist: PINECAT_CHECKLIST,
  normativa: { fuentes: PINECAT_NORMAS, normas: PINECAT_NORMAS_UNE,
    alcance: "<p>Este asistente cubre el PINECCAT 2030 (Generalitat de Catalunya). No sustituye a los documentos oficiales de planificación energética y climática.</p>" },
  searchExamples: ["neutralitat climàtica", "renovables", "eficiència", "sector difús", "GEH", "autoconsum", "transició energètica"]
});
