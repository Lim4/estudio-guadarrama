// ============================================================
// Motor de tests · preguntas, cronómetro, corrección con baremos oficiales y resultados
// ============================================================

var cronoIntervalo = null;

function pararCrono() { if (cronoIntervalo) { clearInterval(cronoIntervalo); cronoIntervalo = null; } }
function mmss(seg) {
  seg = Math.max(0, Math.floor(seg));
  const m = Math.floor(seg / 60), s = seg % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}
function cancelarTest() { pararCrono(); estadoTest = null; }

// ---------- Selección de preguntas ----------
function dominioPorTema() {
  const acc = {};
  (estado.tests || []).forEach(t => {
    if (!t.porTema) return;
    Object.keys(t.porTema).forEach(k => {
      const x = t.porTema[k]; if (!x) return;
      if (!acc[k]) acc[k] = { a: 0, e: 0, b: 0 };
      acc[k].a += x.a || 0; acc[k].e += x.e || 0; acc[k].b += x.b || 0;
    });
  });
  const res = {};
  Object.keys(acc).forEach(k => { const x = acc[k]; const tot = x.a + x.e + x.b; res[k] = { a: x.a, e: x.e, b: x.b, total: tot, ratio: tot ? x.a / tot : 0 }; });
  return res;
}
function seleccionarDebiles(n) {
  const dom = dominioPorTema();
  const temas = [];
  for (let t = 1; t <= 30; t++) temas.push(t);
  const pesos = {};
  temas.forEach(t => { const d = dom[String(t)]; pesos[t] = d && d.total >= 2 ? 1 + (1 - d.ratio) * 4 : 1.5; });
  const pools = {};
  temas.forEach(t => { pools[t] = barajar(PREGUNTAS_B1.filter(q => q.t === t)); });
  const res = [];
  let guardia = 0;
  while (res.length < n && guardia < 5000) {
    guardia++;
    const disponibles = temas.filter(t => pools[t].length);
    if (!disponibles.length) break;
    let total = 0; disponibles.forEach(t => { total += pesos[t]; });
    let r = Math.random() * total, elegido = disponibles[disponibles.length - 1];
    for (const t of disponibles) { r -= pesos[t]; if (r <= 0) { elegido = t; break; } }
    res.push(pools[elegido].pop());
  }
  return barajar(res);
}

function resolverConfigTest(config) {
  const c = Object.assign({}, config);
  if (c.modo === "esenciales") {
    c.tema = Number(c.tema);
    c.pool = preguntasEsencialesDeTema(c.tema);
    c.baremo = c.tema >= 31 ? "b2" : "b1";
    c.tipoRegistro = "mini";
    c.minutos = null;
    c.titulo = c.titulo || ("Mini test · Tema " + c.tema);
  } else if (c.modo === "tema") {
    c.tema = Number(c.tema);
    c.pool = preguntasDeTema(c.tema);
    c.baremo = c.tema >= 31 ? "b2" : "b1";
    c.tipoRegistro = "tema";
    c.minutos = null;
    c.titulo = c.titulo || ("Test completo · Tema " + c.tema);
  } else if (c.modo === "repaso") {
    c.pool = seleccionarPorTemas(c.temas || [], c.n || 20);
    c.baremo = "b1"; c.tipoRegistro = "repaso"; c.minutos = null;
    c.titulo = c.titulo || "Test de repaso";
  } else if (c.modo === "debil") {
    c.pool = seleccionarDebiles(c.n || 15);
    c.baremo = "b1"; c.tipoRegistro = "repaso"; c.minutos = null;
    c.titulo = c.titulo || "Repaso de tus puntos débiles";
  } else if (c.modo === "orto-rapido") {
    c.pool = seleccionarOrtografia(c.n || 4);
    c.baremo = "ortografia"; c.tipoRegistro = "practica"; c.minutos = null; c.claveTema = "orto";
    c.titulo = c.titulo || "Práctica de ortografía";
  } else if (c.modo === "psico-rapido") {
    c.pool = seleccionarPsico(c.n || 4);
    c.baremo = "psicotecnico"; c.tipoRegistro = "practica"; c.minutos = null; c.claveTema = "psico";
    c.titulo = c.titulo || "Práctica de psicotécnico";
  } else if (c.modo === "relampago") {
    c.pool = seleccionarPorTemas(c.temas || [], c.n || 4);
    c.baremo = "b1"; c.tipoRegistro = "practica"; c.minutos = null;
    c.titulo = c.titulo || "Test relámpago de repaso";
  } else if (c.modo === "simulacro") {
    const s = SIMULACROS[c.sim];
    if (!s) return c;
    c.baremo = s.baremo; c.tipoRegistro = "simulacro";
    c.titulo = c.sim === "ortografia" ? s.corto + " · test + texto" : (c.sim === "psico" ? s.corto : s.corto + " · " + s.nombre);
    c.minutos = s.minutos;
    if (c.sim === "b1") c.pool = seleccionarB1(80);
    else if (c.sim === "b2") c.pool = seleccionarB2(30);
    else if (c.sim === "ortografia") { c.pool = seleccionarOrtografia(20); c.conTexto = true; c.minutosTest = 20; c.minutosTexto = 25; }
    else if (c.sim === "psico") c.pool = seleccionarPsico(50);
  }
  return c;
}

