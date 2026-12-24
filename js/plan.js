// ============================================================
// Plan de estudio · fechas, baremos, generador del calendario y selección de preguntas
// ============================================================

const DIAS_SEMANA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function fechaISO(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + dd;
}
function parseISO(iso) { const p = String(iso).split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function addDias(d, n) { const c = new Date(d.getFullYear(), d.getMonth(), d.getDate()); c.setDate(c.getDate() + n); return c; }
function hoyISO() { return fechaISO(new Date()); }
function diffDias(isoA, isoB) { return Math.round((parseISO(isoB) - parseISO(isoA)) / 86400000); }
function fechaLarga(iso) { const d = parseISO(iso); return DIAS_SEMANA[d.getDay()] + ", " + d.getDate() + " de " + MESES[d.getMonth()] + " de " + d.getFullYear(); }
function fechaMedia(iso) { const d = parseISO(iso); return d.getDate() + " " + MESES_CORTOS[d.getMonth()] + " " + d.getFullYear(); }
function fechaCorta(iso) { const d = parseISO(iso); return d.getDate() + " " + MESES_CORTOS[d.getMonth()]; }
function sumarMinutosTexto(min) {
  const h = Math.floor(min / 60), m = min % 60;
  if (h && m) return h + " h " + m + " min";
  if (h) return h + " h";
  return m + " min";
}

// ---------- Baremos oficiales ----------
const BAREMOS = {
  b1: { clave: "b1", nombre: "Bloque I · Jurídico", acierto: 0.625, error: -0.20, blanco: -0.05, max: 50, minimo: 25, preguntas: 80, minutos: 80 },
  b2: { clave: "b2", nombre: "Bloque II · Ofimática", acierto: 1, error: -0.25, blanco: -0.10, max: 30, minimo: 15, preguntas: 30, minutos: 30 },
  ortografia: { clave: "ortografia", nombre: "Ortografía · Test", acierto: 0.5, error: -0.10, blanco: -0.05, max: 10, minimo: 5, preguntas: 20, minutos: 45 },
  psicotecnico: { clave: "psicotecnico", nombre: "Psicotécnico", acierto: 1, error: 0, blanco: 0, max: 50, minimo: 25, preguntas: 50, minutos: 50 }
};

function notaBaremo(baremoClave, aciertos, errores, blancas) {
  const b = BAREMOS[baremoClave];
  const n = aciertos * b.acierto + errores * b.error + blancas * b.blanco;
  return Math.round(n * 1000) / 1000;
}
function formatoNota(n) {
  const v = Math.round(n * 100) / 100;
  return (Math.abs(v - Math.round(v)) < 0.005 ? String(Math.round(v)) : v.toFixed(2).replace(".", ","));
}
function notaSobre10(nota, max) { return max > 0 ? Math.max(0, Math.min(10, (nota / max) * 10)) : 0; }

// ---------- Banco de preguntas: utilidades ----------
function barajar(arr) {
  const c = arr.slice();
  for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = c[i]; c[i] = c[j]; c[j] = t; }
  return c;
}
function normalizarPregunta(q) {
  const orden = barajar(q.o.map((_, i) => i));
  return { t: q.t || null, k: q.k || 0, cat: q.cat || null, p: q.p, o: orden.map(i => q.o[i]), c: orden.indexOf(q.c), e: q.e || "" };
}
function prepararPreguntas(lista) { return barajar(lista).map(normalizarPregunta); }

function preguntasDeTema(tema) {
  return (tema >= 31 ? PREGUNTAS_B2 : PREGUNTAS_B1).filter(q => q.t === tema);
}
function preguntasEsencialesDeTema(tema) {
  const lista = preguntasDeTema(tema).filter(q => q.k === 1);
  return lista.length ? lista : preguntasDeTema(tema);
}
function seleccionarPorTemas(temas, n) {
  const set = new Set(temas);
  const pool = PREGUNTAS_B1.filter(q => set.has(q.t));
  return barajar(pool).slice(0, n);
}
function seleccionarB1(n) {
  const porTema = {};
  for (let t = 1; t <= 30; t++) porTema[t] = barajar(PREGUNTAS_B1.filter(q => q.t === t));
  const temas = barajar(Object.keys(porTema).map(Number));
  const res = [];
  let i = 0, guardia = 0;
  while (res.length < n && guardia < 5000) {
    const t = temas[i % temas.length]; const lista = porTema[t];
    if (lista.length) res.push(lista.pop());
    i++; guardia++;
    if (temas.every(t2 => porTema[t2].length === 0)) break;
  }
  return barajar(res).slice(0, n);
}
function seleccionarB2(n) {
  const porTema = {};
  for (let t = 31; t <= 38; t++) porTema[t] = barajar(PREGUNTAS_B2.filter(q => q.t === t));
  const temas = barajar(Object.keys(porTema).map(Number));
  const res = []; let i = 0, guardia = 0;
  while (res.length < n && guardia < 2000) {
    const t = temas[i % temas.length]; const lista = porTema[t];
    if (lista.length) res.push(lista.pop());
    i++; guardia++;
    if (temas.every(t2 => porTema[t2].length === 0)) break;
  }
  return barajar(res).slice(0, n);
}
function seleccionarPsico(n) { return barajar(PSICOTECNICO).slice(0, n); }
function seleccionarOrtografia(n) { return barajar(ORTOGRAFIA).slice(0, n); }

