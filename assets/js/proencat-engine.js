/* =========================================================================
   proencat-engine.js — Motor de cálculo PROENCAT 2050 (Catalunya)
   Funciones puras: reciben datos y devuelven resultados. Sin DOM.
   ========================================================================= */
"use strict";

/* Objetivos PROENCAT 2050 (valores orientativos del documento) */
const PROENCAT_OBJ = {
  neutralidadClimatica: 2050,  /* año objetivo */
  renovables: 100,             /* % modelo 100% renovables */
  eficiencia: 100              /* % eficiencia energética objetivo */
};

/* Cálculo de neutralidad climática */
function proencatNeutralidad(d) {
  const emisionesActual = Math.max(0, Number(d.emisionesActual) || 0);
  const objetivo = 0; /* emisiones netas cero */
  const reduccionPct = emisionesActual > 0 ? 100 : 0;
  return {
    emisionesActual, objetivo, reduccionPct: reduccionPct.toFixed(1),
    anio: PROENCAT_OBJ.neutralidadClimatica,
    cumplimiento: emisionesActual <= 0,
    notas: ["Assolir la neutralitat climàtica l'any 2050.",
      "Catalunya pot assolir la neutralitat climàtica l'any 2050 aplicant principis vertebradors i definint estratègies a llarg termini."]
  };
}

/* Cálculo de renovables */
function proencatRenovables(d) {
  const energiaTotal = Math.max(0, Number(d.energiaTotal) || 0);
  const energiaRenovables = Math.max(0, Number(d.energiaRenovables) || 0);
  const pct = energiaTotal > 0 ? (energiaRenovables / energiaTotal) * 100 : 0;
  const objetivo = 100;
  const restante = Math.max(0, energiaTotal - energiaRenovables);
  return {
    energiaTotal, energiaRenovables, pct: pct.toFixed(1), objetivo,
    restante: restante.toFixed(1), cumplimiento: pct >= 100,
    notas: ["Aconseguir la sobirania energètica amb energies renovables.",
      "Model basat 100% en les energies renovables desitjablement a l'horitzó 2050."]
  };
}

/* Cálculo de eficiencia energética */
function proencatEficiencia(d) {
  const intensidadActual = Math.max(0, Number(d.intensidadActual) || 0); /* tep/M€ */
  const intensidadReferencia = Math.max(0, Number(d.intensidadReferencia) || 0); /* tep/M€ */
  const reduccionPct = intensidadReferencia > 0 ? ((intensidadReferencia - intensidadActual) / intensidadReferencia) * 100 : 0;
  return {
    intensidadActual, intensidadReferencia, reduccionPct: reduccionPct.toFixed(1),
    notas: ["Posar en primer lloc l'eficiència energètica.",
      "Intensitat energètica final: reducció del 21,1% en el període 2005-2019 a Catalunya."]
  };
}

/* Cálculo de soberanía energética */
function proencatSoberania(d) {
  const energiaRenovables = Math.max(0, Number(d.energiaRenovables) || 0);
  const energiaTotal = Math.max(0, Number(d.energiaTotal) || 0);
  const pct = energiaTotal > 0 ? (energiaRenovables / energiaTotal) * 100 : 0;
  return {
    energiaRenovables, energiaTotal, pct: pct.toFixed(1),
    notas: ["Aconseguir la sobirania energètica amb energies renovables.",
      "Minimitzar l'ocupació del territori.",
      "No deixar ningú enrere."]
  };
}


