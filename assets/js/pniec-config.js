/* =========================================================================
   pniec-config.js — Configuración del asistente PNIEC 2030 (para core.js)
   ========================================================================= */
"use strict";

const PNIEC_CONFIG = {
  id: "pniec",
  title: "Asistente PNIEC 2030 · Plan Nacional Integrado de Energía y Clima",
  description: "Plan Nacional Integrado de Energía y Clima 2023-2030: objetivos, dimensiones, políticas y medidas, renovables, eficiencia energética y seguridad de suministro. Sin API key.",
  badge: "PNIEC 2030 · España",
  short: "Plan Nacional Integrado de Energía y Clima 2023-2030",
  footerNote: "Datos extraídos del PNIEC 2023-2030 (MITECO, Ministerio para la Transición Ecológica y el Reto Demográfico), PINECCAT 2030 y PROENCAT 2050. Uso personal; no sustituye a los documentos oficiales.",
  hero: {
    eyebrow: "PNIEC 2030 · Plan Nacional Integrado de Energía y Clima",
    title: "Cuaderno técnico PNIEC 2030",
    lede: "Objetivos y políticas del Plan Nacional Integrado de Energía y Clima de España 2023-2030: descarbonización, eficiencia energética, seguridad de suministro, mercado interior de la energía e I+D+I. Todo se calcula en el navegador, sin conexión ni API key.",
    note: "Selecciona una pestaña del menú superior. Usa el buscador global (/) para saltar a tablas, casos o preguntas del cuestionario.",
    facts: [
      { k: "Norma", v:"PNIEC 2023-2030 <small>MITECO / IDAE</small>" },
      { k: "Horitzó", v:"2030 <small>· Neutralitat climàtica 2050</small>" },
      { k: "GEH", v:"Reducció <small>emissions ESPanya</small>" },
      { k: "Dimensiones", v:"5 <small>dimensións UE</small>" }
    ],
    ctas: [
      { label: "Objetivos 2030", tab: "objectius" },
      { label: "Guía PNIEC", tab: "guia" }
    ]
  },
  tabs: [
    { id: "objectius", label: "Objetivos 2030", kind: "mount", mount: null },
    { id: "dimensiones", label: "Dimensiones", kind: "mount", mount: null },
    { id: "politicas", label: "Políticas y medidas", kind: "mount", mount: null },
    { id: "renovables", label: "Energías renovables", kind: "mount", mount: null },
    { id: "eficiencia", label: "Eficiencia energética", kind: "mount", mount: null },
    { id: "figuras", label: "Gráficos originales", kind: "mount", mount: null },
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
  searchExamples: ["descarbonización", "renovables", "eficiencia energética", "seguridad de suministro", "PNIEC 2030", "autoconsumo", "movilidad sostenible"]
};