// ---------- Temario: partes (dosis) ----------
function buscarTema(id) { return TEMAS.find(t => t.id === id); }
function dosisHecha(estado, temaId, parteId) {
  const t = buscarTema(temaId); if (!t) return false;
  const p = t.partes.find(x => x.id === parteId); if (!p) return false;
  const clave = temaId + ":" + parteId;
  if (estado && estado.dosis && Object.prototype.hasOwnProperty.call(estado.dosis, clave)) return !!estado.dosis[clave];
  return !!p.hecha;
}
function temaCompleto(estado, temaId) {
  const t = buscarTema(temaId); if (!t) return false;
  return t.partes.every(p => dosisHecha(estado, temaId, p.id));
}
function unidadHecha(estado, id) {
  const u = estado && estado.unidades && estado.unidades[id];
  return !!(u && u.hecha);
}

// ---------- Unidades y sesiones ----------
const REPASOS = [
  { id: "rep1", temas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], titulo: "Repaso 1 · Temas 1 a 10", corta: "Repaso T1-10" },
  { id: "rep2", temas: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], titulo: "Repaso 2 · Temas 11 a 20", corta: "Repaso T11-20" },
  { id: "rep3", temas: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30], titulo: "Repaso 3 · Temas 21 a 30", corta: "Repaso T21-30" },
  { id: "rep4", temas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], titulo: "Repaso 4 · Temas 1 a 15", corta: "Repaso T1-15" },
  { id: "rep5", temas: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], titulo: "Repaso 5 · Temas 16 a 30", corta: "Repaso T16-30" },
  { id: "rep6", temas: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30], titulo: "Repaso 6 · Repaso general (temas 1 a 30)", corta: "Repaso general" }
];

const SIMULACROS = {
  b1: { clave: "b1", nombre: "Bloque I · Temario jurídico", corto: "Simulacro B1", icono: "⚖️", preguntas: 80, minutos: 80, baremo: "b1", descripcion: "80 preguntas (+5 de reserva) · 80 minutos. Acierto +0,625 · error −0,20 · en blanco −0,05. Máximo 50 puntos · mínimo 25." },
  b2: { clave: "b2", nombre: "Bloque II · Informática y ofimática", corto: "Simulacro B2", icono: "💻", preguntas: 30, minutos: 30, baremo: "b2", descripcion: "30 preguntas · 30 minutos. Acierto +1,00 · error −0,25 · en blanco −0,10. Máximo 30 puntos · mínimo 15." },
  ortografia: { clave: "ortografia", nombre: "Ortografía (test + texto)", corto: "Simulacro Ortografía", icono: "✍️", preguntas: 20, minutos: 45, baremo: "ortografia", descripcion: "20 preguntas tipo test + corrección de un texto con 20 faltas · 45 minutos. Test: acierto +0,50 · error −0,10 · en blanco −0,05. Mínimo 5 puntos en cada parte." },
  psico: { clave: "psicotecnico", nombre: "Psicotécnico", corto: "Simulacro Psicotécnico", icono: "🧠", preguntas: 50, minutos: 50, baremo: "psicotecnico", descripcion: "50 preguntas · 50 minutos. Solo cuentan los aciertos (sin penalización) · apto con 25 o más aciertos." }
};

function etiquetaParte(parteId) { return String(parteId).replace(/^\d+/, "").toUpperCase(); }

