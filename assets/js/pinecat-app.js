/* =========================================================================
   pinecat-app.js — Interfaz de los calculadores PINECCAT 2030
   ========================================================================= */
"use strict";

(function () {
  const $ = (s, root) => (root || document).querySelector(s);
  const $$ = (s, root) => Array.from((root || document).querySelectorAll(s));

  function kv(pares) {
    return `<dl class="kv">${pares.map(([k, v]) => `<div class="kv-row"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  }
  function ul(items) { return `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`; }
  function seccion(titulo, contenido) { return `<h3>${titulo}</h3>${contenido}`; }

  function mountObjectius(panel) {
    panel.innerHTML = `<div class="calc-layout">
      <form id="formObj" class="card form-card" autocomplete="off">
        <h2>Objectius energètics i climàtics a 2030 (PINECCAT)</h2>
        <p class="hint">Càlcul de reducció d'emissions de GEH, renovables i eficiència energètica.</p>
        <div class="field-grid">
          <label class="fld">
            <span>Emissions GEH difusos 2005 (MtCO₂eq) <span class="help" data-help-text="Emissions de GEH del sector difús a l'any 2005, en MtCO₂eq.">?</span></span>
            <input id="objEm2005" type="number" min="0" step="1" placeholder="Ej. 100">
          </label>
          <label class="fld">
            <span>Emissions actuals (MtCO₂eq) <span class="help" data-help-text="Emissions actuals de GEH del sector difús.">?</span></span>
            <input id="objEmAct" type="number" min="0" step="1" placeholder="Ej. 60">
          </label>
        </div>
        <div class="field-grid">
          <label class="fld">
            <span>Consum final d'energia (Mtep) <span class="help" data-help-text="Consum final d'energia total en Mtep.">?</span></span>
            <input id="objCons" type="number" min="0" step="1" placeholder="Ej. 15000">
          </label>
          <label class="fld">
            <span>Energies renovables actuals (Mtep) <span class="help" data-help-text="Energies renovables actuals en Mtep.">?</span></span>
            <input id="objRenAct" type="number" min="0" step="1" placeholder="Ej. 3000">
          </label>
        </div>
        <div class="field-grid">
          <label class="fld">
            <span>Consum de referência (Mtep) <span class="help" data-help-text="Consum de referencia per a l'eficiència energètica.">?</span></span>
            <input id="objEfRef" type="number" min="0" step="1" placeholder="Ej. 10000">
          </label>
          <label class="fld">
            <span>Consum actual (Mtep) <span class="help" data-help-text="Consum actual d'energia final.">?</span></span>
            <input id="objEfAct" type="number" min="0" step="1" placeholder="Ej. 8800">
          </label>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="btnObj">Calcular objectius</button>
          <button type="button" class="btn" id="btnObjReset">Netegar</button>
        </div>
      </form>
      <div class="card result" id="resObj">
        <div class="result-placeholder"><strong>Resultat</strong><p>Ompliu les dades i pulse <strong>Calcular objectius</strong>.</p></div>
      </div>
    </div>`;

    $("#btnObjReset").addEventListener("click", () => {
      $("#formObj").reset();
      $("#resObj").innerHTML = `<div class="result-placeholder"><strong>Resultat</strong><p>Ompliu les dades i pulse <strong>Calcular objectius</strong>.</p></div>`;
    });
    $("#btnObj").addEventListener("click", () => {
      const d = { emisiones2005: $("#objEm2005").value, reduccionActual: $("#objEmAct").value, consumoFinal: $("#objCons").value, renovablesActual: $("#objRenAct").value, consumoReferencia: $("#objEfRef").value, consumoActual: $("#objEfAct").value };
      if (!d.emisiones2005 || !d.consumoFinal || !d.consumoReferencia) {
        $("#resObj").innerHTML = `<p class="aviso">Ompli els camps obligatoris.</p>`; return;
      }
      const r1 = gepReduccionDifusos(d);
      const r2 = gepRenovables(d);
      const r3 = gepEficiencia(d);
      $("#resObj").innerHTML = `
        <h3>Objectius PINECCAT 2030</h3>
        ${seccion("Reducció emissions GEH difúsos", kv([
          ["Emissions 2005", `${Norma.fmt(r1.emisiones2005)} MtCO₂eq`],
          ["Emissions actuals", `${Norma.fmt(r1.reduccionActual)} MtCO₂eq`],
          ["Objectiu reducció", `${r1.objetivo}%`],
          ["Reducció absoluta objectiu", `${r1.objetivoAbsoluto} MtCO₂eq`],
          ["Reducció actual (%)", `${r1.reduccionPct}%`],
          ["Restant per assolir", `${r1.restant} MtCO₂eq`]
        ]))}<p class="${r1.cumplimiento ? "case-success" : "case-retry"}">${r1.cumplimiento ? "Cumpli l'objectiu de reducció." : "No arriba encara a l'objectiu de reducció."}</p>
        ${seccion("Energies renovables", kv([
          ["Consum final", `${Norma.fmt(r2.consumoFinal)} Mtep`],
          ["Renovables actuals", `${Norma.fmt(r2.renovablesActual)} Mtep`],
          ["Objectiu renovables", `${r2.objetivo}%`],
          ["Renovables actuals (%)", `${r2.renovablesPct}%`],
          ["Objectiu absolut", `${r2.objetivoAbsoluto} Mtep`],
          ["Restant per assolir", `${r2.restant} Mtep`]
        ]))}<p class="${r2.cumplimiento ? "case-success" : "case-retry"}">${r2.cumplimiento ? "Cumpli l'objectiu de renovables." : "No arriba encara a l'objectiu de renovables."}</p>
        ${seccion("Eficiència energètica", kv([
          ["Consum de referència", `${Norma.fmt(r3.consumoReferencia)} Mtep`],
          ["Consum actual", `${Norma.fmt(r3.consumoActual)} Mtep`],
          ["Objectiu reducció", `${r3.objetivo}%`],
          ["Reducció actual (%)", `${r3.reduccionPct}%`],
          ["Consum objectiu absolut", `${r3.objetivoAbsoluto} Mtep`],
          ["Restant per assolir", `${r3.restant} Mtep`]
        ]))}<p class="${r3.cumplimiento ? "case-success" : "case-retry"}">${r3.cumplimiento ? "Cumpli l'objectiu d'eficiència." : "No arriba encara a l'objectiu d'eficiència."}</p>`;
    });
  }

  const MOUNTES = { objectius: mountObjectius };
  window.PINECAT_APP = { mount(panel, tabId) { const m = MOUNTES[tabId]; if (m) m(panel); } };
})();