function iniciarTest(config) {
  if (estadoTest) cancelarTest();
  cerrarModal();
  const cfg = resolverConfigTest(config);
  if (!cfg.pool || !cfg.pool.length) { toast("No hay preguntas disponibles para este test"); return; }
  const preguntas = prepararPreguntas(cfg.pool);
  delete cfg.pool;
  const conCrono = (cfg.modo === "simulacro");
  const segundos = conCrono ? (cfg.conTexto ? cfg.minutosTest * 60 : cfg.minutos * 60) : null;
  estadoTest = {
    activo: true, fase: "test", cfg: cfg, preguntas: preguntas,
    respuestas: new Array(preguntas.length).fill(null), indice: 0,
    inicio: Date.now(), finEn: segundos ? Date.now() + segundos * 1000 : null, restante: segundos,
    texto: null, registro: null, vistaFondo: vistaActual()
  };
  renderVista();
}

let modalDiarioAbierto = null;
function lanzarTestTema(temaId, modo) {
  temaId = Number(temaId);
  if (!temaId) { toast("Elige un tema"); return; }
  const t = buscarTema(temaId);
  iniciarTest({ modo: modo, tema: temaId, titulo: (modo === "esenciales" ? "Mini test" : "Test completo") + " · Tema " + temaId + " · " + t.corto });
}
function lanzarRepaso(id) {
  const r = REPASOS.find(x => x.id === id); if (!r) return;
  iniciarTest({ modo: "repaso", temas: r.temas, n: r.id === "rep6" ? 25 : 20, titulo: r.titulo });
}
function lanzarDebiles() { iniciarTest({ modo: "debil", n: 15, titulo: "Repaso de tus puntos débiles" }); }
function lanzarSimulacro(clave) { iniciarTest({ modo: "simulacro", sim: clave }); }

// ---------- Cronómetro ----------
function postTest() {
  if (!estadoTest) return;
  pararCrono();
  if ((estadoTest.fase === "test" || estadoTest.fase === "texto") && estadoTest.finEn) {
    actualizarCrono();
    cronoIntervalo = setInterval(actualizarCrono, 250);
  }
}
function actualizarCrono() {
  if (!estadoTest || !estadoTest.finEn) return;
  const rest = Math.max(0, Math.round((estadoTest.finEn - Date.now()) / 1000));
  estadoTest.restante = rest;
  const el = document.getElementById("test-crono");
  if (el) { el.textContent = "⏳ " + mmss(rest); el.classList.toggle("aviso", rest <= 300); }
  if (rest <= 0) {
    pararCrono();
    if (estadoTest.fase === "texto") { toast("⏰ Se acabó el tiempo del texto"); pasarAAutoeval(); }
    else { toast("⏰ Tiempo agotado: se entrega el test"); entregarTest(); }
  }
}