// Devuelve la parte del temario (con su rango "estudiar") a la que corresponde una sesión de estudio.
function parteDeSesion(s) {
  if (!s || (s.tipo !== "estudio" && s.tipo !== "of-estudio")) return null;
  const t = buscarTema(s.tema);
  return t ? (t.partes.find(x => x.id === s.parte) || null) : null;
}
function textoEstudiarSesion(s) {
  const p = parteDeSesion(s);
  return p && p.estudiar ? p.estudiar : "";
}

function sesionEstudio(temaId, parteId) {
  const t = buscarTema(temaId); const p = t.partes.find(x => x.id === parteId);
  const esB2 = t.bloque === 2;
  return {
    id: "est:" + temaId + ":" + parteId, clave: true, tipo: esB2 ? "of-estudio" : "estudio", check: "estudio",
    tema: temaId, parte: parteId, minutos: esB2 ? 80 : 70,
    etiquetaCorta: (esB2 ? "Ofim. T" : "T") + temaId + (esB2 ? "" : "·" + etiquetaParte(parteId)),
    titulo: esB2
      ? "Tema " + temaId + " · " + t.corto + ": " + p.titulo
      : "Tema " + temaId + " · Parte " + etiquetaParte(parteId) + ": " + p.titulo,
    detalle: p.detalle,
    miniTest: { modo: "esenciales", tema: temaId },
    esB2: esB2
  };
}
function sesionTestTema(temaId) {
  const t = buscarTema(temaId); const esB2 = t.bloque === 2;
  return {
    id: "test:" + temaId, clave: true, tipo: esB2 ? "of-test" : "test", check: "test",
    tema: temaId, minutos: 30, etiquetaCorta: "Test T" + temaId,
    titulo: "Test del Tema " + temaId + " · " + t.corto,
    detalle: esB2 ? "Test completo del tema de ofimática, con corrección y explicación." : "Test completo del tema con corrección y explicación. Revisa los fallos antes de pasar al siguiente.",
    test: { modo: "tema", tema: temaId }, esB2: esB2
  };
}
function sesionRepaso(r) {
  const n = r.id === "rep6" ? 25 : 20;
  return {
    id: "rep:" + r.id, clave: true, tipo: "repaso", check: "test", repaso: r.id, minutos: n === 25 ? 50 : 45,
    etiquetaCorta: r.corta, titulo: r.titulo,
    detalle: "Repaso activo: haz el test de repaso (" + n + " preguntas de estos temas) y anota en una hoja los artículos o conceptos que falles.",
    test: { modo: "repaso", temas: r.temas, n: n }
  };
}
function sesionSimulacro(sim, id, minutos) {
  const s = SIMULACROS[sim];
  return {
    id: id, clave: true, tipo: "simulacro", check: "test", simulacro: sim, minutos: minutos || s.minutos,
    etiquetaCorta: s.corto.replace("Simulacro ", "Sim. "), titulo: s.corto + " · " + s.nombre,
    detalle: s.descripcion, test: { modo: "simulacro", sim: sim }
  };
}
function sesionFinal(item, iso) {
  if (item.tipo === "simulacro") return sesionSimulacro(item.sim, "fin:" + item.sim + ":" + iso);
  if (item.tipo === "repaso-debil") return {
    id: "fin:debil:" + iso, clave: true, tipo: "repaso", check: "test", minutos: 40,
    etiquetaCorta: "Tus puntos débiles", titulo: "Repaso de tus puntos débiles",
    detalle: "Test de 15 preguntas con más peso en los temas que peor se te dan según tus resultados. Si aún no hay datos suficientes, se eligen al azar.",
    test: { modo: "debil", n: 15 }
  };
  return {
    id: "fin:general:" + iso, clave: true, tipo: "repaso", check: "test", minutos: 40,
    etiquetaCorta: "Repaso general", titulo: "Repaso general · Temas 1 a 30",
    detalle: "Test de repaso de 20 preguntas repartidas entre todos los temas del bloque I.",
    test: { modo: "repaso", temas: REPASOS[5].temas, n: 20 }
  };
}
const CICLO_FINAL = [
  { tipo: "simulacro", sim: "b1" }, { tipo: "repaso-debil" }, { tipo: "simulacro", sim: "b2" }, { tipo: "repaso-general" },
  { tipo: "simulacro", sim: "ortografia" }, { tipo: "repaso-debil" }, { tipo: "simulacro", sim: "psico" }
];

