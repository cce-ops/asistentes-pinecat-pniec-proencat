/* =========================================================================
   pniec-app.js — Interfaz de los calculadores PNIEC 2030
   ========================================================================= */
"use strict";

(function () {
  const $ = (s, root) => (root || document).querySelector(s);
  const $$ = (s, root) => Array.from((root || document).querySelectorAll(s));
  function kv(pares) {
    return `<dl class="kv">${pares.map(([k, v]) => `<div class="kv-row"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  }
  function seccion(titulo, contenido) { return `<h3>${titulo}</h3>${contenido}`; }

  function mountObjectius(panel) {
    panel.innerHTML = `<div class="calc-layout">
      <form id="formObj" class="card form-card" autocomplete="off">
        <h2>Objetivos PNIEC 2030 (España)</h2>
        <p class="hint">Cálculo de reducción de emisiones, renovables y eficiencia energética.</p>
        <div class="field-grid">
          <label class="fld">
            <span>Emisiones GEH 1990 (MtCO₂eq) <span class="help" data-help-text="Emisiones de GEH totales en 1990.">?</span></span>
            <input id="objEm1990" type="number" min="0" step="1" placeholder="Ej. 350">
          </label>
          <label class="fld">
            <span>Emisiones actuales (MtCO₂eq) <span class="help" data-help-text="Emisiones actuales de GEH totales.">?</span></span>
            <input id="objEmAct" type="number" min="0" step="1" placeholder="Ej. 238">
          </label>
        </div>
        <div class="field-grid">
          <label class="fld">
            <span>Consumo final de energía (Mtep) <span class="help" data-help-text="Consumo final de energía total en Mtep.">?</span></span>
            <input id="objCons" type="number" min="0" step="1" placeholder="Ej. 100000">
          </label>
          <label class="fld">
            <span>Renovables actuales (Mtep) <span class="help" data-help-text="Energías renovables actuales en Mtep.">?</span></span>
            <input id="objRenAct" type="number" min="0" step="1" placeholder="Ej. 42500">
          </label>
        </div>
        <div class="field-grid">
          <label class="fld">
            <span>Consumo de referencia (Mtep) <span class="help" data-help-text="Consumo de referencia para eficiencia energética.">?</span></span>
            <input id="objEfRef" type="number" min="0" step="1" placeholder="Ej. 120000">
          </label>
          <label class="fld">
            <span>Consumo actual (Mtep) <span class="help" data-help-text="Consumo actual de energía final.">?</span></span>
            <input id="objEfAct" type="number" min="0" step="1" placeholder="Ej. 106000">
          </label>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-primary" id="btnObj">Calcular objetivos</button>
          <button type="button" class="btn" id="btnObjReset">Limpiar</button>
        </div>
      </form>
      <div class="card result" id="resObj">
        <div class="result-placeholder"><strong>Resultado</strong><p>Rellene los datos y pulse <strong>Calcular objetivos</strong>.</p></div>
      </div>
    </div>`;

    $("#btnObjReset").addEventListener("click", () => {
      $("#formObj").reset();
      $("#resObj").innerHTML = `<div class="result-placeholder"><strong>Resultado</strong><p>Rellene los datos y pulse <strong>Calcular objetivos</strong>.</p></div>`;
    });
    $("#btnObj").addEventListener("click", () => {
      const d = { emisiones1990: $("#objEm1990").value, emisionesActual: $("#objEmAct").value, consumoFinal: $("#objCons").value, renovablesActual: $("#objRenAct").value, consumoReferencia: $("#objEfRef").value, consumoActual: $("#objEfAct").value };
      if (!d.emisiones1990 || !d.consumoFinal || !d.consumoReferencia) {
        $("#resObj").innerHTML = `<p class="aviso">Rellene los campos obligatorios.</p>`; return;
      }
      const r1 = pniecReduccionGEH(d);
      const r2 = pniecRenovables(d);
      const r3 = pniecEficiencia(d);
      $("#resObj").innerHTML = `
        <h3>Objetivos PNIEC 2030</h3>
        ${seccion("Reducción emisiones GEH totales", kv([
          ["Emisiones 1990", `${Norma.fmt(r1.emisiones1990)} MtCO₂eq`],
          ["Emisiones actuales", `${Norma.fmt(r1.emisionesActual)} MtCO₂eq`],
          ["Objetivo reducción", `${r1.objetivo}%`],
          ["Emisiones objetivo absoluto", `${r1.objetivoAbsoluto} MtCO₂eq`],
          ["Reducción actual (%)", `${r1.reduccionPct}%`],
          ["Restante por alcanzar", `${r1.restante} MtCO₂eq`]
        ]))}<p class="${r1.cumplimiento ? "case-success" : "case-retry"}">${r1.cumplimiento ? "Cumple el objetivo de reducción." : "No cumple aún el objetivo de reducción."}</p>
        ${seccion("Energías renovables", kv([
          ["Consumo final", `${Norma.fmt(r2.consumoFinal)} Mtep`],
          ["Renovables actuales", `${Norma.fmt(r2.renovablesActual)} Mtep`],
          ["Objetivo renovables", `${r2.objetivo}%`],
          ["Renovables actuales (%)", `${r2.renovablesPct}%`],
          ["Objetivo absoluto", `${r2.objetivoAbsoluto} Mtep`],
          ["Restante por alcanzar", `${r2.restante} Mtep`]
        ]))}<p class="${r2.cumplimiento ? "case-success" : "case-retry"}">${r2.cumplimiento ? "Cumple el objetivo de renovables." : "No cumple aún el objetivo de renovables."}</p>
        ${seccion("Eficiencia energética", kv([
          ["Consumo de referencia", `${Norma.fmt(r3.consumoReferencia)} Mtep`],
          ["Consumo actual", `${Norma.fmt(r3.consumoActual)} Mtep`],
          ["Objetivo reducción", `${r3.objetivo}%`],
          ["Reducción actual (%)", `${r3.reduccionPct}%`],
          ["Consumo objetivo absoluto", `${r3.objetivoAbsoluto} Mtep`],
          ["Restante por alcanzar", `${r3.restante} Mtep`]
        ]))}<p class="${r3.cumplimiento ? "case-success" : "case-retry"}">${r3.cumplimiento ? "Cumple el objetivo de eficiencia." : "No cumple aún el objetivo de eficiencia."}</p>`;
    });
  }

  const MOUNTES = { objectius: mountObjectius };
  window.PNIEC_APP = { mount(panel, tabId) { const m = MOUNTES[tabId]; if (m) m(panel); } };
})();