// ---------- Navegación y respuestas ----------
function responderTest(i) {
  if (!estadoTest || estadoTest.fase !== "test") return;
  estadoTest.respuestas[estadoTest.indice] = i;
  renderVista();
}
function dejarEnBlancoTest() {
  if (!estadoTest) return;
  estadoTest.respuestas[estadoTest.indice] = null;
  renderVista();
}
function navegarTest(d) {
  if (!estadoTest) return;
  const n = estadoTest.indice + d;
  if (n < 0 || n >= estadoTest.preguntas.length) return;
  estadoTest.indice = n;
  renderVista();
}
function irAPreguntaTest(i) {
  if (!estadoTest) return;
  if (i < 0 || i >= estadoTest.preguntas.length) return;
  estadoTest.indice = i;
  renderVista();
}
function pedirEntregarTest() {
  if (!estadoTest) return;
  const t = estadoTest, cfg = t.cfg;
  const blancas = t.respuestas.filter(r => r == null).length;
  const b = BAREMOS[cfg.baremo];
  let html = "<p>Vas a corregir el test: <strong>" + esc(cfg.titulo) + "</strong>.</p>";
  if (blancas > 0) {
    html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>⚠️</span><div>Te quedan <strong>" + blancas + " pregunta" + (blancas === 1 ? "" : "s") + " en blanco</strong>.";
    if (b.blanco < 0) html += " En el examen real cada respuesta en blanco resta (" + formatoNota(b.blanco) + "). Si dudas, descarta opciones y elige la que más te convenza.";
    html += "</div></div>";
  }
  html += "<div class='fila envuelve' style='margin-top:16px'><button class='btn' onclick='confirmarEntregaTest()'>Corregir ahora</button><button class='btn btn-sec' onclick='cerrarModal()'>Seguir respondiendo</button></div>";
  abrirModal("¿Corregir el test?", html, "520px");
}
function confirmarEntregaTest() { cerrarModal(); entregarTest(); }

function entregarTest() {
  if (!estadoTest) return;
  const cfg = estadoTest.cfg;
  pararCrono();
  if (cfg.conTexto && estadoTest.fase === "test") { iniciarFaseTexto(); return; }
  if (estadoTest.fase === "texto") { pasarAAutoeval(); return; }
  corregirYRegistrar();
}

// ---------- Simulacro de ortografía: texto con 20 faltas ----------
function iniciarFaseTexto() {
  const t = estadoTest;
  const datos = TEXTOS[Math.floor(Math.random() * TEXTOS.length)];
  t.fase = "texto";
  t.texto = { datos: datos, marcadas: new Array(datos.faltas.length).fill(false) };
  t.finEn = Date.now() + t.cfg.minutosTexto * 60000;
  t.restante = t.cfg.minutosTexto * 60;
  renderVista();
}
function pedirVerCorreccionTexto() {
  abrirModal("¿Has terminado de corregir el texto?", "<p>Se mostrará la solución con las 20 faltas. Después te autoevaluarás marcando las que encontraste.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn' onclick='cerrarModal();pasarAAutoeval()'>Ver corrección</button><button class='btn btn-sec' onclick='cerrarModal()'>Seguir corrigiendo</button></div>", "500px");
}
function pasarAAutoeval() {
  if (!estadoTest) return;
  pararCrono();
  estadoTest.fase = "autoeval";
  estadoTest.finEn = null;
  renderVista();
}
function toggleFaltaTexto(i) {
  if (!estadoTest || !estadoTest.texto) return;
  estadoTest.texto.marcadas[i] = !estadoTest.texto.marcadas[i];
  const n = estadoTest.texto.marcadas.filter(Boolean).length;
  const total = estadoTest.texto.datos.faltas.length;
  const nota = Math.max(0, Math.round((10 - 0.75 * (total - n)) * 100) / 100);
  const el = document.getElementById("auto-contador");
  if (el) el.innerHTML = "Has encontrado <strong>" + n + " de " + total + "</strong> faltas. Nota de la parte b: <strong>" + formatoNota(nota) + " / 10</strong> (mínimo 5).";
}
function confirmarAutoeval() { finalizarOrtografia(); }