function sesionPractica(iso, indice, temasVistos) {
  const orden = ["orto", "psico", "relampago"];
  let subtipo = orden[indice % 3];
  if (subtipo === "relampago" && (!temasVistos || temasVistos.length === 0)) subtipo = "orto";
  let titulo, detalle, test, etiquetaCorta;
  if (subtipo === "orto") {
    titulo = "Práctica diaria · Ortografía (4 preguntas)"; etiquetaCorta = "Práctica: ortografía";
    detalle = "Cuatro preguntas de ortografía con corrección inmediata. En el examen real esta parte es eliminatoria.";
    test = { modo: "orto-rapido", n: 4 };
  } else if (subtipo === "psico") {
    titulo = "Práctica diaria · Psicotécnico (4 preguntas)"; etiquetaCorta = "Práctica: psicotécnico";
    detalle = "Cuatro preguntas de series, cálculo, lógica o verbal. En el examen real el psicotécnico es eliminatorio (mínimo 25 aciertos).";
    test = { modo: "psico-rapido", n: 4 };
  } else {
    titulo = "Práctica diaria · Test relámpago de repaso (4 preguntas)"; etiquetaCorta = "Práctica: test relámpago";
    detalle = "Cuatro preguntas al azar de temas que ya has estudiado, para no olvidar lo anterior.";
    test = { modo: "relampago", temas: temasVistos.slice(), n: 4 };
  }
  return { id: "prac:" + iso, clave: false, tipo: "practica", check: "test", subtipo: subtipo, minutos: 15, etiquetaCorta: etiquetaCorta, titulo: titulo, detalle: detalle, test: test };
}

function unidadesPorDiaSegunHoras(horas) {
  const h = Number(horas) || 2;
  return Math.max(1, Math.min(3, Math.floor((h + 0.5) / 2)));
}

