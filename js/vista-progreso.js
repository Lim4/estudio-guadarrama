// ============================================================
// Vista Progreso · estadísticas, dominio por tema, historial y copia de seguridad
// ============================================================

const CLAVES_PSICO = ["psico", "Series", "Cálculo", "Lógica", "Verbal", "Atención"];

function resumenDominioBloques() {
  const d = dominioPorTema();
  const g = { juridico: { a: 0, e: 0, b: 0 }, ofimatica: { a: 0, e: 0, b: 0 }, orto: { a: 0, e: 0, b: 0 }, psico: { a: 0, e: 0, b: 0 } };
  Object.keys(d).forEach(k => {
    const x = d[k];
    let grupo = null;
    if (/^\d+$/.test(k)) { const n = Number(k); grupo = n >= 31 ? "ofimatica" : "juridico"; }
    else if (k === "orto") grupo = "orto";
    else if (CLAVES_PSICO.indexOf(k) >= 0) grupo = "psico";
    if (!grupo) return;
    g[grupo].a += x.a; g[grupo].e += x.e; g[grupo].b += x.b;
  });
  return g;
}

function htmlBarraDominio(nombre, a, e, b) {
  const tot = a + e + b;
  const pct = tot ? Math.round((a / tot) * 100) : 0;
  const clase = pct < 50 ? " roja" : (pct < 75 ? " ambar" : "");
  return "<div class='dominio-fila'><span class='nom'>" + esc(nombre) + "</span><span class='barra" + clase + "'><i style='width:" + pct + "%'></i></span><span class='val'>" + (tot ? a + "/" + tot : "—") + "</span></div>";
}