// ---------- Cálculo y registro ----------
function calcularPuntuacion() {
  const cfg = estadoTest.cfg, ps = estadoTest.preguntas, rs = estadoTest.respuestas;
  const b = BAREMOS[cfg.baremo];
  let a = 0, e = 0, bl = 0;
  const porTema = {}, fallos = [];
  ps.forEach((q, i) => {
    const r = rs[i];
    const clave = q.t != null ? String(q.t) : (cfg.claveTema || q.cat || "psico");
    if (!porTema[clave]) porTema[clave] = { a: 0, e: 0, b: 0 };
    if (r == null) { bl++; porTema[clave].b++; fallos.push({ clave: clave, p: q.p, e: q.e, correcta: q.o[q.c], elegida: null }); }
    else if (r === q.c) { a++; porTema[clave].a++; }
    else { e++; porTema[clave].e++; fallos.push({ clave: clave, p: q.p, e: q.e, correcta: q.o[q.c], elegida: q.o[r] }); }
  });
  const n = ps.length;
  const max = Math.round(b.acierto * n * 1000) / 1000;
  const nota = Math.max(0, Math.round((a * b.acierto + e * b.error + bl * b.blanco) * 1000) / 1000);
  const minimo = Math.round((max / 2) * 1000) / 1000;
  const nota10 = notaSobre10(nota, max);
  const apto = nota >= minimo - 1e-9;
  return { aciertos: a, errores: e, blancas: bl, total: n, nota: nota, max: max, minimo: minimo, nota10: nota10, apto: apto, porTema: porTema, fallos: fallos, baremo: cfg.baremo };
}

function registrarResultado(reg) {
  const cfg = estadoTest.cfg;
  const r = Object.assign({
    id: "t" + Date.now() + Math.floor(Math.random() * 1000),
    fecha: new Date().toISOString(),
    tipo: cfg.tipoRegistro, modo: cfg.modo, titulo: cfg.titulo,
    sesionId: cfg.sesionId || null, tema: cfg.tema || null, sim: cfg.sim || null, claveTema: cfg.claveTema || null
  }, reg);
  r.fallos = (reg.fallos || []).slice(0, 30).map(f => ({ p: String(f.p || "").slice(0, 220), correcta: String(f.correcta || "").slice(0, 140), elegida: f.elegida == null ? null : String(f.elegida).slice(0, 140), e: String(f.e || "").slice(0, 260) }));
  delete r.aciertosLista;
  estado.tests.unshift(r);
  if (estado.tests.length > 120) estado.tests.length = 120;
  guardarEstado();
  if (cfg.sesionId && refSesion(cfg.sesionId)) completarSesion(cfg.sesionId);
  return r;
}
function corregirYRegistrar() {
  const base = calcularPuntuacion();
  const reg = registrarResultado(base);
  estadoTest.registro = reg;
  estadoTest.fase = "resultado";
  pararCrono();
  renderVista();
}
function finalizarOrtografia() {
  const base = calcularPuntuacion();
  const marcadas = estadoTest.texto.marcadas.filter(Boolean).length;
  const totalFaltas = estadoTest.texto.datos.faltas.length;
  const notaTexto = Math.max(0, Math.round((10 - 0.75 * (totalFaltas - marcadas)) * 100) / 100);
  const notaTotal = Math.round((base.nota + notaTexto) * 100) / 100;
  const apto = base.nota >= 5 - 1e-9 && notaTexto >= 5 - 1e-9;
  const reg = {
    aciertos: base.aciertos, errores: base.errores, blancas: base.blancas, total: base.total,
    nota: notaTotal, max: 20, minimo: 10, nota10: notaSobre10(notaTotal, 20), apto: apto,
    porTema: base.porTema, fallos: base.fallos, baremo: base.baremo,
    notaTest: base.nota, texto: { titulo: estadoTest.texto.datos.titulo, encontradas: marcadas, notaTexto: notaTexto }
  };
  const r = registrarResultado(reg);
  estadoTest.registro = r;
  estadoTest.fase = "resultado";
  renderVista();
}

// ---------- Salir / repetir ----------
function salirTest() {
  abrirModal("¿Salir del test?", "<p>Si sales ahora se perderá este test y no se guardará el resultado.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn btn-peligro' onclick='confirmarSalirTest()'>Sí, salir</button><button class='btn btn-sec' onclick='cerrarModal()'>Seguir con el test</button></div>", "480px");
}
function confirmarSalirTest() { cerrarModal(); cancelarTest(); renderTodo(); }
function volverDeTest() { cancelarTest(); renderTodo(); window.scrollTo(0, 0); }
function repetirTest() {
  if (!estadoTest) return;
  const cfg = Object.assign({}, estadoTest.cfg);
  iniciarTest(cfg);
}