// ---------- Generador del plan ----------
// opciones.desde: fecha ISO a partir de la cual se reasigna la cola. Los días anteriores se copian de opciones.planAnterior.
function generarPlan(ajustes, estado, opciones) {
  opciones = opciones || {};
  const desde = opciones.desde || null;
  const planAnterior = opciones.planAnterior || null;
  const anclarHechas = !!opciones.anclarHechas;
  const inicioISO = ajustes.fechaInicio || "2026-12-20";
  const inicio = parseISO(inicioISO);
  const examenISO = ajustes.fechaExamen || null;
  const examen = examenISO ? parseISO(examenISO) : null;
  const HORIZONTE_BASE = 210;
  const fin = examen ? addDias(examen, -1) : addDias(inicio, HORIZONTE_BASE);
  const finISO = examenISO || fechaISO(fin);
  const usarFestivos = ajustes.saltarFestivos !== false;
  const festivos = new Set(usarFestivos ? CONVOCATORIA.festivos : []);
  const horas = Number(ajustes.horasDia) || 2;
  const unidadesDia = unidadesPorDiaSegunHoras(horas);
  const hoy = hoyISO();

  // Al regenerar el plan, las sesiones ya completadas se conservan en el día en que se
  // hicieron (según estado.unidades), en lugar de desaparecer y dejar los días pasados
  // llenos de tareas pendientes. Las sesiones solo empezadas (parciales) siguen en la
  // cola para poder terminarlas desde hoy.
  const todas = {};
  const anclaPorFecha = {};
  const ancladas = new Set();
  if (anclarHechas) {
    for (const t of TEMAS.filter(t => t.bloque === 1)) {
      for (const p of t.partes) { const s = sesionEstudio(t.id, p.id); todas[s.id] = s; }
      const sTest = sesionTestTema(t.id); todas[sTest.id] = sTest;
    }
    REPASOS.forEach(r => { const s = sesionRepaso(r); todas[s.id] = s; });
    ["b2", "ortografia", "psico", "b1"].forEach(s => { const ses = sesionSimulacro(s, "sim:" + s); todas[ses.id] = ses; });
    for (const t of TEMAS.filter(t => t.bloque === 2)) {
      const sEst = sesionEstudio(t.id, t.partes[0].id); todas[sEst.id] = sEst;
      const sTest = sesionTestTema(t.id); todas[sTest.id] = sTest;
    }
    Object.keys(estado.unidades || {}).forEach(id => {
      const s = todas[id]; if (!s) return;
      const u = estado.unidades[id];
      if (!u || estadoSesion(s, estado) !== "hecha") return;
      let f = u.fecha || (u.fechaHecha ? String(u.fechaHecha).slice(0, 10) : "");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f)) return;
      if (f < inicioISO) f = inicioISO;
      if (f > finISO) return;
      ancladas.add(id);
      (anclaPorFecha[f] = anclaPorFecha[f] || []).push(s);
    });
  }

  // Cola principal del bloque I (solo lo pendiente)
  const cola = [];
  for (const t of TEMAS.filter(t => t.bloque === 1)) {
    for (const p of t.partes) if (!dosisHecha(estado, t.id, p.id)) { const s = sesionEstudio(t.id, p.id); if (!ancladas.has(s.id)) cola.push(s); }
    const sTest = sesionTestTema(t.id);
    if (!unidadHecha(estado, sTest.id) && !ancladas.has(sTest.id)) cola.push(sTest);
  }
  REPASOS.forEach(r => { const s = sesionRepaso(r); if (!unidadHecha(estado, s.id) && !ancladas.has(s.id)) cola.push(s); });
  ["b2", "ortografia", "psico", "b1"].forEach(s => { const ses = sesionSimulacro(s, "sim:" + s); if (!unidadHecha(estado, ses.id) && !ancladas.has(ses.id)) cola.push(ses); });

  // Cola de ofimática (bloque II): un estudio + un test por tema
  const colaOf = [];
  for (const t of TEMAS.filter(t => t.bloque === 2)) {
    const sEst = sesionEstudio(t.id, t.partes[0].id);
    if (!dosisHecha(estado, t.id, t.partes[0].id) && !ancladas.has(sEst.id)) colaOf.push(sEst);
    const sTest = sesionTestTema(t.id);
    if (!unidadHecha(estado, sTest.id) && !ancladas.has(sTest.id)) colaOf.push(sTest);
  }

  const dias = [];
  let iCola = 0, iOf = 0, iFin = 0, nPractica = 0, ultimaCola = null;
  const temasVistos = new Set();
  const planViejo = planAnterior && Array.isArray(planAnterior.dias) ? planAnterior.dias : [];
  if (anclarHechas) {
    Object.keys(anclaPorFecha).forEach(f => {
      if (f < hoy) anclaPorFecha[f].forEach(s => { if (s.tema && (s.tipo === "estudio" || s.tipo === "of-estudio")) temasVistos.add(s.tema); });
    });
  }

  for (let d = new Date(inicio); d <= fin; d = addDias(d, 1)) {
    const iso = fechaISO(d), dow = d.getDay();
    const esInicio = iso === inicioISO;

    const anclasDia = anclarHechas && anclaPorFecha[iso] ? anclaPorFecha[iso] : [];

    // Días anteriores a hoy: se reconstruyen solo con las sesiones ya completadas, en su fecha real.
    if (anclarHechas && iso < hoy) {
      if (!anclasDia.length) {
        // Aunque no haya sesión principal, si la práctica diaria de ese día está hecha se muestra.
        const uPrac = estado.unidades && estado.unidades["prac:" + iso];
        if (uPrac && (uPrac.hecha || uPrac.estudio)) {
          const dia = { fecha: iso, dow: dow, tipo: "estudio", titulo: "", titulos: [], sesiones: [], minutos: 0 };
          const prac = sesionPractica(iso, nPractica, Array.from(temasVistos));
          nPractica++;
          dia.sesiones.push(prac);
          dia.titulo = prac.etiquetaCorta;
          dia.titulos = [prac.etiquetaCorta];
          dia.minutos = prac.minutos || 0;
          dias.push(dia);
          continue;
        }
        if (!esInicio) {
          if (dow === 0 && ajustes.domingoDescanso !== false) { dias.push({ fecha: iso, dow: dow, tipo: "descanso", titulo: "", titulos: [], sesiones: [], minutos: 0 }); continue; }
          if (festivos.has(iso)) { dias.push({ fecha: iso, dow: dow, tipo: "festivo", titulo: "", titulos: [], sesiones: [], minutos: 0 }); continue; }
        }
        // Día pasado sin actividad: se deja vacío; no se rellena con tareas pendientes.
        dias.push({ fecha: iso, dow: dow, tipo: "estudio", titulo: "", titulos: [], sesiones: [], minutos: 0 });
        continue;
      }
      const dia = { fecha: iso, dow: dow, tipo: "estudio", titulo: "", titulos: [], sesiones: [], minutos: 0 };
      anclasDia.forEach(s => dia.sesiones.push(s));
      const p0 = anclasDia[0];
      if (p0.tipo === "estudio") dia.tipo = "estudio";
      else if (p0.tipo === "of-estudio" || p0.tipo === "of-test") dia.tipo = "ofimatica";
      else if (p0.tipo === "test") dia.tipo = "test";
      else if (p0.tipo === "repaso") dia.tipo = "repaso";
      else if (p0.tipo === "simulacro") dia.tipo = "simulacro";
      dia.titulo = anclasDia.map(s => s.etiquetaCorta).join(" + ");
      if (!anclasDia.some(s => s.tipo === "simulacro")) {
        const prac = sesionPractica(iso, nPractica, Array.from(temasVistos));
        nPractica++;
        dia.sesiones.push(prac);
        dia.titulos = anclasDia.map(s => s.etiquetaCorta).concat(prac.etiquetaCorta);
      } else {
        dia.titulos = anclasDia.map(s => s.etiquetaCorta);
      }
      dia.minutos = dia.sesiones.reduce((a, s) => a + (s.minutos || 0), 0);
      dias.push(dia);
      continue;
    }

    if (desde && iso < desde && planViejo.length) {
      const prev = planViejo.find(x => x.fecha === iso);
      if (prev) {
        (prev.sesiones || []).forEach(s => { if (s.tema && (s.tipo === "estudio" || s.tipo === "of-estudio")) temasVistos.add(s.tema); });
        dias.push(prev);
        continue;
      }
      // Si el plan anterior no tenía ese día (p. ej. horizonte distinto) se genera normal.
    }

    const dia = { fecha: iso, dow: dow, tipo: "estudio", titulo: "", titulos: [], sesiones: [], minutos: 0 };
    if (!esInicio) {
      if (dow === 0 && ajustes.domingoDescanso !== false && !anclasDia.length) { dia.tipo = "descanso"; dias.push(dia); continue; }
      if (festivos.has(iso) && !anclasDia.length) { dia.tipo = "festivo"; dias.push(dia); continue; }
    }
    const principales = anclasDia.slice();
    const anclasB2 = principales.filter(s => s.esB2).length;
    if (dow === 6 && anclasB2 === 0 && iOf < colaOf.length) {
      principales.push(colaOf[iOf++]);
    } else {
      const cupo = Math.max(0, unidadesDia - principales.filter(s => s.clave).length);
      for (let k = 0; k < cupo && iCola < cola.length; k++) principales.push(cola[iCola++]);
      if (principales.length === 0) {
        for (let k = 0; k < unidadesDia && iOf < colaOf.length; k++) principales.push(colaOf[iOf++]);
      }
      if (principales.length === 0) {
        // Se acabó el contenido: fase final de repaso y simulacros
        if (desde && iso < desde) {
          // Día pasado sin plan anterior: se deja vacío
          dia.tipo = "descanso"; dias.push(dia); continue;
        }
        const item = CICLO_FINAL[iFin % CICLO_FINAL.length]; iFin++;
        principales.push(sesionFinal(item, iso));
      }
    }
    for (const s of principales) {
      dia.sesiones.push(s);
      if (s.tema && (s.tipo === "estudio" || s.tipo === "of-estudio")) temasVistos.add(s.tema);
      const esDeCola = s.tipo === "estudio" || s.tipo === "test" || s.tipo === "of-estudio" || s.tipo === "of-test" || s.tipo === "repaso" || s.tipo === "simulacro";
      if (esDeCola && !String(s.id).startsWith("fin:")) ultimaCola = iso;
    }
    const p0 = principales[0];
    if (p0.tipo === "estudio") dia.tipo = "estudio";
    else if (p0.tipo === "of-estudio" || p0.tipo === "of-test") dia.tipo = "ofimatica";
    else if (p0.tipo === "test") dia.tipo = "test";
    else if (p0.tipo === "repaso") dia.tipo = "repaso";
    else if (p0.tipo === "simulacro") dia.tipo = "simulacro";
    dia.titulo = principales.map(s => s.etiquetaCorta).join(" + ");

    const haySimulacro = principales.some(s => s.tipo === "simulacro");
    if (!haySimulacro) {
      const prac = sesionPractica(iso, nPractica, Array.from(temasVistos));
      nPractica++;
      dia.sesiones.push(prac);
      dia.titulos = principales.map(s => s.etiquetaCorta).concat(prac.etiquetaCorta);
    } else {
      dia.titulos = principales.map(s => s.etiquetaCorta);
    }
    dia.minutos = dia.sesiones.reduce((a, s) => a + (s.minutos || 0), 0);
    dias.push(dia);
  }
  if (examenISO) {
    dias.push({ fecha: examenISO, dow: examen.getDay(), tipo: "examen", titulo: "Examen", titulos: ["Examen oficial"], sesiones: [], minutos: 0 });
  }

  return {
    inicio: inicioISO, fin: finISO, examen: examenISO, dias: dias, unidadesPorDia: unidadesDia,
    colaTotal: cola.length, colaRestante: Math.max(0, cola.length - iCola),
    ofTotal: colaOf.length, ofRestante: Math.max(0, colaOf.length - iOf), finCiclo: iFin,
    finContenido: (Math.max(0, cola.length - iCola) === 0 && Math.max(0, colaOf.length - iOf) === 0) ? ultimaCola : null,
    resumen: resumirPlan(dias, estado)
  };
}

