// ============================================================
// Vista Simulacros · las cuatro pruebas oficiales y detalle de resultados
// ============================================================

function abrirDetalleTest(id) {
  const t = (estado.tests || []).find(x => x.id === id);
  if (!t) return;
  const esSim = t.tipo === "simulacro";
  const nota = esSim ? formatoNota(t.nota) + " / " + formatoNota(t.max) : formatoNota(t.nota10) + " / 10";
  const letras = ["A", "B", "C", "D"];
  let html = "<div class='fila envuelve' style='margin-bottom:10px'>" +
    "<span class='badge " + (t.apto ? "badge-verde" : "badge-ambar") + "'>" + (t.apto ? "Apto ✓" : "A repasar") + "</span>" +
    "<span class='badge'>" + esc(formatoFechaHora(t.fecha)) + "</span>" +
    "<span class='badge badge-azul'>" + esc(t.titulo) + "</span>" +
  "</div>";
  html += "<div class='resultado-rejilla' style='margin-top:6px'>" +
    "<div><strong>" + nota + "</strong><span>Nota</span></div>" +
    "<div><strong>" + t.aciertos + "</strong><span>Aciertos</span></div>" +
    "<div><strong>" + t.errores + "</strong><span>Errores</span></div>" +
    "<div><strong>" + t.blancas + "</strong><span>En blanco</span></div>" +
  "</div>";
  if (t.texto) {
    html += "<div class='aviso aviso-azul' style='margin-top:10px'><span class='aviso-ico'>✍️</span><div>Texto: <strong>" + esc(t.texto.titulo) + "</strong> · encontraste " + t.texto.encontradas + " de 20 faltas · nota parte b: <strong>" + formatoNota(t.texto.notaTexto) + "/10</strong> · test: <strong>" + formatoNota(t.notaTest) + "/10</strong>.</div></div>";
  }
  const claves = Object.keys(t.porTema || {});
  if (claves.length) {
    html += "<h4 style='margin:14px 0 6px;font-size:14px'>Resultado por " + (claves[0] && /^\d+$/.test(claves[0]) ? "temas" : "categorías") + "</h4>";
    html += claves.map(k => {
      const x = t.porTema[k], tot = (x.a || 0) + (x.e || 0) + (x.b || 0), pct = tot ? Math.round(((x.a || 0) / tot) * 100) : 0;
      return "<div class='dominio-fila'><span class='nom'>" + esc(etiquetaClaveDominio(k)) + "</span><span class='barra" + (pct < 50 ? " roja" : (pct < 75 ? " ambar" : "")) + "'><i style='width:" + pct + "%'></i></span><span class='val'>" + (x.a || 0) + "/" + tot + "</span></div>";
    }).join("");
  }
  if (t.fallos && t.fallos.length) {
    html += "<h4 style='margin:14px 0 6px;font-size:14px'>Fallos guardados (" + t.fallos.length + (t.fallos.length === 30 ? " primeros" : "") + ")</h4>";
    html += t.fallos.map(f => "<div style='padding:8px 0;border-bottom:1px dashed var(--borde);font-size:13.5px'>" +
      "<div style='font-weight:600'>" + esc(f.p) + "</div>" +
      "<div class='mini' style='color:var(--rojo);margin-top:3px'>Tu respuesta: " + (f.elegida == null ? "<em>en blanco</em>" : esc(f.elegida)) + "</div>" +
      "<div class='mini' style='color:var(--verde)'>Correcta: " + esc(f.correcta) + "</div>" +
      (f.e ? "<div class='mini muted' style='margin-top:2px'>" + esc(f.e) + "</div>" : "") +
    "</div>").join("");
  } else if (!t.fallos || !t.fallos.length) {
    html += "<p class='muted pequena' style='margin-top:12px'>No hay fallos guardados de este test.</p>";
  }
  html += "<div class='fila' style='margin-top:16px'><button class='btn btn-sec' onclick='cerrarModal()'>Cerrar</button></div>";
  abrirModal("Detalle del test", html, "640px");
}