// ---------- HTML del test ----------
function htmlPuntosTest() {
  const t = estadoTest;
  return "<div class='test-progreso'>" + t.preguntas.map((q, i) => {
    let cl = "test-punto";
    if (i === t.indice) cl += " actual";
    if (t.respuestas[i] != null) cl += " resp";
    return "<button class='" + cl + "' style='border:0;padding:0;cursor:pointer' title='Pregunta " + (i + 1) + "' onclick='irAPreguntaTest(" + i + ")'></button>";
  }).join("") + "</div>";
}
function htmlCronoTest() {
  if (!estadoTest.finEn) return "";
  const rest = estadoTest.restante != null ? estadoTest.restante : Math.round((estadoTest.finEn - Date.now()) / 1000);
  return "<span id='test-crono' class='test-cronometro" + (rest <= 300 ? " aviso" : "") + "'>⏳ " + mmss(rest) + "</span>";
}
function htmlTestPregunta() {
  const t = estadoTest, cfg = t.cfg, q = t.preguntas[t.indice], n = t.preguntas.length;
  const tema = q.t != null ? BuscarTemaSeguro(q.t) : null;
  let contexto = "";
  if (tema) contexto = "Tema " + q.t + " · " + tema.corto + (q.k === 1 && cfg.modo === "esenciales" ? " · pregunta esencial" : "");
  else if (q.cat) contexto = "Psicotécnico · " + q.cat;
  else contexto = "Ortografía";
  const letras = ["A", "B", "C", "D"];
  return "<div class='test-cab'>" +
      "<div><div class='mini muted' style='font-weight:700'>" + esc(cfg.titulo) + "</div><h2 style='margin-top:2px'>Pregunta " + (t.indice + 1) + " de " + n + "</h2></div>" +
      "<div class='fila'>" + htmlCronoTest() + "<button class='btn btn-pequeno btn-sec' onclick='salirTest()'>Salir</button></div>" +
    "</div>" +
    htmlPuntosTest() +
    "<div class='tarjeta pregunta-caja'>" +
      "<div class='pregunta-num'>" + esc(contexto) + "</div>" +
      "<div class='pregunta-texto'>" + esc(q.p) + "</div>" +
      "<div class='opciones'>" + q.o.map((op, i) => {
        const sel = t.respuestas[t.indice] === i ? " sel" : "";
        return "<button class='opcion" + sel + "' onclick='responderTest(" + i + ")'><span class='letra'>" + letras[i] + "</span><span>" + esc(op) + "</span></button>";
      }).join("") + "</div>" +
      (cfg.modo === "simulacro" && !cfg.conTexto ? "<p class='mini muted' style='margin-top:12px'>Simulacro oficial: en el examen real las respuestas incorrectas y las preguntas en blanco restan. Puedes cambiar de pregunta y volver antes de entregar.</p>" : "") +
    "</div>" +
    "<div class='test-nav'>" +
      "<button class='btn btn-sec' onclick='navegarTest(-1)' " + (t.indice === 0 ? "disabled" : "") + ">← Anterior</button>" +
      "<div class='fila'>" +
        "<button class='btn btn-enlace' style='color:var(--texto-2);border:0;background:none;font-size:13px' onclick='dejarEnBlancoTest()'>Dejar en blanco</button>" +
        (t.indice < n - 1
          ? "<button class='btn' onclick='navegarTest(1)'>Siguiente →</button>"
          : "<button class='btn' onclick='pedirEntregarTest()'>Corregir test ✓</button>") +
      "</div>" +
    "</div>";
}
function BuscarTemaSeguro(id) { return buscarTema(id); }

