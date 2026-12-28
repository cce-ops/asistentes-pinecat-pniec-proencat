/* =========================================================================
   pinecat-engine.js — Motor de cálculo PINECCAT 2030 (Catalunya)
   Funciones puras: reciben datos y devuelven resultados. Sin DOM.
   ========================================================================= */
"use strict";

const SQRT3 = Math.sqrt(3);

/* Objetivos PINECCAT 2030 (valores orientativos del documento técnico) */
const PINECAT_OBJ = {
  reduccionGEHdifusos: 37.7,   /* % vs 2005 (España, Reglamento esfuerzos compartidos) */
  reduccionGEHetS: 70.0,       /* % vs 2005 (sectores ETS, España) */
  reduccionGETotal: 32.0,      /* % vs 1990 (emisiones brutas totales, borrador revisión PNIEC) */
  renovablesUE: 42.5,          /* % consumo final bruto UE 2030 (procurando 45%) */
  eficienciaUE: 11.7,          /* % reducción consumo final energía UE 2030 */
  consumoFinalCat2022: 14786.4 /* ktep consumo energía final Catalunya 2022 */
};

/* Cálculo de reducción de emisiones GEH sector difuso */
function gepReduccionDifusos(d) {
  const emisiones2005 = Math.max(0, Number(d.emisiones2005) || 0);
  const objetivo = PINECAT_OBJ.reduccionDifusos;
  const objetivoAbsoluto = emisiones2005 * (1 - PINECAT_OBJ.reduccionDifusos / 100);
  const reduccionActual = Math.max(0, Number(d.reduccionActual) || 0);
  const reduccionPct = emisiones2005 > 0 ? (reduccionActual / emisiones2005) * 100 : 0;
  const restante = Math.max(0, emisiones2005 - reduccionActual - objetivoAbsoluto);
  return {
    emisiones2005, objetivo: PINECAT_OBJ.reduccionDifusos, objetivoAbsoluto: objetivoAbsoluto.toFixed(1),
    reduccionActual, reduccionPct: reduccionPct.toFixed(1), restante: restante.toFixed(1),
    cumplimiento: reduccionActual >= objetivoAbsoluto,
    notas: ["Sector difuso: reducción del 37,7% en 2030 respecto a 2005 (España, Reglamento esfuerzos compartidos).",
      "Catalunya: objectiu de reducció d'emissions difúses del 37,7% respecte a 2005."]
  };
}

/* Cálculo de objetivo de renovables */
function gepRenovables(d) {
  const consumoFinal = Math.max(0, Number(d.consumoFinal) || 0);
  const renovablesActual = Math.max(0, Number(d.renovablesActual) || 0);
  const objetivo = PINECAT_OBJ.renovablesUE;
  const objetivoAbsoluto = consumoFinal * (objetivo / 100);
  const renovablesPct = consumoFinal > 0 ? (renovablesActual / consumoFinal) * 100 : 0;
  const restante = Math.max(0, objetivoAbsoluto - renovablesActual);
  return {
    consumoFinal, objetivo, renovablesActual, renovablesPct: renovablesPct.toFixed(1),
    objetivoAbsoluto: objetivoAbsoluto.toFixed(1), restante: restante.toFixed(1),
    cumplimiento: renovablesActual >= objetivoAbsoluto,
    notas: ["Energies renovables: almenys el 42,5% del consum final brut d'energia de la UE l'any 2030 (procurant incrementar-lo fins al 45%).",
      "Catalunya: objectiu d'assolir els objectius del paquet «Energia i clima 2030» de la UE."]
  };
}

/* Cálculo de eficiencia energética */
function gepEficiencia(d) {
  const consumoReferencia = Math.max(0, Number(d.consumoReferencia) || 0);
  const consumoActual = Math.max(0, Number(d.consumoActual) || 0);
  const objetivo = PINECAT_OBJ.eficienciaUE;
  const objetivoAbsoluto = consumoReferencia * (1 - objetivo / 100);
  const reduccionPct = consumoReferencia > 0 ? ((consumoReferencia - consumoActual) / consumoReferencia) * 100 : 0;
  const restante = Math.max(0, objetivoAbsoluto - consumoActual);
  return {
    consumoReferencia, consumoActual, objetivo, objetivoAbsoluto: objetivoAbsoluto.toFixed(1),
    reduccionPct: reduccionPct.toFixed(1), restante: restante.toFixed(1),
    cumplimiento: consumoActual <= objetivoAbsoluto,
    notas: ["Eficiència energètica: reducció del consum d'energia final mínim del 11,7% l'any 2030, en relació amb les projeccions de l'escenari de referència del 2020.",
      "Catalunya: millorar la intensitat energètica (quantitat d'energia necessària per obtenir una unitat productiva)."]
  };
}

/* Cálculo de autoconsumo fotovoltaico */
function gepAutoconsumo(d) {
  const potenciaActual = Math.max(0, Number(d.potenciaActual) || 0); /* MW */
  const objetivo = Math.max(0, Number(d.objetivo) || 0); /* MW */
  const cumplimiento = potenciaActual >= objetivo;
  return {
    potenciaActual, objetivo, restante: Math.max(0, objetivo - potenciaActual),
    cumplimiento,
    notas: ["Autoconsum fotovoltaic a Catalunya: 475,6 MW l'any 2022, assolint els 736,6 MW si es considera el total de les instal·lacions fotovoltaiques.",
      "Primeres estimacions: 990,5 MW d'autoconsum fotovoltaic a final de 2023, superant els 1.200 MW de potència total fotovoltaica."]
  };
}

/* Cálculo de mezcla de generación eléctrica */
function gepMezclaGeneracion(d) {
  const total = Math.max(0, Number(d.total) || 0); /* GWh */
  const renovables = Math.max(0, Number(d.renovables) || 0); /* GWh */
  const noRenovables = Math.max(0, Number(d.noRenovables) || 0); /* GWh */
  const renovablesPct = total > 0 ? (renovables / total) * 100 : 0;
  const noRenovablesPct = total > 0 ? (noRenovables / total) * 100 : 0;
  return {
    total, renovables, noRenovables, renovablesPct: renovablesPct.toFixed(1), noRenovablesPct: noRenovablesPct.toFixed(1),
    notas: ["Producció bruta d'energia elèctrica a Catalunya l'any 2022: 44.535,8 GWh.",
      "Energia nuclear: 56,2% de la producció total. Ciclos combinats: 18,6%. Cogeneració: 8,3%.",
      "Energia hidrolèctrica: 6,8%. Energia eòlica: 5,8%. Renovables total: 15,6% l'any 2022.",
      "Energies no renovables: 84,4% l'any 2022."]
  };
}


