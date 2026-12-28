/* =========================================================================
   proencat-app.js — Interfaz de los calculadores PROENCAT 2050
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
        <h2>Objetivos PROENCAT 2050 (Catalunya)</h2>
        <p class="hint">Cálculo de neutralidad climática, renovables y eficiencia energética.</p>
        <div class="field-grid">
          <label class="fld">
            <span>Emisiones actuales (MtCO₂eq) <span class="help" data-help-text="Emisiones actuales de GEH totales.">?</span></span>
            <input id="objEmAct" type="number" min="0" step="1" placeholder="Ej. 50">
          </label>
        </div>
        <div class="field-grid">
          <label class="fld">
            <span>Energía renovables (Mtep) <span class="help" data-help-text="Energía renovables en Mtep.">?</span></span>
            <input id="objRen" type="number" min="0" step="1" placeholder="Ej. 5000">
          </label>
          <label class="fld">
            <span>Energía total (Mtep) <span class="help" data-help-text="Energía total en Mtep.">?</span></span>
            <input id="objTot" type="number" min="0" step="1" placeholder="Ej. 10000">
          </label>
        </div>
        <div class="field-grid">
          <label class="fld">
            <span>Intensidad energética actual (tep/M€) <span class="help" data-help-text="Intensidad energética actual en tep/M€.">?</span></span>
            <input id="objIntAct" type="number" min="0" step="0,1" placeholder="Ej. 65,4">
          </label>
          <label class="fld">
            <span>Intensidad de referencia (tep/M€) <span class="help" data-help-text="Intensidad energética de referencia.">?</span></span>
            <input id="objIntRef" type="number" min="0" step="0,1" placeholder="Ej. 82,9">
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
      const d = { emisionesActual: $("#objEmAct").value, energiaRenovables: $("#objRen").value, energiaTotal: $("#objTot").value, intensidadActual: $("#objIntAct").value, intensidadReferencia: $("#objIntRef").value };
      if (!d.emisionesActual || !d.energiaTotal || !d.intensidadReferencia) {
        $("#resObj").innerHTML = `<p class="aviso">Rellene los campos obligatorios.</p>`; return;
      }
      const r1 = proencatNeutralidad(d);
      const r2 = proencatRenovables(d);
      const r3 = proencatEficiencia(d);
      $("#resObj").innerHTML = `
        <h3>Objetivos PROENCAT 2050</h3>
        ${seccion("Neutralidad climática", kv([
          ["Emisiones actuales", `${Norma.fmt(r1.emisionesActual)} MtCO₂eq`],
          ["Emisiones objetivo", `${r1.objetivo} MtCO₂eq`],
          ["Reducción requerida (%)", `${r1.reduccionPct}%`],
          ["Año objetivo", `${r1.anio}`]
        ]))}<p class="${r1.cumplimiento ? "case-success" : "case-retry"}">${r1.cumplimiento ? "Ya cumple el objetivo de neutralidad climática." : "Todavía no ha alcanzado la neutralidad climática."}</p>
        ${seccion("Energías renovables", kv([
          ["Energía total", `${Norma.fmt(r2.energiaTotal)} Mtep`],
          ["Energía renovables", `${Norma.fmt(r2.energiaRenovables)} Mtep`],
          ["Porcentaje renovables (%)", `${r2.pct}%`],
          ["Objetivo renovables", `${r2.objetivo}%`],
          ["Restante por alcanzar", `${r2.restante} Mtep`]
        ]))}<p class="${r2.cumplimiento ? "case-success" : "case-retry"}">${r2.cumplimiento ? "Ya cumple el objetivo de renovables." : "Todavía no ha alcanzado el objetivo de renovables."}</p>
        ${seccion("Eficiencia energética", kv([
          ["Intensidad actual", `${Norma.fmt(r3.intensidadActual)} tep/M€`],
          ["Intensidad de referencia", `${Norma.fmt(r3.intensidadReferencia)} tep/M€`],
          ["Reducción actual (%)", `${r3.reduccionPct}%`]
        ]))}<p class="case-info">${r3.notas.join(" ")}</p>`;
    });
  }

  const MOUNTES = { objectius: mountObjectius };
  window.PROENCAT_APP = { mount(panel, tabId) { const m = MOUNTES[tabId]; if (m) m(panel); } };
})();