function resumirPlan(dias, estado) {
  const r = { activos: 0, hechos: 0, parciales: 0, descansos: 0, festivos: 0, examen: false, sesiones: 0, sesionesHechas: 0, estudio: 0, test: 0, repaso: 0, simulacro: 0, practica: 0, ofimatica: 0, minutosPendientes: 0 };
  for (const d of dias) {
    if (d.tipo === "descanso") { r.descansos++; continue; }
    if (d.tipo === "festivo") { r.festivos++; continue; }
    if (d.tipo === "examen") { r.examen = true; continue; }
    r.activos++;
    const e = estadoDia(d, estado);
    if (e === "hecho") r.hechos++; else if (e === "parcial") r.parciales++;
    for (const s of d.sesiones) {
      r.sesiones++;
      if (s.tipo === "estudio" || s.tipo === "of-estudio") r.estudio++;
      else if (s.tipo === "test" || s.tipo === "of-test") r.test++;
      else if (s.tipo === "repaso") r.repaso++;
      else if (s.tipo === "simulacro") r.simulacro++;
      else if (s.tipo === "practica") r.practica++;
      if (s.esB2) r.ofimatica++;
      if (estadoSesion(s, estado) === "hecha") r.sesionesHechas++;
      else r.minutosPendientes += (s.minutos || 0);
    }
  }
  r.porcentaje = r.activos ? Math.round((r.hechos / r.activos) * 100) : 0;
  return r;
}

