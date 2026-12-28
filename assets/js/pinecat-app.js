/* =========================================================================
   pinecat-app.js — Interfaz de los calculadores y secciones PINECCAT 2030
   ========================================================================= */
"use strict";

(function () {
  const $ = (s, root) => (root || document).querySelector(s);

  function kv(pares) {
    return `<dl class="kv">${pares.map(([k, v]) => `<div class="kv-row"><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  }
  function ul(items) { return `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`; }
  function seccion(titulo, contenido) { return `<h3>${titulo}</h3>${contenido}`; }
  function tabla(id) {
    const t = (PINECAT_TABLES || []).find((x) => x.id === id);
    if (!t) return "";
    return `<div class="tabla-wrap"><table class="tabla">
      <caption>${t.titulo} <span class="cap-norma">· ${t.norma}</span></caption>
      <thead><tr>${t.cab.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead>
      <tbody>${t.filas.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>${(t.notas || []).length ? `<div class="tbl-notas"><strong>Notas.</strong><ul>${t.notas.map((n) => `<li>${n}</li>`).join("")}</ul></div>` : ""}`;
  }
  function diagrama(titulo, svg, caption) {
    return `<figure class="diagram"><div class="diagram-head"><span class="fig-title">${titulo}</span></div>
      <div class="diagram-frame" role="img" aria-label="${titulo}">${svg}</div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
  }
  function svgBarras(titulo, filas, color) {
    const h = 34, top = 30, w = 620, labelW = 255, barMax = 260;
    const max = Math.max.apply(null, filas.map((f) => Number(f[1]) || 0).concat([1]));
    const svgH = top + filas.length * h + 14;
    return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${svgH}' role='img' aria-label='${titulo}'>
      <text x='12' y='19' font-family='sans-serif' font-size='12' font-weight='bold' fill='#1f2937'>${titulo}</text>
      ${filas.map((f, i) => {
        const y = top + i * h, bw = Math.max(2, (Number(f[1]) || 0) / max * barMax);
        return `<text x='12' y='${y + 20}' font-family='sans-serif' font-size='11' fill='#374151'>${f[0]}</text>
          <rect x='${labelW}' y='${y + 6}' width='${barMax}' height='20' rx='3' fill='#eef2f6'/>
          <rect x='${labelW}' y='${y + 6}' width='${bw.toFixed(1)}' height='20' rx='3' fill='${color || "#2e7d32"}'/>
          <text x='${labelW + barMax + 8}' y='${y + 20}' font-family='sans-serif' font-size='11' font-weight='bold' fill='#1f2937'>${f[2] || f[1]}</text>`;
      }).join("")}
    </svg>`;
  }

  /* =====================================================================
     Objectius 2030
     ===================================================================== */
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
            <span>Consum de referência (Mtep) <span class="help" data-help-text="Consum de referencia per a l'eficiència energètica (escenari 2020).">?</span></span>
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
    </div>
    <div class="card">
      <h3>Objectius marcats pel PINECCAT 2030</h3>
      ${tabla("pinecat-objetivos")}
      ${diagrama("Objectius energètics i climàtics 2030",
        svgBarras("Objectius de reducció i quota (%)",
          [["GEH difusos vs 2005", 37.7, "−37,7%"], ["Renovables UE 2030", 42.5, "42,5%"], ["Eficiència UE 2030", 11.7, "−11,7%"]], "#2e7d32"),
        "Objectius coherents amb el Reglament (UE) 2018/1999 i el Pacte Verd Europeu.")}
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

  /* =====================================================================
     Sectores energéticos
     ===================================================================== */
  function mountSectors(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PINECCAT 2030 · diagnòstic energètic</p><h2>Sectors energètics de Catalunya</h2>
      <p class="lede-sm">Repartiment del consum d'energia final el 2022 i evolució de la intensitat energètica per sector.</p></div>
    <div class="calc-layout">
      <form id="formSec" class="card form-card" autocomplete="off">
        <h3>Repartiment del consum final per sectors</h3>
        <label class="fld">
          <span>Consum final d'energia total (ktep) <span class="help" data-help-text="Consum final d'energia de Catalunya. Valor de referència 2022: 14.786,4 ktep.">?</span></span>
          <input id="secTotal" type="number" min="0" step="0,1" value="14786,4">
        </label>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnSec">Calcular repartiment</button><button type="button" class="btn" id="btnSecReset">Restablir</button></div>
      </form>
      <div class="card result" id="resSec"></div>
    </div>
    <div class="card">${tabla("pinecat-sectores")}</div>
    <div class="card">${diagrama("Consum final d'energia per sectors (Catalunya, 2022)",
      svgBarras("Consum final d'energia per sectors · 2022 (14.786,4 ktep)",
        [["Transporte", 41.9, "41,9%"], ["Industrial", 30.7, "30,7%"], ["Domèstic, serveis i primari", 27.4, "27,4%"]], "#2e7d32"),
      "El sector transporte és el de major consum i l'únic amb tendència creixent (PINECCAT 2030).")}</div>
    <div class="card"><h3>Intensitat energètica per sector (2005–2019)</h3>
      ${ul([
        "Intensitat energètica final global: millora del 21,1% en 2005–2019, fins a 65,4 tep/M€.",
        "Transporte: reducció del 13,2% respecte a 2005 (sobre el PIB).",
        "Industrial: reducció del 12,1% respecte a 2005 (sobre el VAB industrial).",
        "Domèstic: reducció del 30,1% (sobre el nombre de llars); serveis: reducció del 32,9% (sobre el VAB del sector serveis)."
      ])}
    </div>`;

    function render() {
      const total = Math.max(0, parseFloat(String($("#secTotal").value).replace(",", ".")) || 0);
      if (!total) { $("#resSec").innerHTML = `<p class="aviso">Introduïu un consum total vàlid.</p>`; return; }
      const sectores = [["Transporte", 41.9], ["Industrial", 30.7], ["Domèstic, serveis i primari", 27.4]];
      $("#resSec").innerHTML = `<h3>Repartiment estimat</h3>` + kv(sectores.map(([n, p]) => [n, `${Norma.fmt(total * p / 100, 1)} ktep (${p}%)`]))
        + `<p class="hint">Percentatges del diagnòstic energètic de Catalunya 2022 (PINECCAT 2030).</p>`;
    }
    $("#btnSec").addEventListener("click", render);
    $("#btnSecReset").addEventListener("click", () => { $("#secTotal").value = "14786,4"; render(); });
    render();
  }

  /* =====================================================================
     Emissions de GEH
     ===================================================================== */
  function mountEmissions(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PINECCAT 2030 · mitigació</p><h2>Emissions de GEH i objectius de reducció</h2>
      <p class="lede-sm">Objectius de reducció d'emissions de gasos d'efecte hivernacle i comprovació del grau d'assoliment.</p></div>
    <div class="calc-layout">
      <form id="formEm" class="card form-card" autocomplete="off">
        <h3>Comprovació de l'objectiu del sector difús (−37,7% vs 2005)</h3>
        <div class="field-grid">
          <label class="fld">
            <span>Emissions GEH difusos 2005 (MtCO₂eq) <span class="help" data-help-text="Emissions de GEH del sector difús l'any 2005, base de comparació del Reglament (UE) 2018/842.">?</span></span>
            <input id="em2005" type="number" min="0" step="0,1" placeholder="Ej. 18">
          </label>
          <label class="fld">
            <span>Emissions actuals (MtCO₂eq) <span class="help" data-help-text="Emissions actuals del sector difús, en MtCO₂eq.">?</span></span>
            <input id="emAct" type="number" min="0" step="0,1" placeholder="Ej. 12">
          </label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnEm">Comprovar objectiu</button><button type="button" class="btn" id="btnEmReset">Netegar</button></div>
      </form>
      <div class="card result" id="resEm">
        <div class="result-placeholder"><strong>Resultat</strong><p>Introduïu les emissions de 2005 i les actuals i pulse <strong>Comprovar objectiu</strong>.</p></div>
      </div>
    </div>
    <div class="card">${diagrama("Objectius de reducció d'emissions de GEH (Espanya, 2030)",
      svgBarras("Reducció exigida respecte a l'any base (%)",
        [["GEH totals vs 1990", 32, "32%"], ["Sectors difusos vs 2005", 37.7, "37,7%"], ["Sectors ETS vs 2005", 70, "70%"]], "#1b5e20"),
      "Sectors ETS: instal·lacions subjectes al règim europeu de comerç d'emissions (EU ETS).")}</div>
    <div class="card"><h3>Marc de referència</h3>${ul([
      "Objectiu UE: reduir les emissions netes de GEH almenys un 55% el 2030 respecte a 1990 (Acord de París, Pacte Verd Europeu, Fit for 55).",
      "Reglament (UE) 2018/842 modificat per (UE) 2023/857: reducció del 37,7% en sectors difusos d'Espanya el 2030 respecte a 2005.",
      "Sectors subjectes a EU ETS: reducció del 70% respecte a 2005.",
      "Reglament (UE) 2021/1119 (Llei Europea del Clima): neutralitat climàtica a la UE el 2050."
    ])}</div>`;

    $("#btnEmReset").addEventListener("click", () => {
      $("#formEm").reset();
      $("#resEm").innerHTML = `<div class="result-placeholder"><strong>Resultat</strong><p>Introduïu les emissions de 2005 i les actuals i pulse <strong>Comprovar objectiu</strong>.</p></div>`;
    });
    $("#btnEm").addEventListener("click", () => {
      const r = gepReduccionDifusos({ emisiones2005: $("#em2005").value, reduccionActual: $("#emAct").value });
      $("#resEm").innerHTML = `<h3>Objectiu sector difús (−${r.objetivo}%)</h3>` + kv([
        ["Emissions 2005", `${Norma.fmt(r.emisiones2005)} MtCO₂eq`],
        ["Emissions actuals", `${Norma.fmt(r.reduccionActual)} MtCO₂eq`],
        ["Emissions objectiu 2030", `${Norma.fmt(r.objetivoAbsoluto, 1)} MtCO₂eq`],
        ["Reducció actual", `${r.reduccionPct}%`],
        ["Reducció encara necessària", `${r.restante} MtCO₂eq`]
      ]) + `<p class="${r.cumplimiento ? "case-success" : "case-retry"}">${r.cumplimiento ? "Objectiu assolit." : "Objectiu encara no assolit."}</p>`;
    });
  }

  /* =====================================================================
     Energies renovables
     ===================================================================== */
  function mountRenovables(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PINECCAT 2030 · renovables</p><h2>Energies renovables i autoconsum fotovoltaic</h2>
      <p class="lede-sm">Mescla de generació elèctrica de Catalunya (2022), objectiu europeu de renovables i desplegament de l'autoconsum.</p></div>
    <div class="calc-layout">
      <form id="formRen" class="card form-card" autocomplete="off">
        <h3>Mescla de producció elèctrica</h3>
        <div class="field-grid">
          <label class="fld"><span>Producció bruta total (GWh) <span class="help" data-help-text="Producció bruta d'energia elèctrica. Catalunya 2022: 44.535,8 GWh.">?</span></span><input id="renTot" type="number" min="0" step="0,1" value="44535,8"></label>
          <label class="fld"><span>Producció renovable (GWh) <span class="help" data-help-text="Producció elèctrica amb fonts renovables. Catalunya 2022: 15,6% del total.">?</span></span><input id="renRen" type="number" min="0" step="0,1" placeholder="Ej. 6947,6"></label>
        </div>
        <h3>Autoconsum fotovoltaic</h3>
        <div class="field-grid">
          <label class="fld"><span>Potència actual (MW) <span class="help" data-help-text="Potència d'autoconsum fotovoltaic instal·lada a Catalunya. 475,6 MW el 2022.">?</span></span><input id="renPot" type="number" min="0" step="0,1" value="475,6"></label>
          <label class="fld"><span>Objectiu de potència (MW) <span class="help" data-help-text="Objectiu de potència d'autoconsum fotovoltaic. Estimació per al 2023: 990,5 MW.">?</span></span><input id="renObj" type="number" min="0" step="0,1" value="990,5"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnRen">Calcular</button><button type="button" class="btn" id="btnRenReset">Restablir</button></div>
      </form>
      <div class="card result" id="resRen"></div>
    </div>
    <div class="card">${tabla("pinecat-generacion")}</div>
    <div class="card">${tabla("pinecat-autoconsumo")}</div>
    <div class="card">${diagrama("Producció bruta d'energia elèctrica a Catalunya (2022)",
      svgBarras("Fonts de generació · 44.535,8 GWh",
        [["Nuclear", 56.2, "56,2%"], ["Ciclos combinats", 18.6, "18,6%"], ["Cogeneració", 8.3, "8,3%"], ["Hidroelèctrica", 6.8, "6,8%"], ["Eòlica", 5.8, "5,8%"], ["Altres renovables", 1.4, "1,4%"]], "#1565c0"),
      "Renovables: 15,6% · No renovables: 84,4% (2022). Objectiu UE de renovables: almenys 42,5% el 2030 (procurant el 45%).")}</div>`;

    function render() {
      const tot = parseFloat(String($("#renTot").value).replace(",", ".")) || 0;
      const ren = parseFloat(String($("#renRen").value).replace(",", ".")) || 0;
      const pot = parseFloat(String($("#renPot").value).replace(",", ".")) || 0;
      const obj = parseFloat(String($("#renObj").value).replace(",", ".")) || 0;
      const m = gepMezclaGeneracion({ total: tot, renovables: ren, noRenovables: Math.max(0, tot - ren) });
      const a = gepAutoconsumo({ potenciaActual: pot, objetivo: obj });
      $("#resRen").innerHTML = `<h3>Resultats</h3>` + seccion("Mescla de generació", kv([
        ["Producció total", `${Norma.fmt(m.total, 1)} GWh`],
        ["Producció renovable", `${Norma.fmt(m.renovables, 1)} GWh`],
        ["Quota renovable", `${m.renovablesPct}%`],
        ["Quota no renovable", `${m.noRenovablesPct}%`]
      ])) + seccion("Autoconsum fotovoltaic", kv([
        ["Potència actual", `${Norma.fmt(a.potenciaActual, 1)} MW`],
        ["Objectiu", `${Norma.fmt(a.objetivo, 1)} MW`],
        ["Restant", `${Norma.fmt(a.restante, 1)} MW`]
      ])) + `<p class="${a.cumplimiento ? "case-success" : "case-retry"}">${a.cumplimiento ? "Objectiu d'autoconsum assolit." : "Objectiu d'autoconsum encara no assolit."}</p>`;
    }
    $("#btnRen").addEventListener("click", render);
    $("#btnRenReset").addEventListener("click", () => {
      $("#renTot").value = "44535,8"; $("#renRen").value = "6947,6"; $("#renPot").value = "475,6"; $("#renObj").value = "990,5"; render();
    });
    render();
  }

  /* =====================================================================
     Eficiència energètica
     ===================================================================== */
  function mountEficiencia(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PINECCAT 2030 · eficiència</p><h2>Eficiència energètica i intensitat</h2>
      <p class="lede-sm">Objectiu europeu de reducció del consum final i evolució de la intensitat energètica a Catalunya.</p></div>
    <div class="calc-layout">
      <form id="formEf" class="card form-card" autocomplete="off">
        <h3>Objectiu de reducció del consum (−11,7%)</h3>
        <div class="field-grid">
          <label class="fld"><span>Consum de referència (Mtep) <span class="help" data-help-text="Projeccions de l'escenari de referència de 2020 per al 2030.">?</span></span><input id="efRef" type="number" min="0" step="1" placeholder="Ej. 10000"></label>
          <label class="fld"><span>Consum actual (Mtep) <span class="help" data-help-text="Consum d'energia final actual o projectat, en Mtep.">?</span></span><input id="efAct" type="number" min="0" step="1" placeholder="Ej. 8800"></label>
        </div>
        <h3>Intensitat energètica final</h3>
        <div class="field-grid">
          <label class="fld"><span>Consum final (ktep) <span class="help" data-help-text="Consum final d'energia, en ktep.">?</span></span><input id="efCons" type="number" min="0" step="0,1" value="14786,4"></label>
          <label class="fld"><span>PIB (M€) <span class="help" data-help-text="Producte interior brut, en milions d'euros, per calcular tep/M€.">?</span></span><input id="efPib" type="number" min="0" step="1" placeholder="Ej. 226000"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnEf">Calcular</button><button type="button" class="btn" id="btnEfReset">Netegar</button></div>
      </form>
      <div class="card result" id="resEf">
        <div class="result-placeholder"><strong>Resultat</strong><p>Ompliu les dades i pulse <strong>Calcular</strong>.</p></div>
      </div>
    </div>
    <div class="card">${diagrama("Evolució de la intensitat energètica final a Catalunya",
      svgBarras("Intensitat energètica (tep/M€)",
        [["2005", 82.9, "82,9"], ["2019", 65.4, "65,4"], ["Millora 2005–2019", 21.1, "−21,1%"]], "#2e7d32"),
      "Intensitat energètica = consum d'energia final / PIB. Reducció del 21,1% en 2005–2019 (PINECCAT 2030).")}</div>
    <div class="card"><h3>Marc d'eficiència energètica</h3>${ul([
      "La UE ha establert una reducció del consum d'energia final d'almenys l'11,7% el 2030 respecte a les projeccions de l'escenari de referència de 2020 (anteriorment 9%).",
      "Eficiència energètica = quantitat d'energia necessària per obtenir una unitat productiva.",
      "La millora de la intensitat energètica redueix la demanda i facilita l'assoliment dels objectius de descarbonització."
    ])}</div>`;

    $("#btnEfReset").addEventListener("click", () => {
      $("#formEf").reset();
      $("#resEf").innerHTML = `<div class="result-placeholder"><strong>Resultat</strong><p>Ompliu les dades i pulse <strong>Calcular</strong>.</p></div>`;
    });
    $("#btnEf").addEventListener("click", () => {
      const d = { consumoReferencia: $("#efRef").value, consumoActual: $("#efAct").value };
      if (!d.consumoReferencia || !d.consumoActual) { $("#resEf").innerHTML = `<p class="aviso">Ompli el consum de referència i el consum actual.</p>`; return; }
      const r = gepEficiencia(d);
      const cons = parseFloat(String($("#efCons").value).replace(",", ".")) || 0;
      const pib = parseFloat(String($("#efPib").value).replace(",", ".")) || 0;
      const inten = pib > 0 ? (cons / pib * 1000) : null;
      $("#resEf").innerHTML = `<h3>Eficiència energètica</h3>` + seccion("Objectiu −11,7%", kv([
        ["Consum de referència", `${Norma.fmt(r.consumoReferencia)} Mtep`],
        ["Consum actual", `${Norma.fmt(r.consumoActual)} Mtep`],
        ["Reducció actual", `${r.reduccionPct}%`],
        ["Consum objectiu", `${Norma.fmt(r.objetivoAbsoluto, 1)} Mtep`],
        ["Restant per reduir", `${Norma.fmt(r.restant, 1)} Mtep`]
      ])) + `<p class="${r.cumplimiento ? "case-success" : "case-retry"}">${r.cumplimiento ? "Objectiu d'eficiència assolit." : "Objectiu d'eficiència encara no assolit."}</p>`
        + (inten !== null ? seccion("Intensitat energètica estimada", kv([["Consum final", `${Norma.fmt(cons, 1)} ktep`], ["PIB", `${Norma.fmt(pib)} M€`], ["Intensitat", `${Norma.fmt(inten, 1)} tep/M€`]])) : "");
    });
  }

  function mountFiguras(panel) {
    const fig = (src, alt, titulo, ref) => `<figure class="diagram">
      <div class="diagram-head"><span class="fig-title">${titulo}</span></div>
      <div class="diagram-frame" role="img" aria-label="${alt}"><img src="assets/img/figuras/${src}" alt="${alt}" loading="lazy"></div>
      <figcaption><strong>${titulo}.</strong> ${ref}</figcaption>
    </figure>`;
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PINECCAT 2030 · gràfics originals</p><h2>Gràfics del document oficial</h2>
      <p class="lede-sm">Figures originals extretes del document tècnic del PINECCAT 2030 (Generalitat de Catalunya), amb la numeració i la pàgina de l'original.</p></div>
      <div class="callout callout-info"><div class="callout-title">Font</div><div class="callout-body"><p>Recorts d'alta resolució del document <em>Pla Integrat d'Energia i Clima de Catalunya 2030 · Document tècnic</em> (versió de procés participatiu). S'indica el número de figura i la pàgina del document.</p></div></div>
      <div class="card">
        ${fig("pinecat-f3-2.png", "Figura 3.2. Consum d'energia final per formes d'energia i per sectors (2022)",
          "Figura 3.2. Consum d'energia final a Catalunya per formes d'energia i per sectors (2022)", "PINECCAT 2030 · pàg. 11.")}
        ${fig("pinecat-f3-3.png", "Figura 3.3. Evolució del consum d'energia final per sectors (2000-2022)",
          "Figura 3.3. Evolució del consum d'energia final a Catalunya per sectors (2000–2022)", "PINECCAT 2030 · pàg. 11.")}
        ${fig("pinecat-f3-5.png", "Figura 3.5. Evolució de la intensitat energètica final (2000-2022)",
          "Figura 3.5. Evolució de la intensitat energètica final a Catalunya (2000–2022)", "PINECCAT 2030 · pàg. 12.")}
        ${fig("pinecat-f3-7.png", "Figura 3.7. Producció bruta d'energia elèctrica per formes d'energia (2022)",
          "Figura 3.7. Producció bruta d'energia elèctrica per formes d'energia a Catalunya (2022)", "PINECCAT 2030 · pàg. 13.")}
        ${fig("pinecat-f3-12.png", "Figura 3.12. Emissions totals brutes de GEH a Catalunya (1990-2021)",
          "Figura 3.12. Emissions totals brutes de GEH a Catalunya (1990–2021)", "PINECCAT 2030 · pàg. 17 · Font: OCCC.")}
        ${fig("pinecat-f3-13.png", "Figura 3.13. Distribució de les emissions de GEH l'any 2021 per àmbits d'activitat",
          "Figura 3.13. Distribució de les emissions de GEH a Catalunya l'any 2021 per àmbits d'activitat", "PINECCAT 2030 · pàg. 17 · Font: OCCC.")}
      </div>`;
  }

  const MOUNTES = {
    objectius: mountObjectius,
    figuras: mountFiguras,
    sectors: mountSectors,
    emissions: mountEmissions,
    renovables: mountRenovables,
    eficiencia: mountEficiencia
  };
  window.PINECAT_APP = { mount(panel, tabId) { const m = MOUNTES[tabId]; if (m) m(panel); } };
})();