VISTAS.simulacros = function () {
  const claves = ["b1", "b2", "ortografia", "psico"];
  let html = "<div class='tarjeta tarjeta-pad' style='margin-bottom:18px'><h2 style='font-size:20px'>Simulacros del examen oficial</h2><p class='muted pequena' style='margin-top:4px'>Los cuatro ejercicios son <strong>eliminatorios</strong>. Los simulacros reproducen el número de preguntas, el tiempo y el baremo oficial de cada prueba. Los del calendario (fase final) se lanzan desde la sesión del día y cuentan como sesión hecha; si los haces desde aquí, se guardan en tu historial pero no marcan la sesión del plan.</p></div>";
  html += "<div class='modo-grid'>";
  claves.forEach(k => {
    const s = SIMULACROS[k], b = BAREMOS[s.baremo];
    const hechos = (estado.tests || []).filter(t => t.sim === k && t.tipo === "simulacro");
    const mejor = hechos.length ? Math.max.apply(null, hechos.map(t => Number(t.nota) || 0)) : null;
    const ultimo = hechos[0] || null;
    const minTxt = k === "b1" ? "mínimo 25/50" : (k === "b2" ? "mínimo 15/30" : (k === "ortografia" ? "mínimo 5 en cada parte" : "mínimo 25 aciertos"));
    html += "<div class='modo-caja'>" +
      "<span class='ico'>" + s.icono + "</span>" +
      "<h3>" + esc(s.corto) + "</h3>" +
      "<p>" + esc(s.nombre) + ". " + esc(s.descripcion) + "</p>" +
      "<div class='pie'><span class='badge badge-ambar'>" + s.preguntas + " preguntas</span><span class='badge'>" + s.minutos + " min</span><span class='badge " + (mejor != null && ultimo && ultimo.apto ? "badge-verde" : "") + "'>" + minTxt + "</span></div>" +
      (hechos.length ? "<p class='mini muted' style='margin-top:2px'>Hecho " + hechos.length + " " + (hechos.length === 1 ? "vez" : "veces") + " · mejor nota: <strong>" + formatoNota(mejor) + "/" + (k === "ortografia" ? 20 : b.max) + "</strong>" + (ultimo ? " · último: " + (ultimo.apto ? "APTO" : "NO APTO") : "") + "</p>" : "<p class='mini muted' style='margin-top:2px'>Aún no lo has hecho.</p>") +
      "<div class='fila envuelve' style='margin-top:8px'><button class='btn btn-pequeno' onclick=\"lanzarSimulacro('" + k + "')\">▶ Empezar simulacro</button>" +
      (ultimo ? "<button class='btn btn-pequeno btn-sec' onclick=\"abrirDetalleTest('" + ultimo.id + "')\">Ver último resultado</button>" : "") +
      "</div>" +
    "</div>";
  });
  html += "</div>";

  html += "<div class='aviso aviso-azul'><span class='aviso-ico'>⏱️</span><div><strong>Consejos para los simulacros:</strong> hazlos sin interrupciones y con el cronómetro en marcha, como el día del examen. Empieza por las que dominas y no dejes preguntas en blanco si puedes descartar alguna opción: las blancas restan en los bloques I y II y en ortografía. En el psicotécnico, en cambio, no restan: responde a todas.</div></div>";

  const sims = (estado.tests || []).filter(t => t.tipo === "simulacro").slice(0, 10);
  if (sims.length) {
    html += "<div class='seccion-titulo'><h2>Últimos simulacros</h2><span class='sub'>Pulsa «Ver» para revisar tus fallos</span></div>";
    html += "<div class='tarjeta' style='overflow-x:auto'><table class='tabla'><thead><tr><th>Fecha</th><th>Simulacro</th><th class='der'>Aciertos</th><th class='der'>Nota</th><th class='der'>Estado</th><th></th></tr></thead><tbody>" + sims.map(t => htmlFilaHistorial(t, true)).join("") + "</tbody></table></div>";
  }
  return html;
};
