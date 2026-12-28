/* =========================================================================
   proencat-app.js — Interfaz de los calculadores y secciones PROENCAT 2050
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
    const t = (PROENCAT_TABLES || []).find((x) => x.id === id);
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
          <rect x='${labelW}' y='${y + 6}' width='${bw.toFixed(1)}' height='20' rx='3' fill='${color || "#f57c00"}'/>
          <text x='${labelW + barMax + 8}' y='${y + 20}' font-family='sans-serif' font-size='11' font-weight='bold' fill='#1f2937'>${f[2] || f[1]}</text>`;
      }).join("")}
    </svg>`;
  }
  function wrapText(txt, maxChars) {
    const words = String(txt || "").split(/\s+/);
    const lines = [];
    let cur = "";
    words.forEach((w) => {
      if (cur && (cur + " " + w).length > maxChars) { lines.push(cur); cur = w; }
      else cur = (cur + " " + w).trim();
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function svgCajas(titulo, cajas, color) {
    const n = cajas.length, w = 560, gap = 10, cw = Math.floor((w - 24 - gap * (n - 1)) / n);
    const maxChars = Math.max(12, Math.floor(cw / 5.8));
    return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} 150' role='img' aria-label='${titulo}'>
      <text x='12' y='19' font-family='sans-serif' font-size='12' font-weight='bold' fill='#1f2937'>${titulo}</text>
      ${cajas.map((c, i) => {
        const x = 12 + i * (cw + gap), cx = x + cw / 2;
        const tLines = wrapText(c[0], maxChars);
        const dLines = wrapText(c[1], maxChars);
        const dY = 58 + tLines.length * 13 + 4;
        const h = Math.max(92, dY + dLines.length * 12 + 10 - 36);
        return `<rect x='${x}' y='36' width='${cw}' height='${h}' rx='6' fill='#fff3e0' stroke='${color || "#f57c00"}' stroke-width='1.5'/>
          ${tLines.map((l, li) => `<text x='${cx}' y='${58 + li * 13}' text-anchor='middle' font-family='sans-serif' font-size='10.5' font-weight='bold' fill='#e65100'>${l}</text>`).join("")}
          ${dLines.map((l, li) => `<text x='${cx}' y='${dY + li * 12}' text-anchor='middle' font-family='sans-serif' font-size='9' fill='#374151'>${l}</text>`).join("")}`;
      }).join("")}
    </svg>`;
  }

  /* =====================================================================
     Objetivos 2050
     ===================================================================== */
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
    </div>
    <div class="card"><h3>Modelo energético objetivo 2050</h3>${tabla("proencat-renovables")}
      ${diagrama("Objetivos PROENCAT 2050",
        svgBarras("Horizonte 2050 (%)",
          [["Neutralitat climàtica", 100, "Zero net"], ["Energies renovables", 100, "100%"], ["Millora intensitat 2005–2019", 21.1, "−21,1%"]], "#f57c00"),
        "Assolir la neutralitat climàtica i la sobirania energètica amb un model 100% renovable (PROENCAT 2050).")}</div>`;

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
          ["Restante por alcanzar", `${Norma.fmt(r2.restante, 1)} Mtep`]
        ]))}<p class="${r2.cumplimiento ? "case-success" : "case-retry"}">${r2.cumplimiento ? "Ya cumple el objetivo de renovables." : "Todavía no ha alcanzado el objetivo de renovables."}</p>
        ${seccion("Eficiencia energética", kv([
          ["Intensidad actual", `${Norma.fmt(r3.intensidadActual)} tep/M€`],
          ["Intensidad de referencia", `${Norma.fmt(r3.intensidadReferencia)} tep/M€`],
          ["Reducción actual (%)", `${r3.reduccionPct}%`]
        ]))}<p class="case-info">${r3.notas.join(" ")}</p>`;
    });
  }

  /* =====================================================================
     Principios vertebradores
     ===================================================================== */
  function mountPrincipios(panel) {
    const t = (PROENCAT_TABLES || []).find((x) => x.id === "proencat-principios");
    const filas = (t && t.filas) || [];
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PROENCAT 2050 · ICAEN</p><h2>12 principios vertebradores</h2>
      <p class="lede-sm">Principios que orientan el escenario objetivo de la Prospectiva Energética de Catalunya 2050.</p></div>
    <div class="card">
      <h3>Consulta de un principio</h3>
      <label class="fld">
        <span>Selecciona el principio (1–12) <span class="help" data-help-text="Cada principio vertebrador define una condición del escenario objetivo PROENCAT 2050.">?</span></span>
        <select id="prinSel">${filas.map((f) => `<option value="${f[0]}">${f[0]}. ${f[1]}</option>`).join("")}</select>
      </label>
      <div id="prinRes" class="result" style="margin-top:1rem"></div>
    </div>
    <div class="card">${tabla("proencat-principios")}</div>
    <div class="card">${diagrama("Ejes de los 12 principios vertebradores",
      svgCajas("Principios agrupados por eje",
        [["Clima (1–2)", "Neutralidad y fin fósil-nuclear"], ["Soberanía (3–4)", "Renovables y territorio"], ["Sociedad (5–8)", "Ciudadanía, economía, eficiencia, justa"], ["Sistema (9–12)", "Neutralidad tecnológica, suministro, red, I+D"]]),
      "Fuente: PROENCAT 2050 (ICAEN), abril 2023, apartado 3.")}</div>`;

    function renderPrin() {
      const f = filas.find((x) => x[0] === $("#prinSel").value) || filas[0];
      if (!f) return;
      $("#prinRes").innerHTML = `${seccion(`Principio ${f[0]}. ${f[1]}`, kv([["Descripción", f[2]]]))}`;
    }
    $("#prinSel").addEventListener("change", renderPrin);
    renderPrin();
  }

  /* =====================================================================
     Escenario objetivo 2050
     ===================================================================== */
  function mountEscenario(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PROENCAT 2050 · escenario objetivo</p><h2>De 2022 a 2050: transición energética</h2>
      <p class="lede-sm">Neutralidad climática, soberanía energética y abandono del modelo fósil-nuclear.</p></div>
    <div class="calc-layout">
      <form id="formEsc" class="card form-card" autocomplete="off">
        <h3>Comprobación de neutralidad y soberanía</h3>
        <div class="field-grid">
          <label class="fld"><span>Emisiones actuales (MtCO₂eq) <span class="help" data-help-text="Emisiones netas actuales de GEH, en MtCO₂eq. El objetivo 2050 es cero neto.">?</span></span><input id="escEm" type="number" min="0" step="0,1" placeholder="Ej. 50"></label>
        </div>
        <div class="field-grid">
          <label class="fld"><span>Energía renovable (Mtep) <span class="help" data-help-text="Aportación de energías renovables, en Mtep.">?</span></span><input id="escRen" type="number" min="0" step="0,1" placeholder="Ej. 3000"></label>
          <label class="fld"><span>Energía total (Mtep) <span class="help" data-help-text="Consumo o producción total de energía, en Mtep.">?</span></span><input id="escTot" type="number" min="0" step="0,1" placeholder="Ej. 10000"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnEsc">Calcular escenario</button><button type="button" class="btn" id="btnEscReset">Limpiar</button></div>
      </form>
      <div class="card result" id="resEsc">
        <div class="result-placeholder"><strong>Resultado</strong><p>Introduzca emisiones y datos de energía.</p></div>
      </div>
    </div>
    <div class="card">${tabla("proencat-renovables")}</div>
    <div class="card">${diagrama("Trayectoria del escenario objetivo PROENCAT 2050",
      svgCajas("Etapas de la transición",
        [["Diagnòstic 2022", "71,4% fòssils · 15,6% renovables"], ["Horitzó 2030", "Objectius PINECCAT / UE"], ["Objectiu 2050", "Neutralitat · 100% renovables"]]),
      "Abandonar el modelo fósil-nuclear i assolir la sobirania energètica amb energies renovables (PROENCAT 2050).")}</div>`;

    $("#btnEscReset").addEventListener("click", () => {
      $("#formEsc").reset();
      $("#resEsc").innerHTML = `<div class="result-placeholder"><strong>Resultado</strong><p>Introduzca emisiones y datos de energía.</p></div>`;
    });
    $("#btnEsc").addEventListener("click", () => {
      const d = { emisionesActual: $("#escEm").value, energiaRenovables: $("#escRen").value, energiaTotal: $("#escTot").value };
      if (!d.emisionesActual || !d.energiaTotal) { $("#resEsc").innerHTML = `<p class="aviso">Rellene emisiones actuales y energía total.</p>`; return; }
      const n = proencatNeutralidad(d);
      const s = proencatSoberania(d);
      $("#resEsc").innerHTML = `<h3>Escenario 2050</h3>` + seccion("Neutralidad climática", kv([
        ["Emisiones actuales", `${Norma.fmt(n.emisionesActual, 1)} MtCO₂eq`],
        ["Objectiu 2050", `${n.objetivo} MtCO₂eq (zero net)`],
        ["Reducció requerida", `${n.reduccionPct}%`],
        ["Any objectiu", n.anio]
      ])) + seccion("Sobiranía energética", kv([
        ["Energia renovable", `${Norma.fmt(s.energiaRenovables, 1)} Mtep`],
        ["Energia total", `${Norma.fmt(s.energiaTotal, 1)} Mtep`],
        ["Quota renovable", `${s.pct}%`]
      ])) + `<p class="hint">${s.notas.join(" ")}</p>`;
    });
  }

  /* =====================================================================
     Energies renovables
     ===================================================================== */
  function mountRenovables(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PROENCAT 2050 · renovables</p><h2>Soberania energètica amb energies renovables</h2>
      <p class="lede-sm">Objectiu de model 100% renovable el 2050 i punt de partida del diagnòstic energètic de Catalunya.</p></div>
    <div class="calc-layout">
      <form id="formRen" class="card form-card" autocomplete="off">
        <h3>Quota d'energies renovables</h3>
        <div class="field-grid">
          <label class="fld"><span>Energia total (Mtep) <span class="help" data-help-text="Energia total considerada, en Mtep.">?</span></span><input id="renTot" type="number" min="0" step="0,1" placeholder="Ej. 14786,4"></label>
          <label class="fld"><span>Energia renovable (Mtep) <span class="help" data-help-text="Aportació d'energies renovables, en Mtep.">?</span></span><input id="renAct" type="number" min="0" step="0,1" placeholder="Ej. 3500"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnRen">Calcular objectiu 100%</button><button type="button" class="btn" id="btnRenReset">Limpiar</button></div>
      </form>
      <div class="card result" id="resRen">
        <div class="result-placeholder"><strong>Resultat</strong><p>Introduïu energia total i renovable.</p></div>
      </div>
    </div>
    <div class="card">${tabla("proencat-catalunya")}</div>
    <div class="card">${diagrama("De la situació actual al model 100% renovable",
      svgBarras("Renovables: punt de partida i objectiu 2050 (%)",
        [["Producció elèctrica renovable 2022", 15.6, "15,6%"], ["Consum final combustibles fòssils 2022", 71.4, "71,4%"], ["Objectiu PROENCAT 2050", 100, "100%"]], "#f57c00"),
      "El model energètic de la PROENCAT 2050 es basa 100% en energies renovables desitjablement a l'horitzó 2050.")}</div>`;

    $("#btnRenReset").addEventListener("click", () => {
      $("#formRen").reset();
      $("#resRen").innerHTML = `<div class="result-placeholder"><strong>Resultat</strong><p>Introduïu energia total i renovable.</p></div>`;
    });
    $("#btnRen").addEventListener("click", () => {
      const r = proencatRenovables({ energiaTotal: $("#renTot").value, energiaRenovables: $("#renAct").value });
      $("#resRen").innerHTML = `<h3>Objectiu 100% renovables</h3>` + kv([
        ["Energia total", `${Norma.fmt(r.energiaTotal, 1)} Mtep`],
        ["Energia renovable", `${Norma.fmt(r.energiaRenovables, 1)} Mtep`],
        ["Quota actual", `${r.pct}%`],
        ["Objectiu", `${r.objetivo}%`],
        ["Energia encara no renovable", `${Norma.fmt(r.restante, 1)} Mtep`]
      ]) + `<p class="${r.cumplimiento ? "case-success" : "case-retry"}">${r.cumplimiento ? "Objectiu 100% renovables assolit." : "Objectiu 100% renovables encara no assolit."}</p>`;
    });
  }

  /* =====================================================================
     Eficiència energètica
     ===================================================================== */
  function mountEficiencia(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PROENCAT 2050 · principi 7</p><h2>Posar en primer lloc l'eficiència energètica</h2>
      <p class="lede-sm">Reducció de la demanda i millora de la intensitat energètica com a primer principi del model 2050.</p></div>
    <div class="calc-layout">
      <form id="formEf" class="card form-card" autocomplete="off">
        <h3>Millora de la intensitat energètica</h3>
        <div class="field-grid">
          <label class="fld"><span>Intensitat de referència (tep/M€) <span class="help" data-help-text="Intensitat energètica de l'any base. Catalunya 2005: 82,9 tep/M€.">?</span></span><input id="efRef" type="number" min="0" step="0,1" value="82,9"></label>
          <label class="fld"><span>Intensitat actual (tep/M€) <span class="help" data-help-text="Intensitat energètica actual. Catalunya 2019: 65,4 tep/M€.">?</span></span><input id="efAct" type="number" min="0" step="0,1" value="65,4"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnEf">Calcular millora</button><button type="button" class="btn" id="btnEfReset">Restablir</button></div>
      </form>
      <div class="card result" id="resEf"></div>
    </div>
    <div class="card">${diagrama("Intensitat energètica final a Catalunya (tep/M€)",
      svgBarras("Intensitat energètica i millora",
        [["2005", 82.9, "82,9"], ["2019", 65.4, "65,4"], ["Millora 2005–2019", 21.1, "−21,1%"]], "#f57c00"),
      "Principi 7: «Posar en primer lloc l'eficiència energètica» (PROENCAT 2050).")}</div>
    <div class="card"><h3>Notes sobre eficiència i demanda</h3>${ul([
      "La intensitat energètica final (consum d'energia final en relació al PIB) mostra una reducció des del 2005, amb millores significatives en tots els sectors.",
      "Catalunya ha reduït la intensitat energètica un 21,1% en el període 2005–2019, fins a 65,4 tep/M€.",
      "L'eficiència energètica és la primera palanca per assolir la neutralitat climàtica i la sobirania energètica el 2050."
    ])}</div>`;

    function render() {
      const r = proencatEficiencia({ intensidadReferencia: $("#efRef").value, intensidadActual: $("#efAct").value });
      $("#resEf").innerHTML = `<h3>Resultat d'eficiència</h3>` + kv([
        ["Intensitat de referència", `${Norma.fmt(r.intensidadReferencia, 1)} tep/M€`],
        ["Intensitat actual", `${Norma.fmt(r.intensidadActual, 1)} tep/M€`],
        ["Reducció", `${r.reduccionPct}%`]
      ]) + `<p class="hint">${r.notas.join(" ")}</p>`;
    }
    $("#btnEf").addEventListener("click", render);
    $("#btnEfReset").addEventListener("click", () => { $("#efRef").value = "82,9"; $("#efAct").value = "65,4"; render(); });
    render();
  }

  function mountFiguras(panel) {
    const fig = (src, alt, titulo, ref) => `<figure class="diagram">
      <div class="diagram-head"><span class="fig-title">${titulo}</span></div>
      <div class="diagram-frame" role="img" aria-label="${alt}"><img src="assets/img/figuras/${src}" alt="${alt}" loading="lazy"></div>
      <figcaption><strong>${titulo}.</strong> ${ref}</figcaption>
    </figure>`;
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PROENCAT 2050 · gràfics originals</p><h2>Gràfics del document oficial</h2>
      <p class="lede-sm">Figures originals extretes de la Prospectiva Energètica de Catalunya 2050 (ICAEN), amb la numeració i la pàgina de l'original.</p></div>
      <div class="callout callout-info"><div class="callout-title">Font</div><div class="callout-body"><p>Recorts d'alta resolució de <em>Prospectiva energètica de Catalunya 2050</em> (ICAEN, 1a edició abril 2023 / Acord del Govern GOV/130/2023). S'indica el número de figura i la pàgina del document.</p></div></div>
      <div class="card">
        ${fig("proencat-f4-1.png", "Figura 4.1. Esquema de la governança per a la implantació de les energies renovables en el territori",
          "Figura 4.1. Esquema de la governança per a la implantació de les energies renovables en el territori", "PROENCAT 2050 · pàg. 119.")}
        ${fig("proencat-f5-1.png", "Figura 5.1. Esquema simplificat del sistema energètic català per a l'any 2019",
          "Figura 5.1. Esquema simplificat del sistema energètic català per a l'any 2019", "PROENCAT 2050 · pàg. 144.")}
        ${fig("proencat-f5-2.png", "Figura 5.2. Consum total d'energia final per fonts d'energia (2017-2050)",
          "Figura 5.2. Consum total d'energia final per fonts d'energia en el període 2017–2050", "PROENCAT 2050 · pàg. 146.")}
        ${fig("proencat-f5-3.png", "Figura 5.3. Consum total d'energia final en els dos escenaris analitzats (2017-2050)",
          "Figura 5.3. Consum total d'energia final en els dos escenaris analitzats (2017–2050)", "PROENCAT 2050 · pàg. 148.")}
        ${fig("proencat-f5-7.png", "Figura 5.7. Potència elèctrica instal·lada a l'escenari objectiu (2017-2050, MW)",
          "Figura 5.7. Potència elèctrica instal·lada a l'escenari objectiu (2017–2050, MW)", "PROENCAT 2050 · pàg. 155.")}
        ${fig("proencat-f5-13.png", "Figura 5.13. Evolució de les emissions de CO2 degudes a l'energia (1990-2050)",
          "Figura 5.13. Evolució de les emissions de CO₂ degudes a l'energia (1990–2050)", "PROENCAT 2050 · pàg. 170.")}
      </div>`;
  }

  const MOUNTES = {
    objectius: mountObjectius,
    figuras: mountFiguras,
    principios: mountPrincipios,
    escenario: mountEscenario,
    renovables: mountRenovables,
    eficiencia: mountEficiencia
  };
  window.PROENCAT_APP = { mount(panel, tabId) { const m = MOUNTES[tabId]; if (m) m(panel); } };
})();