VISTAS.progreso = function () {
  const r = resumirPlan(plan.dias, estado);
  const temasHechos = temasEstudiados(estado);
  const racha = calcularRacha(estado);
  const tests = estado.tests || [];
  const simulacros = tests.filter(t => t.tipo === "simulacro").length;

  let html = "<div class='kpi-grid'>" +
    "<div class='tarjeta kpi'><span class='ico'>✅</span><strong>" + r.hechos + "</strong><span>" + (r.hechos === 1 ? "día completado" : "días completados") + " de " + r.activos + " (" + r.porcentaje + "%)</span></div>" +
    "<div class='tarjeta kpi'><span class='ico'>📚</span><strong>" + temasHechos + "/38</strong><span>temas completados</span></div>" +
    "<div class='tarjeta kpi'><span class='ico'>📝</span><strong>" + tests.length + "</strong><span>tests y simulacros hechos (" + simulacros + " simulacro" + (simulacros === 1 ? "" : "s") + ")</span></div>" +
    "<div class='tarjeta kpi'><span class='ico'>🔥</span><strong>" + racha + "</strong><span>" + (racha === 1 ? "día seguido de racha" : "días seguidos de racha") + "</span></div>" +
  "</div>";

  html += "<div class='tarjeta tarjeta-pad' style='margin-top:16px'><div class='fila-entre envuelve'><div><strong>Progreso del plan</strong><div class='mini muted'>" + r.hechos + " " + (r.hechos === 1 ? "día completado" : "días completados") + " · " + r.parciales + " parcial" + (r.parciales === 1 ? "" : "es") + " · " + r.sesionesHechas + " de " + r.sesiones + " sesiones hechas</div></div><strong style='font-size:20px'>" + r.porcentaje + "%</strong></div><div class='barra' style='margin-top:10px'><i style='width:" + r.porcentaje + "%'></i></div></div>";

  // Dominio por bloques
  html += "<div class='seccion-titulo'><h2>Dominio por bloques</h2><span class='sub'>Según tus tests y simulacros</span></div>";
  const g = resumenDominioBloques();
  const hayDatos = (g.juridico.a + g.juridico.e + g.juridico.b + g.ofimatica.a + g.ofimatica.e + g.ofimatica.b + g.orto.a + g.orto.e + g.orto.b + g.psico.a + g.psico.e + g.psico.b) > 0;
  if (!hayDatos) {
    html += "<div class='tarjeta tarjeta-pad'><p class='muted'>Aún no hay resultados. Haz un mini test, un test de tema o un simulacro y aquí verás tu porcentaje de acierto por bloque.</p></div>";
  } else {
    html += "<div class='tarjeta tarjeta-pad'>" +
      htmlBarraDominio("⚖️ Bloque I · Jurídico (temas 1-30)", g.juridico.a, g.juridico.e, g.juridico.b) +
      htmlBarraDominio("💻 Bloque II · Ofimática (temas 31-38)", g.ofimatica.a, g.ofimatica.e, g.ofimatica.b) +
      htmlBarraDominio("✍️ Ortografía", g.orto.a, g.orto.e, g.orto.b) +
      htmlBarraDominio("🧠 Psicotécnico", g.psico.a, g.psico.e, g.psico.b) +
    "</div>";
  }

  // Dominio por tema (peores primero)
  const dom = dominioPorTema();
  const claves = Object.keys(dom).filter(k => dom[k].total > 0);
  if (claves.length) {
    claves.sort((a, b) => dom[a].ratio - dom[b].ratio);
    html += "<div class='seccion-titulo'><h2>Dominio por tema</h2><span class='sub'>Los más flojos primero: repásalos</span></div>";
    html += "<div class='tarjeta tarjeta-pad'>" + claves.map(k => htmlBarraDominio(etiquetaClaveDominio(k), dom[k].a, dom[k].e, dom[k].b)).join("") + "</div>";
  }

  // Evolución de simulacros
  if (simulacros) {
    html += "<div class='seccion-titulo'><h2>Simulacros</h2><span class='sub'>Evolución de tus notas</span></div>";
    html += "<div class='rejilla-3'>";
    ["b1", "b2", "ortografia", "psico"].forEach(k => {
      const s = SIMULACROS[k];
      const hs = tests.filter(t => t.sim === k && t.tipo === "simulacro").slice(0, 5);
      if (!hs.length) return;
      html += "<div class='tarjeta lado-caja'><h3>" + s.icono + " " + esc(s.corto) + "</h3><ul class='lista-limpia'>" +
        hs.map(t => "<li><span class='punto' style='background:" + (t.apto ? "var(--verde)" : "var(--ambar)") + "'></span><div><strong>" + formatoNota(t.nota) + " / " + formatoNota(t.max) + "</strong> " + (t.apto ? "<span class='badge badge-verde'>Apto</span>" : "<span class='badge badge-ambar'>No apto</span>") + "<br><span class='mini muted'>" + esc(formatoFechaHora(t.fecha)) + " · " + t.aciertos + "/" + t.total + " aciertos</span></div></li>").join("") +
        "</ul></div>";
    });
    html += "</div>";
  }

  // Historial completo
  html += "<div class='seccion-titulo'><h2>Historial de tests</h2><span class='sub'>" + tests.length + " registros · se guardan los 120 últimos</span></div>";
  if (!tests.length) {
    html += "<div class='tarjeta tarjeta-pad'><p class='muted'>Todavía no has hecho ningún test. Empieza por el mini test de la sesión de hoy.</p></div>";
  } else {
    html += "<div class='tarjeta' style='overflow-x:auto'><table class='tabla'><thead><tr><th>Fecha</th><th>Test</th><th class='der'>Aciertos</th><th class='der'>Nota</th><th class='der'>Estado</th><th></th></tr></thead><tbody>" +
      tests.slice(0, 60).map(t => htmlFilaHistorial(t, true)).join("") + "</tbody></table></div>";
  }

  // Copia de seguridad
  html += "<div class='seccion-titulo'><h2>Copia de seguridad</h2><span class='sub'>Tu progreso se guarda en este navegador</span></div>";
  html += "<div class='tarjeta tarjeta-pad'><p class='muted pequena' style='margin-bottom:12px'>El progreso se almacena en el <strong>almacén local de este navegador</strong>. Si cambias de equipo, borras los datos del navegador o quieres tener una copia, exporta el archivo e impórtalo después.</p>" +
    "<div class='fila envuelve'><button class='btn' onclick='exportarDatos()'>⬇️ Exportar progreso</button><button class='btn btn-sec' onclick='pedirImportar()'>⬆️ Importar progreso</button><button class='btn btn-peligro' onclick='borrarProgreso()'>🗑️ Borrar todo</button><button class='btn btn-suave' onclick='irA(\"ajustes\")'>☁️ Sincronizar PC y móvil</button></div>" +
    "<p class='mini muted' style='margin-top:10px'>La sincronización con GitHub se configura en <a href='#/ajustes'>Ajustes → Sincronización entre dispositivos</a>. Ahí puedes ver cuándo se sincronizó por última vez.</p></div>";

  html += "<div class='aviso aviso-azul'><span class='aviso-ico'>⚖️</span><div><strong>Cómo se calculan las notas:</strong> Bloque I: acierto +0,625 · error −0,20 · blanco −0,05 (máx. 50, mín. 25). Bloque II: +1,00 · −0,25 · −0,10 (máx. 30, mín. 15). Ortografía test: +0,50 · −0,10 · −0,05 (máx. 10, mín. 5) y texto: −0,75 por falta no corregida (mín. 5). Psicotécnico: solo aciertos (mín. 25 de 50). En los tests parciales la nota se escala proporcionalmente al número de preguntas y se muestra sobre 10.</div></div>";
  return html;
};
