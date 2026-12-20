// ============================================================
// Vista Tests · catálogo de tests por tema, repasos y prácticas
// ============================================================

function temasConEstudio() {
  const res = [];
  for (const t of TEMAS) for (const p of t.partes) if (dosisHecha(estado, t.id, p.id)) { res.push(t.id); break; }
  return res;
}
function lanzarTestDesdeSelector(modo) {
  const sel = document.getElementById("select-tema-test");
  if (!sel) return;
  lanzarTestTema(sel.value, modo);
}
function lanzarPracticaOrtografia(n) { iniciarTest({ modo: "orto-rapido", n: n || 10, titulo: "Práctica de ortografía (" + (n || 10) + " preguntas)" }); }
function lanzarPracticaPsico(n) { iniciarTest({ modo: "psico-rapido", n: n || 10, titulo: "Práctica de psicotécnico (" + (n || 10) + " preguntas)" }); }
function lanzarRelampago() {
  const vistos = temasConEstudio();
  if (!vistos.length) { toast("Primero estudia algún tema: el test relámpago usa temas ya vistos"); return; }
  iniciarTest({ modo: "relampago", temas: vistos, n: Math.min(10, vistos.length * 2), titulo: "Test relámpago de repaso" });
}

function temaSugeridoTest() {
  // Primer tema del plan con sesión de estudio pendiente; si no, el último con estudio
  if (plan) {
    for (const d of plan.dias) {
      for (const s of d.sesiones || []) {
        if (s.tipo === "estudio" && estadoSesion(s, estado) !== "hecha") return s.tema;
      }
    }
  }
  return 1;
}

function htmlFilaHistorial(t, conBoton) {
  const esSim = t.tipo === "simulacro";
  const nota = esSim ? formatoNota(t.nota) + " / " + formatoNota(t.max) : formatoNota(t.nota10) + " / 10";
  const ok = t.apto;
  const icono = t.tipo === "simulacro" ? "⏱️" : (t.tipo === "practica" ? "⚡" : (t.tipo === "mini" ? "📝" : "✅"));
  return "<tr>" +
    "<td class='muted pequena' style='white-space:nowrap'>" + esc(formatoFechaHora(t.fecha)) + "</td>" +
    "<td>" + icono + " " + esc(t.titulo) + "</td>" +
    "<td class='der' style='white-space:nowrap'>" + t.aciertos + "/" + t.total + "</td>" +
    "<td class='der' style='white-space:nowrap'><strong>" + nota + "</strong></td>" +
    "<td class='der' style='white-space:nowrap'>" + (ok ? "<span class='badge badge-verde'>Apto</span>" : "<span class='badge badge-ambar'>Repasar</span>") + "</td>" +
    (conBoton ? "<td class='der'><button class='btn btn-pequeno btn-sec' onclick='abrirDetalleTest(\"" + t.id + "\")'>Ver</button></td>" : "") +
  "</tr>";
}

