/* =========================================================================
   pniec-app.js — Interfaz de los calculadores y secciones PNIEC 2030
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
    const t = (PNIEC_TABLES || []).find((x) => x.id === id);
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
          <rect x='${labelW}' y='${y + 6}' width='${bw.toFixed(1)}' height='20' rx='3' fill='${color || "#1565c0"}'/>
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
        return `<rect x='${x}' y='36' width='${cw}' height='${h}' rx='6' fill='#e3f2fd' stroke='${color || "#1565c0"}' stroke-width='1.5'/>
          ${tLines.map((l, li) => `<text x='${cx}' y='${58 + li * 13}' text-anchor='middle' font-family='sans-serif' font-size='10.5' font-weight='bold' fill='#0d47a1'>${l}</text>`).join("")}
          ${dLines.map((l, li) => `<text x='${cx}' y='${dY + li * 12}' text-anchor='middle' font-family='sans-serif' font-size='9' fill='#374151'>${l}</text>`).join("")}`;
      }).join("")}
    </svg>`;
  }

  /* =====================================================================
     Objetivos 2030
     ===================================================================== */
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
    </div>
    <div class="card"><h3>Objetivos generales y específicos del PNIEC 2030</h3>${tabla("pniec-objetivos")}
      ${diagrama("Objetivos cuantificados del PNIEC 2030",
        svgBarras("Objetivos de reducción y cuota (%)",
          [["GEH totales vs 1990", 32, "−32%"], ["Renovables UE 2030", 42.5, "42,5%"], ["Eficiencia UE 2030", 11.7, "−11,7%"]], "#1565c0"),
        "Coherente con el Reglamento (UE) 2018/1999 y el Pacto Verde Europeo.")}</div>`;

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

  /* =====================================================================
     Dimensiones de la Unión de la Energía
     ===================================================================== */
  function mountDimensiones(panel) {
    const t = (PNIEC_TABLES || []).find((x) => x.id === "pniec-dimensiones");
    const filas = (t && t.filas) || [];
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PNIEC 2030 · Reglamento (UE) 2018/1999</p><h2>Dimensiones de la Unión de la Energía</h2>
      <p class="lede-sm">Cinco dimensiones de la estrategia europea, más una sexta dimensión transversal, que estructuran los objetivos y políticas del PNIEC.</p></div>
    <div class="card">
      <h3>Consulta por dimensión</h3>
      <label class="fld">
        <span>Selecciona una dimensión <span class="help" data-help-text="Cada dimensión del Reglamento (UE) 2018/1999 agrupa objetivos e indicadores del PNIEC.">?</span></span>
        <select id="dimSel">${filas.map((f, i) => `<option value="${i}">${f[0]}</option>`).join("")}</select>
      </label>
      <div id="dimRes" class="result" style="margin-top:1rem"></div>
    </div>
    <div class="card">${tabla("pniec-dimensiones")}</div>
    <div class="card">${diagrama("Estructura de las dimensiones del PNIEC",
      svgCajas("Cinco dimensiones + dimensión transversal",
        [["Descarbonización", "GEH y renovables"], ["Eficiencia", "Ahorro final"], ["Seguridad", "Menor importación"], ["Mercado interior", "Competitividad"], ["I+D+I", "Innovación"]]),
      "Sexta dimensión transversal: perspectiva de género, adaptación al cambio climático y conservación del medio ambiente.")}</div>`;

    function renderDim() {
      const f = filas[Number($("#dimSel").value)] || filas[0];
      if (!f) return;
      $("#dimRes").innerHTML = `${seccion(f[0], kv([["Objetivo principal", f[1]], ["Ámbito", f[2]]]))}
        <p class="hint">${t.notas ? t.notas.join(" ") : ""}</p>`;
    }
    $("#dimSel").addEventListener("change", renderDim);
    renderDim();
  }

  /* =====================================================================
     Políticas y medidas
     ===================================================================== */
  function mountPoliticas(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PNIEC 2030 · políticas y medidas</p><h2>Políticas y medidas por dimensión</h2>
      <p class="lede-sm">Medidas clave del PNIEC y comprobación del peso de los vehículos eléctricos en la estrategia de movilidad sostenible.</p></div>
    <div class="calc-layout">
      <form id="formPol" class="card form-card" autocomplete="off">
        <h3>Movilidad sostenible: parque de vehículos eléctricos</h3>
        <div class="field-grid">
          <label class="fld"><span>Parque total de vehículos <span class="help" data-help-text="Número total de vehículos considerados en el ámbito del análisis.">?</span></span><input id="polTot" type="number" min="0" step="1" placeholder="Ej. 25000000"></label>
          <label class="fld"><span>Vehículos eléctricos <span class="help" data-help-text="Número de vehículos eléctricos (BEV/PHEV) sobre el total.">?</span></span><input id="polEle" type="number" min="0" step="1" placeholder="Ej. 5000000"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnPol">Calcular porcentaje</button><button type="button" class="btn" id="btnPolReset">Limpiar</button></div>
      </form>
      <div class="card result" id="resPol">
        <div class="result-placeholder"><strong>Resultado</strong><p>Introduzca el parque total y los vehículos eléctricos.</p></div>
      </div>
    </div>
    <div class="card">${tabla("pniec-politicas")}</div>
    <div class="card">${diagrama("Políticas y medidas por dimensión",
      svgCajas("Áreas de actuación del PNIEC",
        [["Descarbonización", "Renovables · Difusos · ETS"], ["Eficiencia", "Ahorro sectorial"], ["Seguridad", "Diversificación"], ["Mercado", "Interconexiones"], ["I+D+I", "Financiación"]], "#1565c0"),
      "Las medidas se agrupan en las cinco dimensiones de la Unión de la Energía.")}</div>
    <div class="card"><h3>Instrumentos transversales</h3>${ul([
      "Fondos Nacionales de Eficiencia Energética (FNEE) para impulsar la eficiencia en todos los sectores.",
      "Sistema de Certificados de Ahorro Energético (CAE) para el cumplimiento de la obligación de ahorro.",
      "Perspectiva de género, Plan Nacional de Adaptación al Cambio Climático y Programa Nacional de Control de la Contaminación Atmosférica.",
      "Estrategia de Movilidad Sostenible: impulso a la movilidad eléctrica y al transporte público (+29% de usuarios respecto a antes de la pandemia)."
    ])}</div>`;

    $("#btnPolReset").addEventListener("click", () => {
      $("#formPol").reset();
      $("#resPol").innerHTML = `<div class="result-placeholder"><strong>Resultado</strong><p>Introduzca el parque total y los vehículos eléctricos.</p></div>`;
    });
    $("#btnPol").addEventListener("click", () => {
      const r = pniecMovilidad({ vehiculosTotal: $("#polTot").value, vehiculosElectricos: $("#polEle").value });
      $("#resPol").innerHTML = `<h3>Movilidad eléctrica</h3>` + kv([
        ["Parque total", Norma.fmt(r.vehiculosTotal)],
        ["Vehículos eléctricos", Norma.fmt(r.vehiculosElectricos)],
        ["Peso sobre el total", `${r.pct}%`]
      ]) + `<p class="hint">${r.notas.join(" ")}</p>`;
    });
  }

  /* =====================================================================
     Energías renovables
     ===================================================================== */
  function mountRenovables(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PNIEC 2030 · renovables</p><h2>Energías renovables en España</h2>
      <p class="lede-sm">Objetivo europeo de renovables, datos de despliegue en España y cálculo de la cuota sobre el consumo final.</p></div>
    <div class="calc-layout">
      <form id="formRen" class="card form-card" autocomplete="off">
        <h3>Cuota de renovables sobre el consumo final</h3>
        <div class="field-grid">
          <label class="fld"><span>Consumo final bruto (Mtep) <span class="help" data-help-text="Consumo final bruto de energía de España, en Mtep.">?</span></span><input id="renCons" type="number" min="0" step="1" placeholder="Ej. 100000"></label>
          <label class="fld"><span>Renovables actuales (Mtep) <span class="help" data-help-text="Aportación de energías renovables al consumo final, en Mtep.">?</span></span><input id="renAct" type="number" min="0" step="1" placeholder="Ej. 42500"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnRen">Calcular objetivo 42,5%</button><button type="button" class="btn" id="btnRenReset">Limpiar</button></div>
      </form>
      <div class="card result" id="resRen">
        <div class="result-placeholder"><strong>Resultado</strong><p>Introduzca consumo final y renovables actuales.</p></div>
      </div>
    </div>
    <div class="card">${tabla("pniec-renovables")}</div>
    <div class="card">${diagrama("Indicadores de renovables en España",
      svgBarras("Generación y despliegue renovable",
        [["Generación renovable 2023", 50, ">50%"], ["Objetivo UE consumo final 2030", 42.5, "42,5%"], ["Procurar incremento UE", 45, "45%"]], "#1565c0"),
      "España superó por primera vez el 50% de generación eléctrica renovable en 2023.")}</div>`;

    $("#btnRenReset").addEventListener("click", () => {
      $("#formRen").reset();
      $("#resRen").innerHTML = `<div class="result-placeholder"><strong>Resultado</strong><p>Introduzca consumo final y renovables actuales.</p></div>`;
    });
    $("#btnRen").addEventListener("click", () => {
      const r = pniecRenovables({ consumoFinal: $("#renCons").value, renovablesActual: $("#renAct").value });
      $("#resRen").innerHTML = `<h3>Objetivo de renovables (${r.objetivo}%)</h3>` + kv([
        ["Consumo final", `${Norma.fmt(r.consumoFinal)} Mtep`],
        ["Renovables actuales", `${Norma.fmt(r.renovablesActual)} Mtep`],
        ["Cuota actual", `${r.renovablesPct}%`],
        ["Objetivo absoluto", `${Norma.fmt(r.objetivoAbsoluto, 1)} Mtep`],
        ["Restante", `${Norma.fmt(r.restante, 1)} Mtep`]
      ]) + `<p class="${r.cumplimiento ? "case-success" : "case-retry"}">${r.cumplimiento ? "Objetivo alcanzado." : "Objetivo aún no alcanzado."}</p>`;
    });
  }

  /* =====================================================================
     Eficiencia energética
     ===================================================================== */
  function mountEficiencia(panel) {
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PNIEC 2030 · eficiencia</p><h2>Eficiencia energética y demanda</h2>
      <p class="lede-sm">Reducción del consumo de energía final y medidas de ahorro (obligación sectorial, FNEE y CAE).</p></div>
    <div class="calc-layout">
      <form id="formEf" class="card form-card" autocomplete="off">
        <h3>Comprovación del objetivo (−11,7% vs escenario 2020)</h3>
        <div class="field-grid">
          <label class="fld"><span>Consumo de referencia (Mtep) <span class="help" data-help-text="Proyección del escenario de referencia de 2020 para 2030.">?</span></span><input id="efRef" type="number" min="0" step="1" placeholder="Ej. 120000"></label>
          <label class="fld"><span>Consumo actual o previsto (Mtep) <span class="help" data-help-text="Consumo de energía final actual o proyectado para 2030, en Mtep.">?</span></span><input id="efAct" type="number" min="0" step="1" placeholder="Ej. 106000"></label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary" id="btnEf">Calcular ahorro</button><button type="button" class="btn" id="btnEfReset">Limpiar</button></div>
      </form>
      <div class="card result" id="resEf">
        <div class="result-placeholder"><strong>Resultado</strong><p>Introduzca el consumo de referencia y el actual.</p></div>
      </div>
    </div>
    <div class="card">${diagrama("Instrumentos de eficiencia energética del PNIEC",
      svgCajas("Medidas de ahorro de energía",
        [["Obligación", "Enfoque sectorial"], ["Medidas horizontales", "Todos los sectores"], ["FNEE", "Financiación pública"], ["CAE", "Certificados de ahorro"]]),
      "La obligación de ahorro se complementa con medidas financieras y el Sistema de Certificados de Ahorro Energético.")}</div>
    <div class="card"><h3>Marco de eficiencia</h3>${ul([
      "Reducción del consumo de energía final de al menos el 11,7% en 2030 respecto a las proyecciones del escenario de referencia de 2020 (anteriormente 9%).",
      "El PNIEC detalla medidas sectoriales y horizontales para el cumplimiento de la obligación de ahorro de energía.",
      "Los Fondos Nacionales de Eficiencia Energética (FNEE) y los Certificados de Ahorro Energético (CAE) impulsan las actuaciones en todos los sectores."
    ])}</div>`;

    $("#btnEfReset").addEventListener("click", () => {
      $("#formEf").reset();
      $("#resEf").innerHTML = `<div class="result-placeholder"><strong>Resultado</strong><p>Introduzca el consumo de referencia y el actual.</p></div>`;
    });
    $("#btnEf").addEventListener("click", () => {
      const r = pniecEficiencia({ consumoReferencia: $("#efRef").value, consumoActual: $("#efAct").value });
      $("#resEf").innerHTML = `<h3>Resultado de eficiencia</h3>` + kv([
        ["Consumo de referencia", `${Norma.fmt(r.consumoReferencia)} Mtep`],
        ["Consumo actual", `${Norma.fmt(r.consumoActual)} Mtep`],
        ["Reducción actual", `${r.reduccionPct}%`],
        ["Objetivo de reducción", `${r.objetivo}%`],
        ["Consumo objetivo", `${Norma.fmt(r.objetivoAbsoluto, 1)} Mtep`],
        ["Ahorro restante", `${Norma.fmt(r.restante, 1)} Mtep`]
      ]) + `<p class="${r.cumplimiento ? "case-success" : "case-retry"}">${r.cumplimiento ? "Objetivo cumplido." : "Objetivo aún no cumplido."}</p>`;
    });
  }

  function mountFiguras(panel) {
    const fig = (src, alt, titulo, ref) => `<figure class="diagram">
      <div class="diagram-head"><span class="fig-title">${titulo}</span></div>
      <div class="diagram-frame" role="img" aria-label="${alt}"><img src="assets/img/figuras/${src}" alt="${alt}" loading="lazy"></div>
      <figcaption><strong>${titulo}.</strong> ${ref}</figcaption>
    </figure>`;
    panel.innerHTML = `<div class="panel-head"><p class="eyebrow">PNIEC 2030 · gráficos originales</p><h2>Gráficos del documento oficial</h2>
      <p class="lede-sm">Figuras originales extraídas del PNIEC 2023–2030 (MITECO), con su numeración y página de origen.</p></div>
      <div class="callout callout-info"><div class="callout-title">Fuente</div><div class="callout-body"><p>Recortes de alta resolución del <em>Plan Nacional Integrado de Energía y Clima 2023–2030</em> (MITECO). Se indica el número de figura y la página del documento.</p></div></div>
      <div class="card">
        ${fig("pniec-f2-1.png", "Figura 2.1. Emisiones de CO2eq por sector. Histórico y proyección a 2030",
          "Figura 2.1. Emisiones de CO₂eq por sector. Histórico y proyección a 2030 (ktCO₂eq)", "PNIEC 2023–2030 · pág. 69.")}
        ${fig("pniec-f2-2.png", "Figura 2.2. Objetivo de emisiones 2030. Serie histórica 2005-2022 y trayectoria prevista",
          "Figura 2.2. Objetivo de emisiones 2030. Serie histórica (2005–2022) y trayectoria prevista", "PNIEC 2023–2030 · pág. 71.")}
        ${fig("pniec-f2-4.png", "Figura 2.4. Aportación de las energías renovables sobre el consumo final de energía",
          "Figura 2.4. Aportación de las energías renovables sobre el consumo final de energía", "PNIEC 2023–2030 · pág. 73.")}
        ${fig("pniec-f2-5.png", "Figura 2.5. Evolución de la potencia instalada por tecnología (MW)",
          "Figura 2.5. Evolución de la potencia instalada por tecnología (MW)", "PNIEC 2023–2030 · pág. 76.")}
        ${fig("pniec-f2-6.png", "Figura 2.6. Objetivo acumulado de ahorro de energía final: 2021-2030",
          "Figura 2.6. Objetivo acumulado de ahorro de energía final: 2021–2030", "PNIEC 2023–2030 · pág. 85.")}
        ${fig("pniec-f2-8.png", "Figura 2.8. Dependencia energética en España en 2019 y 2030",
          "Figura 2.8. Dependencia energética en España en 2019 y 2030", "PNIEC 2023–2030 · pág. 94.")}
      </div>`;
  }

  const MOUNTES = {
    objectius: mountObjectius,
    figuras: mountFiguras,
    dimensiones: mountDimensiones,
    politicas: mountPoliticas,
    renovables: mountRenovables,
    eficiencia: mountEficiencia
  };
  window.PNIEC_APP = { mount(panel, tabId) { const m = MOUNTES[tabId]; if (m) m(panel); } };
})();
