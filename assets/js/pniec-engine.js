/* =========================================================================
   pniec-engine.js — Motor de cálculo PNIEC 2030 (España)
   Funciones puras: reciben datos y devuelven resultados. Sin DOM.
   ========================================================================= */
"use strict";

const SQRT3 = Math.sqrt(3);

/* Objetivos PNIEC 2030 (valores orientativos del documento) */
const PNIEC_OBJ = {
  reduccionGEH: 32.0,      /* % vs 1990 emisiones brutas totales (borrador revisión PNIEC) */
  renovables: 42.5,        /* % consumo final bruto de energía UE 2030 */
  eficiencia: 11.7,        /* % reducción consumo final energía UE 2030 */
  emisiones2005Ref: 100    /* referencia índice 100 = 2005 */
};

/* Cálculo de reducción de emisiones GEH totales */
function pniecReduccionGEH(d) {
  const emisiones1990 = Math.max(0, Number(d.emisiones1990) || 0);
  const emisionesActual = Math.max(0, Number(d.emisionesActual) || 0);
  const objetivo = PNIEC_OBJ.reduccionGEH;
  const objetivoAbsoluto = emisiones1990 * (1 - objetivo / 100);
  const reduccionPct = emisiones1990 > 0 ? ((emisiones1990 - emisionesActual) / emisiones1990) * 100 : 0;
  const restante = Math.max(0, objetivoAbsoluto - emisionesActual);
  return {
    emisiones1990, emisionesActual, objetivo, objetivoAbsoluto: objetivoAbsoluto.toFixed(1),
    reduccionPct: reduccionPct.toFixed(1), restante: restante.toFixed(1),
    cumplimiento: emisionesActual <= objetivoAbsoluto,
    notas: ["España: reducción del 32% de emisiones totales (brutas) de GEH en 2030 respecto a 1990 (borrador revisión PNIEC).",
      "Sectores difusos: 43% reducción; sectores ETS: 70% reducción (respecto a 2005)."]
  };
}

/* Cálculo de renovables */
function pniecRenovables(d) {
  const consumoFinal = Math.max(0, Number(d.consumoFinal) || 0);
  const renovablesActual = Math.max(0, Number(d.renovablesActual) || 0);
  const objetivo = PNIEC_OBJ.renovables;
  const objetivoAbsoluto = consumoFinal * (objetivo / 100);
  const renovablesPct = consumoFinal > 0 ? (renovablesActual / consumoFinal) * 100 : 0;
  const restante = Math.max(0, objetivoAbsoluto - renovablesActual);
  return {
    consumoFinal, renovablesActual, objetivo, renovablesPct: renovablesPct.toFixed(1),
    objetivoAbsoluto: objetivoAbsoluto.toFixed(1), restante: restante.toFixed(1),
    cumplimiento: renovablesActual >= objetivoAbsoluto,
    notas: ["Renovables: al menos el 42,5% del consumo final bruto de energía de la UE en 2030 (procurando el 45%).",
      "España: primera de las grandes economías europeas en superar el 50% de generación renovable (2023)."]
  };
}

/* Cálculo de eficiencia energética */
function pniecEficiencia(d) {
  const consumoReferencia = Math.max(0, Number(d.consumoReferencia) || 0);
  const consumoActual = Math.max(0, Number(d.consumoActual) || 0);
  const objetivo = PNIEC_OBJ.eficiencia;
  const objetivoAbsoluto = consumoReferencia * (1 - objetivo / 100);
  const reduccionPct = consumoReferencia > 0 ? ((consumoReferencia - consumoActual) / consumoReferencia) * 100 : 0;
  const restante = Math.max(0, objetivoAbsoluto - consumoActual);
  return {
    consumoReferencia, consumoActual, objetivo, objetivoAbsoluto: objetivoAbsoluto.toFixed(1),
    reduccionPct: reduccionPct.toFixed(1), restante: restante.toFixed(1),
    cumplimiento: consumoActual <= objetivoAbsoluto,
    notas: ["Eficiencia energética: reducción del consumo de energía final mínimamente del 11,7% en 2030, en relación con las proyecciones del escenario de referencia de 2020.",
      "España: objetivo nacional de eficiencia energética a 2030."]
  };
}

/* Cálculo de movilidad sostenible */
function pniecMovilidad(d) {
  const vehiculosTotal = Math.max(0, Number(d.vehiculosTotal) || 0);
  const vehiculosElectricos = Math.max(0, Number(d.vehiculosElectricos) || 0);
  const pct = vehiculosTotal > 0 ? (vehiculosElectricos / vehiculosTotal) * 100 : 0;
  return {
    vehiculosTotal, vehiculosElectricos, pct: pct.toFixed(1),
    notas: ["Estrategia Movilidad Sostenible 2030: impulso a la movilidad eléctrica y al transporte público.",
      "Bonificación al transporte público: incremento de usuarios del 29% respecto a antes de la pandemia."]
  };
}


