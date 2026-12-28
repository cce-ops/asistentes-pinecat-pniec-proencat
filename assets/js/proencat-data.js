/* =========================================================================
   proencat-data.js — PROENCAT 2050 (Catalunya)
   Guía, tablas, casos, cuestionario, checklist y normativa.
   ========================================================================= */
"use strict";

const PROENCAT_GUIDE = [
  {
    id: "proencat-marco", title: "1. Marco normativo del PROENCAT 2050",
    summary: "Prospectiva Energética de Catalunya 2050: objeto, vigencia y principios vertebradores.",
    blocks: [
      { p: "La <strong>PROENCAT 2050</strong> (Prospectiva Energética de Catalunya 2050) ha sido elaborada por el Institut Català d'Energia (ICAEN) y aprobada por l'Acord del Govern GOV/130/2023, de 13 de juny, d'acord amb les Bases per constituir el Pacte Nacional per a la transició energètica de Catalunya i la Llei 16/2017 de l'1 d'agost, del canvi climàtic." },
      { callout: "La PROENCAT 2050 llega a la conclusión, aplicando unos principios vertebradores y definiendo unas estrategias a largo términos, que Catalunya puede alcanzar la neutralidad climática en el año 2050.", tipo: "norma", title:"Conclusión PROENCAT 2050" },
      { ul: [
        "Bases normativas: COP21 a París (2015), Winter Package (COM(2016) 860 final), Pacte Nacional per a la transició energètica , Llei 16/2017 del canvi climàtic , Informe especial de l'IPCC sobre els impactes de l'escalfament global d'1,5 °C , Un planeta net per a tots (COM(2018) 773 final) , Declaració d'emergència climàtica del Parlament de Catalunya (2019) , Decret llei 16/2019 , Pacte Verd Europeu (COM(2019) 640 final) , Pla Nacional Integrat d'Energia i Clima 2021-2030 (PNIEC) , Estratègia de Descarbonització a Llarg Termini (ELP 2050) , Informe especial de l'AIE «Net Zero by 2050» (2021) , Llei espanyola 7/2021 de canvi climàtic i transició energètica , Llei Europea del Clima (Reglament (UE) 2021/1119) , Paquet «Fit for 55» (COM(2021) 550 final) , Decret llei 24/2021 , Modificació de les directives d'energies renovables i eficiència energètica (COM(2022) 222 final) ."
      ] },
      { kv:[["Norma","PROENCAT 2050 · ICAEN / Generalitat de Catalunya"],["Horizonte","2050 · Neutralidad climática"],["Model","100% renovables"],["Principios","12 principios vertebradores"]] }
    ]
  },
  {
    id: "proencat-objetivos", title: "2. Objetivos y principios vertebradores",
    summary: "Neutralidad climática, abandono del modelo fósil-nuclear, soberanía energética, eficiencia energética.",
    blocks: [
      { p: "La PROENCAT 2050 establece los principios vertebradores del escenario objetivo para la transición energética de Catalunya hacia 2050." },
      { table: "proencat-principios" },
      { p: "Los principios vertebradores incluyen: absolver la neutralidad climática el año 2050, abandonar el modelo energético fósil-nuclear, conseguir la soberanía energética con energías renovables, minimizar la ocupación del territorio, apoderar ciudadanos y empresas, impulsar la transformación social, desarrollar una economía próspera, moderna, competitiva y circular, poner en primer lugar la eficiencia energética, no dejar a nadie atrás, aplicar el principio de neutralidad tecnológica costo-eficiente, asegurar un suministro de energía asequible y seguro, diseñar un nuevo sistema eléctrico y su funcionamiento, y apostar decididamente por la investigación, el desarrollo y la innovación." },
      { callout: "La PROENCAT 2050 concluye que Catalunya puede alcanzar la neutralidad climática en el año 2050 aplicando estos principios vertebradores y definiendo estrategias a largo términos.", tipo: "norma", title:"Conclusión principal" }
    ]
  },
  {
    id: "proencat-renovables", title: "3. Energías renovables y soberanía energética",
    summary: "Modelo 100% renovables, soberanía energética y abandono del modelo fósil-nuclear.",
    blocks: [
      { p: "La PROENCAT 2050 apuesta por conseguir la soberanía energética con energías renovables y abandonar el modelo energético fósil-nuclear." },
      { table: "proencat-renovables" },
      { p: "El modelo propuesto se basa en una energía 100% renovable, con una eficiencia energética puesta en primer lugar y una soberanía energética basada en recursos propios de Catalunya." },
      { callout: "El escenario objetivo de la PROENCAT 2050 se basa en principios vertebradores que incluyen la neutralidad climática, el abandono del modelo fósil-nuclear y la soberanía energética con renovables.", tipo: "norma", title:"Principios vertebradores" }
    ]
  },
  {
    id: "proencat-eficiencia", title: "4. Eficiencia energética y demanda",
    summary: "Eficiencia energética como primer principio y reducción de la demanda.",
    blocks: [
      { p: "La eficiencia energética se pone en primer lugar en la PROENCAT 2050 como principio vertebrador de la transición energética." },
      { p: "La intensidad energética final de Cataluña ha mejorado un 21,1% en el período 2005-2019, alcanzando los 65,4 tep/M€." },
      { callout: "La intensidad energética final (consumo de energía final en relación al PIB) muestra una reducción desde el año 2005, con mejoras significativas en todos los sectores.", tipo: "info", title:"Intensidad energética Cataluña" },
      { figure: { title: "Esquema del sistema energético de Cataluña (PROENCAT 2050)", svg: `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 160' role='img' aria-label='Esquema del sistema energético de Cataluña (PROENCAT 2050)'>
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

const PROENCAT_TABLES = [
  { id: "proencat-principios", norma: "PROENCAT 2050 · Principios vertebradores", categoria: "Principios", titulo: "Principios vertebradores del escenario objetivo PROENCAT 2050",
    cab: ["N.º", "Principio", "Descripción"],
    filas: [
      ["1", "Absolver la neutralidad climática el año 2050", "Alcanzar emisiones netas cero de GEH en 2050"],
      ["2", "Abandonar el modelo energético fósil-nuclear", "Eliminar combustibles fósiles y energía nuclear"],
      ["3", "Aconseguir la soberanía energética con energías renovables", "Autosuficiencia basada en renovables propias"],
      ["4", "Minimizar la ocupación del territorio", "Reducir el impacto territorial de las infraestructuras"],
      ["5", "Apoderar ciudadanos y empresas, impulsar la transformación social", "Participación ciudadana y empoderamiento energético"],
      ["6", "Desarrollar una economía próspera, moderna, competitiva y circular", "Economía circular y competitividad energética"],
      ["7", "Poner en primer lugar la eficiencia energética", "Reducción de la demanda y mejora de la intensidad energética"],
      ["8", "No dejar a nadie atrás", "Transición justa e inclusiva"],
      ["9", "Aplicar el principio de neutralidad tecnológica costo-eficiente", "Neutralidad tecnológica en energía, medio ambiente y materiales"],
      ["10", "Asegurar un suministro de energía asequible y seguro", "Acceso a energía asequible y suministro confiable"],
      ["11", "Diseñar un nuevo sistema eléctrico y su funcionamiento", "Nuevo sistema eléctrico adaptado a renovables"],
      ["12", "Apostar decididamente por la investigación, el desarrollo y la innovación", "I+D+I en tecnologías energéticas"]
    ],
    notas: ["Fuente: PROENCAT 2050 (ICAEN), abril 2023, apartado 3. Principios vertebradores del escenario objetivo."]
  },
  { id: "proencat-renovables", norma: "PROENCAT 2050 · Escenario objetivo", categoria: "Energía", titulo: "Modelo energético 2050",
    cab: ["Elemento", "Objetivo 2050", "Descripción"],
    filas: [
      ["Neutralidad climática", "2050", "Emisiones netas cero de GEH"],
      ["Energías renovables", "100%", "Modelo basado 100% en renovables"],
      ["Modelo fósil-nuclear", "Abandono", "Eliminar combustibles fósiles y energía nuclear"],
      ["Soberanía energética", "Alta", "Basada en recursos renovables propios"],
      ["Eficiencia energética", "Primero", "Reducción de la demanda y mejora de la intensidad energética"],
      ["Suministro de energía", "Asequible y seguro", "Acceso a energía asequible y suministro confiable"]
    ],
    notas: ["Fuente: PROENCAT 2050 (ICAEN), abril 2023."]
  },
  { id: "proencat-catalunya", norma: "PROENCAT 2050 · Diagnóstico Cataluña", categoria: "Contexto", titulo: "Contexto energético de Cataluña",
    cab: ["Indicador", "Valor", "Año", "Nota"],
    filas: [
      ["Consumo energía final Cataluña 2022", "14.786,4 ktep", "2022", "Igual que 2016, 2000, 2001"],
      ["Combustibles fósiles en consumo final", "71,4%", "2022", "Principalmente transporte"],
      ["Energía eléctrica en consumo final", "23,9%", "2022", "Parte del consumo final"],
      ["Producción bruta energía eléctrica", "44.535,8 GWh", "2022", "Cataluña"],
      ["Energía nuclear en producción", "56,2%", "2022", "Principal fuente de generación"],
      ["Energías renovables en producción", "15,6%", "2022", "Hidroeléctrica 6,8%, eólica 5,8%"]
    ],
    notas: ["Fuente: PINECCAT 2030 / PROENCAT 2050, diagnóstico energético de Cataluña."]
  }
];

const PROENCAT_CASES = [
  {
    id: "proencat-c1", categoria: "Neutralidad climática", tipo: "numeric", titulo: "Reducción de emisiones GEH hacia 2050",
    enunciado: "<p>Cataluña tiene emisiones de GEH de 18 MtCO₂eq en 2005. El objetivo de la PROENCAT 2050 es alcanzar la neutralidad climática (emisiones netas cero) en 2050. ¿Cuál es la reducción porcentual requerida?</p>",
    consigna: "<p>Calcula el porcentaje de reducción necesario para llegar a emisiones netas cero desde 2005.</p>",
    campos: [
      { id:"reduccion", label:"Reducción de emisiones requerida (%)", unidad:"%", resp:()=>100, ayuda:"Para llegar a emisiones netas cero desde cualquier valor positivo, la reducción requerida es del 100%." },
      { id:"anio", label:"Año objetivo neutralidad climática", unidad:"año", resp:()=>2050 }
    ],
    pasos:"<p>La neutralidad climática significa emisiones netas cero. Por tanto, la reducción requerida desde cualquier nivel de emisiones inicial es del 100% para llegar a cero neto. El objetivo de la PROENCAT 2050 es alcanzar esto en el año 2050.</p>",
    fuente:"PROENCAT 2050 · Principio 1: Absolver la neutralidad climática el año 2050"
  },
  {
    id: "proencat-c2", categoria: "Renovables", tipo: "numeric", titulo: "Soberanía energética con renovables",
    enunciado: "<p>Cataluña tiene un consumo de energía total de 14.786,4 ktep (2022). Si las energías renovables aportan 3.500 ktep, ¿qué porcentaje representan y cuál es el objetivo de la PROENCAT 2050?</p>",
    consigna: "<p>Calcula el porcentaje de renovables sobre el consumo total y compáralo con el objetivo del 100% renovables para 2050.</p>",
    campos: [
      { id:"pct", label:"Porcentaje renovables (%)", unidad:"%", resp:()=>Math.round((3500/14786.4)*100), ayuda:"3.500 / 14.786,4 = 23,67%. El objetivo PROENCAT 2050 es 100% renovables." },
      { id:"obj", label:"Objetivo renovables PROENCAT 2050 (%)", unidad:"%", resp:()=>100 }
    ],
    pasos:"<p>Porcentaje renovables = 3.500 / 14.786,4 = 23,67%. El objetivo de la PROENCAT 2050 es un modelo basado 100% en energías renovables para 2050. Cataluña está muy por debajo del objetivo a largo plazo.</p>",
    fuente:"PROENCAT 2050 · Principio 3: Soberanía energética con energías renovables"
  },
  {
    id: "proencat-c3", categoria: "Eficiencia", tipo: "numeric", titulo: "Intensidad energética Cataluña",
    enunciado: "<p>La intensidad energética final de Cataluña era de 82,9 tep/M€ en 2005 y se ha reducido a 65,4 tep/M€ en 2019. ¿Cuál es el porcentaje de mejora y cuál es el principio de la PROENCAT 2050 relacionado?</p>",
    consigna: "<p>Calcula el porcentaje de reducción de la intensidad energética entre 2005 y 2019.</p>",
    campos: [
      { id:"reduccion", label:"Reducción intensidad energética (%)", unidad:"%", resp:()=>Math.round(((82.9-65.4)/82.9)*100), ayuda:"(82,9-65,4)/82,9 = 21,1%. El documento cita una mejora del 21,1%." },
      { id:"principio", label:"Número de principio PROENCAT", unidad:"n.º", resp:()=>7 }
    ],
    pasos:"<p>Reducción = (82,9 - 65,4) / 82,9 = 21,1%. La intensidad energética final de Cataluña ha mejorado un 21,1% en el período 2005-2019. El principio 7 de la PROENCAT 2050 es: 'Poner en primer lugar la eficiencia energética'.</p>",
    fuente:"PROENCAT 2050 · Principio 7: Eficiencia energética"
  }
];

const PROENCAT_QUIZ = [
  { q:"¿Cuál es el horizonte temporal de la PROENCAT 2050?", opciones:["2030","2040","2050","2060"], ok:2, exp:"La Prospectiva Energética de Catalunya 2050 tiene como horizonte el año 2050.", ref:"PROENCAT 2050" },
  { q:"¿Cuál es el objetivo principal de la PROENCAT 2050 respecto al clima?", opciones:["Reducción 55%","Neutralidad climática","Reducción 32%","Reducción 40%"], ok:1, exp:"Assolir la neutralitat climàtica l'any 2050 (Alcanzar la neutralidad climática en el año 2050).", ref:"PROENCAT 2050 · Principio 1" },
  { q:"¿Cuál es el modelo energético que propone la PROENCAT 2050?", opciones:["Fósil-nuclear","100% renovables","Mixto fósil-renovables","Nuclear-renovables"], ok:1, exp:"Aconseguir la sobirania energètica amb energies renovables (lograr la soberanía energética con energías renovables).", ref:"PROENCAT 2050 · Principio 3" },
  { q:"¿Cuántos principios vertebradores tiene la PROENCAT 2050?", opciones:["10","11","12","13"], ok:2, exp:"La PROENCAT 2050 establece 12 principios vertebradores del escenario objetivo.", ref:"PROENCAT 2050 · Principios vertebradores" },
  { q:"¿Cuál es el principio 7 de la PROENCAT 2050?", opciones:["Neutralidad climática","Energías renovables","Eficiencia energética","Soledad energética"], ok:2, exp:"Posar en primer lloc l'eficiència energètica (Poner en primer lugar la eficiencia energética).", ref:"PROENCAT 2050 · Principio 7" },
  { q:"¿Qué porcentaje de la producción de energía eléctrica de Cataluña en 2022 provino de renovables?", opciones:["15,6%","56,2%","18,6%","8,3%"], ok:0, exp:"Las energías renovables representaron el 15,6% de la producción de energía eléctrica en Cataluña en 2022.", ref:"PINECCAT 2030 / PROENCAT 2050 · Generación eléctrica" },
  { q:"¿Qué porcentaje del consumo de energía final de Cataluña en 2022 provino de combustibles fósiles?", opciones:["23,9%","71,4%","41,9%","30,7%"], ok:1, exp:"El 71,4% del consumo de energía final se encuentra asociado al consumo de combustibles fósiles (2022).", ref:"PINECCAT 2030 / PROENCAT 2050 · Diagnóstico energético" },
  { q:"¿Qué transporte representa el mayor consumo de energía final en Cataluña (2022)?", opciones:["Industrial","Transporte","Doméstico","Servicios"], ok:1, exp:"El sector transporte representa el 41,9% del consumo de energía final en 2022.", ref:"PINECCAT 2030 / PROENCAT 2050 · Diagnóstico energético" },
  { q:"¿Qué institución elaboró la PROENCAT 2050?", opciones:["MITECO","ICAEN","UE","UNEP"], ok:1, exp:"La Prospectiva Energética de Catalunya 2050 ha sido elaborada por el Institut Català d'Energia (ICAEN).", ref:"PROENCAT 2050 · Marco normativo" },
  { q:"¿En qué año se aprobó la PROENCAT 2050?", opciones:["2021","2022","2023","2024"], ok:2, exp:"La PROENCAT 2050 fue aprobada por l'Acord del Govern GOV/130/2023, de 13 de juny, de 2023 (1ª edición: Abril 2023).", ref:"PROENCAT 2050 · Marco normativo" }
];

const PROENCAT_CHECKLIST = [
  { grupo: "Marco normativo y objetivos", items: [
    "Verificar alineación con la Llei 16/2017 del canvi climàtic de Catalunya.",
    "Confirmar alineación con el Pacte Nacional per a la transició energètica de Catalunya.",
    "Verificar objetivo de neutralidad climática en 2050.",
    "Verificar principios vertebradores del escenario objetivo (12 principios).",
    "Verificar alineación con el Pacte Verd Europeo y el PNIEC 2023-2030."
  ] },
  { grupo: "Descarbonización y renovables", items: [
    "Verificar objetivo de neutralidad climática en 2050.",
    "Analizar abandono del modelo fósil-nuclear.",
    "Verificar objetivo de soberanía energética con renovables 100%.",
    "Analizar despliegue de energías renovables en Cataluña.",
    "Analizar autoconsumo fotovoltaico y otras renovables."
  ] },
  { grupo: "Eficiencia energética y demanda", items: [
    "Verificar principio de poner en primer lugar la eficiencia energética.",
    "Revisar mejora de intensidad energética del 21,1% (2005-2019, Cataluña).",
    "Analizar reducción de intensidad por sectores.",
    "Verificar objetivos de reducción de demanda energética."
  ] },
  { grupo: "Soberanía energética y territorio", items: [
    "Verificar objetivo de soberanía energética con renovables.",
    "Analizar minimización de la ocupación del territorio.",
    "Verificar principio de no dejar a nadie atrás (transición justa).",
    "Analizar principio de neutralidad tecnológica costo-eficiente."
  ] }
];

const PROENCAT_NORMAS = [
  { t: "PROENCAT 2050 — Prospectiva Energética de Catalunya (ICAEN)", u: "https://icaen.gencat.cat" },
  { t: "Llei 16/2017 — del canvi climàtic (Catalunya)", u: "https://boe.es/buscar/act.php?id=BOE-A-2017-10998" },
  { t: "Pacte Nacional per a la transició energètica de Catalunya", u: "https://canviclimat.gencat.cat" },
  { t: "PNIEC 2023-2030 — España (MITECO)", u: "https://www.miteco.gob.es/es/cambio-climatico/pniec/" },
  { t: "PINECCAT 2030 — Pla Integrat d'Energia i Clima de Catalunya", u: "https://icaen.gencat.cat" },
  { t: "Reglamento (UE) 2021/1119 — Ley Europea del Clima", u: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32021R1119" }
];
const PROENCAT_NORMAS_UNE = [
  "PROENCAT 2050 — Prospectiva Energética de Catalunya 2050 (ICAEN)",
  "PINECCAT 2030 — Pla Integrat d'Energia i Clima de Catalunya",
  "PNIEC 2023-2030 — Plan Nacional Integrado de Energía y Clima (España)",
  "Llei 16/2017 — del canvi climàtic (Catalunya)",
  "Pacte Nacional per a la transició energètica de Catalunya",
  "Reglamento (UE) 2021/1119 — Ley Europea del Clima"
];

Object.assign(PROENCAT_CONFIG, {
  guide: PROENCAT_GUIDE,
  tables: PROENCAT_TABLES,
  cases: PROENCAT_CASES,
  quiz: PROENCAT_QUIZ,
  checklist: PROENCAT_CHECKLIST,
  normativa: { fuentes: PROENCAT_NORMAS, normas: PROENCAT_NORMAS_UNE,
    alcance: "<p>Este asistente cubre el PROENCAT 2050 (ICAEN, Generalitat de Catalunya). No sustituye a los documentos oficiales de planificación energética.</p>" },
  searchExamples: ["neutralidad climática", "renovables", "eficiencia energética", "soberanía energética", "2050", "fósil-nuclear", "autoconsumo"]
});
