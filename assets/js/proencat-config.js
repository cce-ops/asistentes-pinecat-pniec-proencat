/* =========================================================================
   proencat-config.js — Configuración del asistente PROENCAT 2050 (para core.js)
   ========================================================================= */
"use strict";

const PROENCAT_CONFIG = {
  id: "proencat",
  title: "Asistente PROENCAT 2050 · Prospectiva Energética de Catalunya",
  description: "Prospectiva Energética de Catalunya 2050 (ICAEN): principios vertebradores, escenario objetivo, neutralidad climática, renovables, eficiencia energética y soberanía energética. Sin API key.",
  badge: "PROENCAT 2050 · Catalunya",
  short: "Prospectiva Energética de Catalunya 2050",
  footerNote: "Datos extraídos del PROENCAT 2050 (ICAEN, Institut Català d'Energia), abril 2023. Uso personal; no sustituye a los documentos oficiales.",
  hero: {
    eyebrow: "PROENCAT 2050 · Prospectiva Energética de Catalunya",
    title: "Cuaderno técnico PROENCAT 2050",
    lede: "Prospectiva energética de Catalunya a 2050: neutralidad climática, abandono del modelo fósil-nuclear, soberanía energética con renovables y eficiencia energética. Todo se calcula en el navegador, sin conexión ni API key.",
    note: "Selecciona una pestaña del menú superior. Usa el buscador global (/) para saltar a tablas, casos o preguntas del cuestionario.",
    facts: [
      { k: "Norma", v:"PROENCAT 2050 <small>ICAEN / Generalitat de Catalunya</small>" },
      { k: "Horitzó", v:"2050 <small>· Neutralitat climàtica</small>" },
      { k: "Model", v:"100% <small>renovables</small>" },
      { k: "Principis", v:"12 <small>principis vertebradors</small>" }
    ],
    ctas: [
      { label: "Objetivos 2050", tab: "objectius" },
      { label: "Guía PROENCAT", tab: "guia" }
    ]
  },
  tabs: [
    { id: "objectius", label: "Objetivos 2050", kind: "mount", mount: null },
    { id: "principios", label: "Principios vertebradores", kind: "mount", mount: null },
    { id: "escenario", label: "Escenario objetivo", kind: "mount", mount: null },
    { id: "renovables", label: "Energías renovables", kind: "mount", mount: null },
    { id: "eficiencia", label: "Eficiencia energética", kind: "mount", mount: null },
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
  searchExamples: ["neutralidad climática", "renovables", "eficiencia energética", "soberanía energética", "2050", "fósil-nuclear", "autoconsumo"]
};
