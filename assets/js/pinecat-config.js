/* =========================================================================
   pinecat-config.js — Configuración del asistente PINECCAT 2030 (para core.js)
   ========================================================================= */
"use strict";

const PINECAT_CONFIG = {
  id: "pinecat",
  title: "Asistente PINECCAT 2030 · Pla Integrat d'Energia i Clima de Catalunya",
  description: "Pla Integrat d'Energia i Clima de Catalunya 2030: objetivos, sectores, emisiones de GEH, renovables, eficiencia energética y ruta de aplicación. Sin API key.",
  badge: "PINECCAT 2030 · Catalunya",
  short: "Pla Integrat d'Energia i Clima de Catalunya 2030",
  footerNote: "Datos extraídos del PINECCAT 2030 (Generalitat de Catalunya, ICAEN/OCCC), PNIEC 2023-2027 y PROENCAT 2050. Uso personal; no sustituye a los documentos oficiales.",
  hero: {
    eyebrow: "PINECCAT 2030 · Pla Integrat d'Energia i Clima de Catalunya",
    title: "Cuaderno técnico PINECCAT 2030",
    lede: "Objetivos energéticos y climáticos de Catalunya a 2030: reducción de emisiones de GEH, energías renovables, eficiencia energética, seguridad de suministro y sectores estratégicos. Todo se calcula en el navegador, sin conexión ni API key.",
    note: "Selecciona una pestaña del menú superior. Usa el buscador global (/) para saltar a tablas, casos o preguntas del cuestionario.",
    facts: [
      { k: "Norma", v:"PINECCAT 2030 <small>Generalitat de Catalunya</small>" },
      { k: "Horitzó", v:"2030 <small>· Neuutralitat climàtica</small>" },
      { k: "GEH", v:"-37,7% <small>sectors difusos vs 2005</small>" },
      { k: "Renovables", v:"42,5% <small>UE 2030</small>" }
    ],
    ctas: [
      { label: "Objectius 2030", tab: "objectius" },
      { label: "Guía PINECCAT", tab: "guia" }
    ]
  },
  tabs: [
    { id: "objectius", label: "Objectius 2030", kind: "mount", mount: null },
    { id: "sectors", label: "Sectors energètics", kind: "mount", mount: null },
    { id: "emissions", label: "Emissions de GEH", kind: "mount", mount: null },
    { id: "renovables", label: "Energies renovables", kind: "mount", mount: null },
    { id: "eficiencia", label: "Eficiència energètica", kind: "mount", mount: null },
    { id: "figuras", label: "Gràfics originals", kind: "mount", mount: null },
    { id: "guia", label: "Guía", kind: "guide" },
    { id: "tablas", label: "Tablas", kind: "tablas" },
    { id: "casos", label: "Casos corregidos", kind: "casos" },
    { id: "cuestionario", label: "Cuestionario", kind: "cuestionario" },
    { id: "checklist", label: "Checklist", kind: "checklist" },
    { id: "normativa", label: "Normativa", kind: "normativa" },
    { id: "buscar", label: "Buscar", kind: "buscar" }
  ],
  guide: [],
  tables: [],
  cases: [],
  quiz: [],
  checklist: [],
  normativa: { fuentes: [], normas: [], alcance: "" },
  searchExamples: ["neutralitat climàtica", "renovables", "eficiència", "sector difús", "GEH", "autoconsum", "transició energètica"]
};