function htmlTestTexto() {
  const t = estadoTest, datos = t.texto.datos;
  return "<div class='test-cab'>" +
      "<div><div class='mini muted' style='font-weight:700'>Simulacro · Ortografía · Parte b</div><h2 style='margin-top:2px'>Corrige el texto: tiene 20 faltas</h2></div>" +
      "<div class='fila'>" + htmlCronoTest() + "<button class='btn btn-pequeno btn-sec' onclick='salirTest()'>Salir</button></div>" +
    "</div>" +
    "<div class='aviso aviso-azul' style='margin-top:0'><span class='aviso-ico'>✍️</span><div>Corrige el texto <strong>a mano o en papel</strong> (o escribe las correcciones en el cuadro de abajo). Cuando termines, pulsa «Ver corrección». Cada falta no corregida resta <strong>0,75 puntos</strong> y necesitas al menos <strong>5/10</strong> en esta parte.</div></div>" +
    "<div class='tarjeta tarjeta-pad' style='margin-top:14px;white-space:pre-line;font-size:15px;line-height:1.75'>" + esc(datos.texto) + "</div>" +
    "<div class='campo' style='margin-top:14px'><label for='texto-correcciones'>Tus correcciones (opcional, para ordenarte)</label><textarea id='texto-correcciones' rows='4' style='max-width:100%' placeholder='Ej.: «a recibido» → «ha recibido»...'></textarea></div>" +
    "<div class='test-nav'><button class='btn btn-sec' onclick='salirTest()'>Salir</button><button class='btn' onclick='pedirVerCorreccionTexto()'>Ver corrección ➜</button></div>";
}
function htmlTestAutoeval() {
  const t = estadoTest, datos = t.texto.datos;
  const n = t.texto.marcadas.filter(Boolean).length;
  const totalFaltas = datos.faltas.length;
  const nota = Math.max(0, Math.round((10 - 0.75 * (totalFaltas - n)) * 100) / 100);
  return "<div class='test-cab'><div><div class='mini muted' style='font-weight:700'>Simulacro · Ortografía · Autoevaluación</div><h2 style='margin-top:2px'>Compara y marca lo que encontraste</h2></div></div>" +
    "<p class='muted' style='font-size:14px'>Estas son las " + totalFaltas + " faltas del texto. Marca <strong>solo las que realmente corregiste bien</strong> (sé honesto: así el resultado te sirve).</p>" +
    "<div class='tarjeta tarjeta-pad' style='margin-top:12px'><ul class='lista-limpia'>" +
    datos.faltas.map((f, i) => "<li><label style='display:flex;gap:10px;align-items:flex-start;cursor:pointer;width:100%'><input type='checkbox' style='margin-top:4px' " + (t.texto.marcadas[i] ? "checked" : "") + " onchange='toggleFaltaTexto(" + i + ")'><span><strong style='color:var(--rojo);text-decoration:line-through'>" + esc(f[0]) + "</strong> → <strong style='color:var(--verde)'>" + esc(f[1]) + "</strong></span></label></li>").join("") +
    "</ul></div>" +
    "<div class='aviso aviso-azul' style='margin-top:12px'><span class='aviso-ico'>📝</span><div id='auto-contador'>Has encontrado <strong>" + n + " de " + totalFaltas + "</strong> faltas. Nota de la parte b: <strong>" + formatoNota(nota) + " / 10</strong> (mínimo 5).</div></div>" +
    "<div class='test-nav'><button class='btn btn-sec' onclick='pasarATextoDeNuevo()'>← Volver al texto</button><button class='btn btn-grande' onclick='confirmarAutoeval()'>Terminar simulacro ✓</button></div>";
}
function pasarATextoDeNuevo() {
  if (!estadoTest) return;
  estadoTest.fase = "texto";
  estadoTest.finEn = null; // sin cronómetro al volver
  renderVista();
}

function etiquetaClaveDominio(k) {
  if (k === "orto") return "Ortografía";
  if (k === "psico") return "Psicotécnico";
  if (/^\d+$/.test(k)) { const t = buscarTema(Number(k)); return t ? "Tema " + k + " · " + t.corto : "Tema " + k; }
  return k;
}