VISTAS.tests = function () {
  const sug = temaSugeridoTest();
  const b1 = TEMAS.filter(t => t.bloque === 1), b2 = TEMAS.filter(t => t.bloque === 2);
  const opciones = "<optgroup label='Bloque I · Jurídico'>" + b1.map(t => "<option value='" + t.id + "'" + (t.id === sug ? " selected" : "") + ">Tema " + t.id + " · " + esc(t.corto) + "</option>").join("") + "</optgroup>" +
    "<optgroup label='Bloque II · Ofimática'>" + b2.map(t => "<option value='" + t.id + "'" + (t.id === sug ? " selected" : "") + ">Tema " + t.id + " · " + esc(t.corto) + "</option>").join("") + "</optgroup>";

  let html = "<div class='tarjeta tarjeta-pad' style='margin-bottom:18px'><h2 style='font-size:20px'>Practica con tests corregidos</h2><p class='muted pequena' style='margin-top:4px'>Cada pregunta tiene 3 opciones, como en el examen real. Al corregir verás la explicación de cada fallo y tu nota con el baremo oficial. Los tests de los temas se hacen con calma; los simulacros llevan cronómetro.</p></div>";

  html += "<div class='seccion-titulo'><h2>Tests por tema</h2><span class='sub'>Mini test = lo esencial · Test completo = todo el banco del tema</span></div>";
  html += "<div class='tarjeta tarjeta-pad'>" +
    "<div class='campo'><label for='select-tema-test'>Elige un tema</label><select id='select-tema-test' style='max-width:100%'>" + opciones + "</select></div>" +
    "<div class='fila envuelve'>" +
      "<button class='btn' onclick=\"lanzarTestDesdeSelector('tema')\">📝 Test completo del tema</button>" +
      "<button class='btn btn-sec' onclick=\"lanzarTestDesdeSelector('esenciales')\">⚡ Mini test esencial</button>" +
      "<span class='muted pequena'>El mini test tiene 5–7 preguntas clave; el test completo, todas las del tema.</span>" +
    "</div></div>";

  html += "<div class='seccion-titulo'><h2>Repasos</h2><span class='sub'>Para no olvidar lo estudiado</span></div>";
  html += "<div class='modo-grid'>";
  REPASOS.forEach(r => {
    html += "<button class='modo-caja' onclick=\"lanzarRepaso('" + r.id + "')\"><span class='ico'>🔁</span><h3>" + esc(r.titulo) + "</h3><p>Test de " + (r.id === "rep6" ? 25 : 20) + " preguntas repartidas entre los temas indicados.</p><div class='pie'><span class='badge badge-violeta'>Repaso</span><span class='badge'>" + r.temas.length + " temas</span></div></button>";
  });
  html += "<button class='modo-caja' onclick='lanzarDebiles()'><span class='ico'>🎯</span><h3>Tus puntos débiles</h3><p>15 preguntas con más peso en los temas en los que has fallado más. Si aún no hay datos, se eligen al azar.</p><div class='pie'><span class='badge badge-violeta'>Personalizado</span><span class='badge'>15 preguntas</span></div></button>";
  html += "</div>";

  html += "<div class='seccion-titulo'><h2>Prácticas rápidas</h2><span class='sub'>Ortografía y psicotécnico son eliminatorios: cuanto más, mejor</span></div>";
  html += "<div class='modo-grid'>" +
    "<button class='modo-caja' onclick='lanzarPracticaOrtografia(10)'><span class='ico'>✍️</span><h3>Ortografía · 10 preguntas</h3><p>Agudas, llanas, tildes, letras dudosas (b/v, h, g/j)... con corrección y explicación.</p><div class='pie'><span class='badge badge-azul'>Eliminatorio</span><span class='badge'>10 preguntas</span></div></button>" +
    "<button class='modo-caja' onclick='lanzarPracticaPsico(10)'><span class='ico'>🧠</span><h3>Psicotécnico · 10 preguntas</h3><p>Series, cálculo, lógica, verbal y atención. Sin penalización: solo cuentan los aciertos.</p><div class='pie'><span class='badge badge-azul'>Eliminatorio</span><span class='badge'>10 preguntas</span></div></button>" +
    "<button class='modo-caja' onclick='lanzarRelampago()'><span class='ico'>⚡</span><h3>Test relámpago</h3><p>10 preguntas al azar de los temas que ya has empezado a estudiar.</p><div class='pie'><span class='badge'>Temas vistos</span><span class='badge'>10 preguntas</span></div></button>" +
    "<button class='modo-caja' onclick=\"irA('simulacros')\"><span class='ico'>⏱️</span><h3>Simulacros oficiales</h3><p>Examen completo simulado: Bloque I, Bloque II, Ortografía (test + texto) y Psicotécnico, con tiempo y baremo oficial.</p><div class='pie'><span class='badge badge-ambar'>Cronometrado</span><span class='badge'>4 pruebas</span></div></button>" +
  "</div>";

  const recientes = (estado.tests || []).slice(0, 8);
  if (recientes.length) {
    html += "<div class='seccion-titulo'><h2>Últimos tests</h2><span class='sub'>Puedes ver el detalle y los fallos en <a href='#/progreso'>Progreso</a></span></div>";
    html += "<div class='tarjeta' style='overflow-x:auto'><table class='tabla'><thead><tr><th>Fecha</th><th>Test</th><th class='der'>Aciertos</th><th class='der'>Nota</th><th class='der'>Estado</th></tr></thead><tbody>" + recientes.map(t => htmlFilaHistorial(t, false)).join("") + "</tbody></table></div>";
  }
  return html;
};