function estadoSesion(s, estado) {
  const u = estado.unidades && estado.unidades[s.id];
  if (!u) return "pendiente";
  if (s.check === "estudio") {
    if (u.estudio && u.hecha) return "hecha";
    if (u.estudio || u.hecha) return "parcial";
    return "pendiente";
  }
  if (u.hecha) return "hecha";
  if (u.estudio) return "parcial";
  return "pendiente";
}
function estadoDia(dia, estado) {
  if (dia.tipo === "descanso") return "descanso";
  if (dia.tipo === "festivo") return "festivo";
  if (dia.tipo === "examen") return "examen";
  if (!dia.sesiones.length) return "vacio";
  let hechas = 0, parcial = false;
  for (const s of dia.sesiones) {
    const e = estadoSesion(s, estado);
    if (e === "hecha") hechas++;
    else if (e === "parcial") parcial = true;
  }
  if (hechas === dia.sesiones.length) return "hecho";
  if (hechas > 0 || parcial) return "parcial";
  return "pendiente";
}
function diaEnPlan(plan, iso) { return plan.dias.find(d => d.fecha === iso) || null; }
function sesionesDePlan(plan) { const r = []; plan.dias.forEach(d => d.sesiones.forEach(s => r.push({ dia: d, sesion: s }))); return r; }
function buscarSesionEnPlan(plan, id) {
  for (const d of plan.dias) for (const s of d.sesiones) if (s.id === id) return { dia: d, sesion: s };
  return null;
}

// ---------- Racha y estadísticas ----------
function calcularRacha(estado) {
  // Días consecutivos (hasta hoy) en los que se ha completado alguna sesión o test
  const hechos = new Set();
  Object.keys(estado.unidades || {}).forEach(k => { const u = estado.unidades[k]; if (u && (u.hecha || u.estudio)) hechos.add(u.fecha || ""); });
  (estado.tests || []).forEach(t => { if (t.fecha) hechos.add(String(t.fecha).slice(0, 10)); });
  let racha = 0; let d = new Date();
  const hoy = fechaISO(d);
  if (!hechos.has(hoy)) d = addDias(d, -1);
  let guardia = 0;
  while (guardia < 400) {
    const iso = fechaISO(d);
    if (hechos.has(iso)) { racha++; d = addDias(d, -1); guardia++; }
    else break;
  }
  return racha;
}