function htmlResultadoTest() {
  const t = estadoTest, cfg = t.cfg, r = t.registro;
  const esSim = cfg.modo === "simulacro";
  const b = BAREMOS[cfg.baremo];
  const esOrto = cfg.sim === "ortografia";
  let badge, notaGrande, escala, okClase;
  if (esOrto) {
    badge = r.apto ? "<span class='badge badge-verde'>APTO ✓</span>" : "<span class='badge badge-rojo'>NO APTO</span>";
    notaGrande = formatoNota(r.nota); escala = "sobre 20 · test " + formatoNota(r.notaTest) + "/10 + texto " + formatoNota(r.texto.notaTexto) + "/10 · mínimo 5 en cada parte";
    okClase = r.apto ? "ok" : "mal";
  } else if (esSim) {
    badge = r.apto ? "<span class='badge badge-verde'>APTO ✓</span>" : "<span class='badge badge-rojo'>NO APTO</span>";
    notaGrande = formatoNota(r.nota); escala = "sobre " + formatoNota(r.max) + " · mínimo " + formatoNota(r.minimo) + " · " + (cfg.sim === "psico" ? "solo cuentan los aciertos" : "con penalización de errores y blancas");
    okClase = r.apto ? "ok" : "mal";
  } else {
    const esMini = cfg.modo === "esenciales";
    badge = cfg.sesionId ? "<span class='badge badge-verde'>✓ Sesión completada</span>" : (r.apto ? "<span class='badge badge-verde'>BIEN ✓</span>" : "<span class='badge badge-ambar'>A REPASAR</span>");
    notaGrande = formatoNota(r.nota10); escala = "sobre 10 · " + r.aciertos + " aciertos de " + r.total + (esMini ? " · mini test" : "");
    okClase = r.nota10 >= 5 ? "ok" : "mal";
  }

  let html = "<div class='tarjeta'>" +
    "<div class='resultado-hero'>" +
      "<div style='margin-bottom:8px'>" + badge + "</div>" +
      "<div class='mini muted' style='font-weight:700'>" + esc(cfg.titulo) + "</div>" +
      "<div class='resultado-nota " + okClase + "'>" + notaGrande + "</div>" +
      "<div class='resultado-escala'>" + esc(escala) + "</div>" +
      "<div class='resultado-rejilla'>" +
        "<div><strong>" + r.aciertos + "</strong><span>Aciertos</span></div>" +
        "<div><strong>" + r.errores + "</strong><span>Errores</span></div>" +
        "<div><strong>" + r.blancas + "</strong><span>En blanco</span></div>" +
        (esOrto ? "<div><strong>" + r.texto.encontradas + "/20</strong><span>Faltas encontradas</span></div>" : "<div><strong>" + formatoNota(r.nota10) + "</strong><span>Sobre 10</span></div>") +
      "</div>" +
      "<div class='mini muted' style='margin-top:12px'>Baremo: acierto " + (b.acierto >= 0 ? "+" : "") + formatoNota(b.acierto) + " · error " + formatoNota(b.error) + " · en blanco " + formatoNota(b.blanco) + "</div>" +
    "</div>" +
  "</div>";

  if (cfg.sesionId) {
    html += "<div class='aviso aviso-verde'><span class='aviso-ico'>✅</span><div>Esta sesión ya está marcada como hecha en tu calendario. " + (cfg.modo === "esenciales" ? "Has completado el estudio y el mini test." : "") + "</div></div>";
  }
  if (!esSim && r.nota10 < 5) {
    html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>📖</span><div>Has fallado bastante en este test. Antes de seguir, vuelve a leer las claves del tema y repite el test: en el examen cada fallo resta y el mínimo es eliminatorio.</div></div>";
  }
  if (!esSim && r.nota10 >= 9 && r.total >= 5) {
    html += "<div class='aviso aviso-verde'><span class='aviso-ico'>🌟</span><div>¡Excelente! Dominas esta parte. Sigue así.</div></div>";
  }

  // Desglose por temas / categorías
  const claves = Object.keys(r.porTema || {});
  if (claves.length > 1 || (claves.length === 1 && !/^\d+$/.test(claves[0]))) {
    let filas = claves.map(k => {
      const x = r.porTema[k], tot = x.a + x.e + x.b;
      const pct = tot ? Math.round((x.a / tot) * 100) : 0;
      return "<div class='dominio-fila'><span class='nom'>" + esc(etiquetaClaveDominio(k)) + "</span><span class='barra" + (pct < 50 ? " roja" : (pct < 75 ? " ambar" : "")) + "'><i style='width:" + pct + "%'></i></span><span class='val'>" + x.a + "/" + tot + "</span></div>";
    }).join("");
    html += "<div class='tarjeta tarjeta-pad' style='margin-top:16px'><h3 style='font-size:15px;margin-bottom:8px'>Resultado por " + (esOrto ? "bloques" : (claves[0] && /^\d+$/.test(claves[0]) ? "temas" : "categorías")) + "</h3>" + filas + "</div>";
  }

  // Revisión de preguntas
  const letras = ["A", "B", "C", "D"];
  const fallos = [], aciertos = [];
  t.preguntas.forEach((q, i) => {
    const rr = t.respuestas[i];
    const item = { q: q, rr: rr };
    if (rr != null && rr === q.c) aciertos.push(item); else fallos.push(item);
  });
  html += "<div class='seccion-titulo'><h2>Revisión del test</h2><span class='sub'>Aprende de cada fallo: es lo que más sube la nota</span></div>";
  if (fallos.length) {
    html += "<details class='tarjeta tarjeta-pad' open style='margin-bottom:10px'><summary style='cursor:pointer;font-weight:700'>❌ Fallos y preguntas en blanco (" + fallos.length + ")</summary><div style='margin-top:12px'>" +
      fallos.map(it => {
        const q = it.q, rr = it.rr;
        const contexto = q.t != null ? "Tema " + q.t : (q.cat ? "Psicotécnico · " + q.cat : "Ortografía");
        return "<div style='padding:12px 0;border-bottom:1px dashed var(--borde)'>" +
          "<div class='mini muted' style='font-weight:700;margin-bottom:4px'>" + esc(contexto) + "</div>" +
          "<div style='font-weight:650;margin-bottom:6px'>" + esc(q.p) + "</div>" +
          "<div class='pequena' style='color:var(--rojo)'>Tu respuesta: " + (rr == null ? "<em>en blanco</em>" : "<strong>" + letras[rr] + ".</strong> " + esc(q.o[rr])) + "</div>" +
          "<div class='pequena' style='color:var(--verde);margin-top:2px'>Correcta: <strong>" + letras[q.c] + ".</strong> " + esc(q.o[q.c]) + "</div>" +
          (q.e ? "<div class='explicacion'><strong>¿Por qué?</strong>" + esc(q.e) + "</div>" : "") +
        "</div>";
      }).join("") + "</div></details>";
  }
  if (aciertos.length) {
    html += "<details class='tarjeta tarjeta-pad'><summary style='cursor:pointer;font-weight:700'>✅ Aciertos (" + aciertos.length + ")</summary><div style='margin-top:12px'>" +
      aciertos.map(it => {
        const q = it.q;
        return "<div style='padding:10px 0;border-bottom:1px dashed var(--borde)'><div style='font-weight:600;margin-bottom:4px'>" + esc(q.p) + "</div><div class='pequena' style='color:var(--verde)'>✓ " + esc(q.o[q.c]) + "</div>" + (q.e ? "<div class='mini muted' style='margin-top:3px'>" + esc(q.e) + "</div>" : "") + "</div>";
      }).join("") + "</div></details>";
  }

  html += "<div class='fila envuelve' style='margin-top:18px'>" +
    "<button class='btn btn-grande' onclick='volverDeTest()'>Volver a " + esc(TITULOS_VISTA[t.vistaFondo] || "la vista anterior") + "</button>" +
    "<button class='btn btn-sec' onclick='repetirTest()'>🔁 Repetir con otras preguntas</button>" +
    (t.vistaFondo !== "hoy" ? "<button class='btn btn-sec' onclick=\"cancelarTest();irA('hoy')\">Ir a Hoy</button>" : "") +
  "</div>";
  return html;
}

function htmlTest() {
  if (!estadoTest) return "";
  switch (estadoTest.fase) {
    case "test": return htmlTestPregunta();
    case "texto": return htmlTestTexto();
    case "autoeval": return htmlTestAutoeval();
    case "resultado": return htmlResultadoTest();
    default: return "";
  }
}