function temasEstudiados(estado) {
  // Temas con TODAS sus partes hechas (según dosis)
  let n = 0;
  for (const t of TEMAS) if (temaCompleto(estado, t.id)) n++;
  return n;
}

// ---------- Viabilidad con fecha de examen ----------
function analizarViabilidad(ajustes, estado) {
  const examenISO = ajustes.fechaExamen;
  if (!examenISO) return null;
  const inicioISO = ajustes.fechaInicio || "2026-12-20";
  const diasHastaExamen = diffDias(inicioISO, examenISO);
  const examen = parseISO(examenISO);
  const inicio = parseISO(inicioISO);
  const plan = generarPlan(ajustes, estado);
  if (diasHastaExamen <= 0) {
    return { examen: examenISO, diasHastaExamen: diasHastaExamen, antesDeInicio: true, factible: false, plan: plan, activos: 0, horasRecomendadas: null, margen: 0, colaRestante: plan.colaRestante, ofRestante: plan.ofRestante };
  }
  const activos = plan.dias.filter(d => d.tipo !== "descanso" && d.tipo !== "festivo" && d.tipo !== "examen").length;
  const festivos = new Set(ajustes.saltarFestivos !== false ? CONVOCATORIA.festivos : []);
  let laborables = 0, sabados = 0;
  for (let d = new Date(inicio); d < examen; d = addDias(d, 1)) {
    const iso = fechaISO(d), dow = d.getDay();
    if (iso !== inicioISO && dow === 0 && ajustes.domingoDescanso !== false) continue;
    if (festivos.has(iso)) continue;
    if (dow === 6) sabados++; else laborables++;
  }
  // Unidades pendientes (informativo)
  let dosisPend = 0, testsB1Pend = 0, repasosPend = 0, simsPend = 0, ofPend = 0;
  for (const t of TEMAS.filter(t => t.bloque === 1)) {
    for (const p of t.partes) if (!dosisHecha(estado, t.id, p.id)) dosisPend++;
    if (!unidadHecha(estado, "test:" + t.id)) testsB1Pend++;
  }
  REPASOS.forEach(r => { if (!unidadHecha(estado, "rep:" + r.id)) repasosPend++; });
  ["b2", "ortografia", "psico", "b1"].forEach(s => { if (!unidadHecha(estado, "sim:" + s)) simsPend++; });
  for (const t of TEMAS.filter(t => t.bloque === 2)) {
    if (!dosisHecha(estado, t.id, t.partes[0].id)) ofPend++;
    if (!unidadHecha(estado, "test:" + t.id)) ofPend++;
  }
  const unidadesB1 = dosisPend + testsB1Pend + repasosPend + simsPend;
  const unidadesOf = ofPend;
  const factible = plan.colaRestante === 0 && plan.ofRestante === 0;
  let horasRecomendadas = null;
  if (factible) {
    horasRecomendadas = Math.max(1.5, Number(ajustes.horasDia) || 2);
    // Si con menos horas también cupiera, no lo complicamos: mostramos las horas actuales.
  } else {
    let udProbada = plan.unidadesPorDia;
    for (let h = (Number(ajustes.horasDia) || 2) + 0.5; h <= 12; h += 0.5) {
      const ud = unidadesPorDiaSegunHoras(h);
      if (ud === udProbada) continue;
      udProbada = ud;
      const p2 = generarPlan(Object.assign({}, ajustes, { horasDia: h }), estado);
      if (p2.colaRestante === 0 && p2.ofRestante === 0) { horasRecomendadas = h; break; }
    }
  }
  return {
    examen: examenISO, diasHastaExamen: diasHastaExamen, activos: activos, laborables: laborables, sabados: sabados,
    unidadesB1: unidadesB1, unidadesOf: unidadesOf, unidadesDia: plan.unidadesPorDia,
    factible: factible, horasRecomendadas: horasRecomendadas,
    colaRestante: plan.colaRestante, ofRestante: plan.ofRestante, plan: plan,
    finContenido: plan.finContenido, antesDeInicio: false,
    margen: factible ? diffDias(plan.finContenido || examenISO, examenISO) : -(plan.colaRestante + plan.ofRestante)
  };
}
