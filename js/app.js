// ============================================================
// Aplicación · estado, almacenamiento, router, modales y acciones comunes
// ============================================================

const CLAVE_ESTADO = "guadarrama_estudio_v1";
const CLAVE_TEMA = "guadarrama_tema_v1";
const FECHA_INICIO_DEFECTO = "2026-12-20";
// Súbela cuando cambie la estructura del temario o del plan: la web regenera el calendario
// conservando las dosis estudiadas y los tests.
// v4: regenera los calendarios antiguos del Tema 2 Parte B (versión anterior del temario).
const VERSION_ESTRUCTURA = 4;
const VISTAS = {};
const DESPUES = {};
const TITULOS_VISTA = { hoy: "Hoy", calendario: "Calendario", temario: "Temario", tests: "Tests", simulacros: "Simulacros", progreso: "Progreso", convocatoria: "Convocatoria", ajustes: "Ajustes" };
const RUTAS = Object.keys(TITULOS_VISTA);

let estado = null;
let plan = null;
let modalDiaAbierto = null;
var estadoTest = null;

// ---------- Utilidades ----------
function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function capitalizar(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
function formatoFechaHora(isoDateTime) {
  if (!isoDateTime) return "";
  const d = new Date(isoDateTime);
  if (isNaN(d.getTime())) return String(isoDateTime).slice(0, 16);
  const dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0"), hh = String(d.getHours()).padStart(2, "0"), mi = String(d.getMinutes()).padStart(2, "0");
  return dd + "/" + mm + "/" + d.getFullYear() + " " + hh + ":" + mi;
}
function $(id) { return document.getElementById(id); }

function toast(texto) {
  const caja = $("toasts"); if (!caja) return;
  const t = document.createElement("div"); t.className = "toast"; t.textContent = texto;
  caja.appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 320); }, 2600);
}

// ---------- Estado ----------
function estadoInicial() {
  return {
    version: 1,
    ajustes: { fechaInicio: FECHA_INICIO_DEFECTO, fechaExamen: null, fechaExamenOficial: null, horasDia: 2, saltarFestivos: true, domingoDescanso: true },
    dosis: {},
    unidades: {},
    tests: [],
    plan: null
  };
}
function normalizarEstado(obj) {
  const base = estadoInicial();
  if (!obj || typeof obj !== "object") return base;
  const e = Object.assign({}, base, obj);
  e.ajustes = Object.assign({}, base.ajustes, obj.ajustes || {});
  e.ajustes.horasDia = Number(e.ajustes.horasDia) || 2;
  e.dosis = obj.dosis && typeof obj.dosis === "object" ? obj.dosis : {};
  e.unidades = obj.unidades && typeof obj.unidades === "object" ? obj.unidades : {};
  e.tests = Array.isArray(obj.tests) ? obj.tests : [];
  return e;
}
function cargarEstado() {
  try {
    const raw = localStorage.getItem(CLAVE_ESTADO);
    if (raw) return normalizarEstado(JSON.parse(raw));
  } catch (err) { console.warn("No se pudo leer el progreso guardado:", err); }
  return estadoInicial();
}
function guardarEstado() {
  try { localStorage.setItem(CLAVE_ESTADO, JSON.stringify(estado)); }
  catch (err) { console.warn("No se pudo guardar el progreso:", err); toast("No se pudo guardar el progreso en este navegador"); }
  if (typeof programarSubidaSync === "function") programarSubidaSync();
}

function firmaAjustes(a) {
  return [a.fechaInicio, a.fechaExamen || "", a.horasDia, a.saltarFestivos !== false, a.domingoDescanso !== false].join("|");
}
function generarYGuardar(opts) {
  opts = opts || {};
  const nuevo = generarPlan(estado.ajustes, estado, { desde: opts.desde || null, planAnterior: opts.planAnterior || null });
  nuevo.firma = firmaAjustes(estado.ajustes);
  nuevo.versionEstructura = VERSION_ESTRUCTURA;
  nuevo.generado = new Date().toISOString();
  estado.plan = nuevo;
  plan = nuevo;
  guardarEstado();
  return nuevo;
}
// modo: "auto" (solo si falta o cambió la firma) | "inicio" (regenera todo) | "hoy" (conserva días pasados y redistribuye desde hoy)
function asegurarPlan(modo) {
  modo = modo || "auto";
  if (modo === "auto") {
    // Si cambió la estructura del temario (p. ej. el art. 64 vuelve a la sesión de hoy), se regenera
    // desde el inicio. Las dosis y los tests ya hechos se conservan porque van por id.
    if (estado.plan && estado.plan.versionEstructura !== VERSION_ESTRUCTURA) return generarYGuardar();
    if (estado.plan && estado.plan.firma === firmaAjustes(estado.ajustes) && Array.isArray(estado.plan.dias)) { plan = estado.plan; return plan; }
    if (estado.plan) return generarYGuardar({ desde: hoyISO(), planAnterior: estado.plan });
    return generarYGuardar();
  }
  if (modo === "inicio") return generarYGuardar();
  const congelado = estado.plan || null;
  let desde = hoyISO();
  if (desde < estado.ajustes.fechaInicio) desde = estado.ajustes.fechaInicio;
  return generarYGuardar({ desde: desde, planAnterior: congelado });
}

// ---------- Router ----------
function vistaActual() {
  const h = String(location.hash || "").replace(/^#\/?/, "").split("?")[0];
  return RUTAS.indexOf(h) >= 0 ? h : "hoy";
}
function irA(vista) { location.hash = "#/" + vista; }

function renderTodo() {
  const v = vistaActual();
  const tt = $("topbar-titulo"); if (tt) tt.textContent = TITULOS_VISTA[v] || "Hoy";
  const tf = $("topbar-fecha"); if (tf) tf.textContent = capitalizar(fechaLarga(hoyISO()));
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("activo", a.getAttribute("data-vista") === v));
  const rc = $("racha-caja");
  if (rc) {
    const r = calcularRacha(estado);
    rc.innerHTML = r > 0 ? "<strong>🔥 " + r + "</strong>" + (r === 1 ? "día seguido" : "días seguidos") : "<strong>🔥 0</strong>Empieza hoy tu racha";
  }
  renderVista();
}
function renderVista() {
  const cont = $("vista"); if (!cont) return;
  if (estadoTest) {
    cont.innerHTML = htmlTest();
    if (typeof postTest === "function") postTest();
    window.scrollTo(0, 0);
    return;
  }
  const v = vistaActual();
  const fn = VISTAS[v];
  cont.innerHTML = fn ? fn() : "<p>Vista no encontrada</p>";
  if (typeof DESPUES[v] === "function") DESPUES[v]();
  if (modalDiaAbierto) refrescarModalDia();
}

// ---------- Modal ----------
function abrirModal(titulo, html, ancho) {
  $("modal-titulo").textContent = titulo;
  $("modal-cuerpo").innerHTML = html;
  const caja = document.querySelector("#modal .modal-caja");
  if (caja) caja.style.maxWidth = ancho || "620px";
  $("modal").classList.remove("oculto");
  document.body.style.overflow = "hidden";
}
function cerrarModal() {
  $("modal").classList.add("oculto");
  document.body.style.overflow = "";
  const caja = document.querySelector("#modal .modal-caja"); if (caja) caja.style.maxWidth = "";
  modalDiaAbierto = null;
}
function cerrarModalSiFondo(ev) { if (ev.target && ev.target.id === "modal") cerrarModal(); }

// ---------- Sesiones: acciones ----------
function refSesion(id) {
  if (!plan) return null;
  return buscarSesionEnPlan(plan, id);
}
function marcarEstudio(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return;
  const u = Object.assign({}, estado.unidades[sesionId] || {});
  u.estudio = true; u.fecha = hoyISO();
  estado.unidades[sesionId] = u;
  guardarEstado(); cerrarModal(); renderTodo();
  toast("📖 Estudio marcado. Ahora haz el mini test para completar la sesión.");
}
function completarSesion(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return false;
  const s = ref.sesion;
  const u = Object.assign({}, estado.unidades[sesionId] || {});
  u.hecha = true; u.fecha = hoyISO(); u.fechaHecha = new Date().toISOString();
  if (s.check === "estudio") { u.estudio = true; estado.dosis[s.tema + ":" + s.parte] = true; }
  estado.unidades[sesionId] = u;
  guardarEstado();
  const e = estadoDia(ref.dia, estado);
  if (e === "hecho") toast("🎉 ¡Día completado! " + fechaCorta(ref.dia.fecha));
  else toast("✅ Sesión completada");
  return true;
}
function desmarcarSesion(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return;
  const s = ref.sesion;
  const u = Object.assign({}, estado.unidades[sesionId] || {});
  u.hecha = false; u.estudio = false; u.fecha = hoyISO();
  estado.unidades[sesionId] = u;
  if (s.check === "estudio") estado.dosis[s.tema + ":" + s.parte] = false;
  guardarEstado(); cerrarModal(); renderTodo();
  toast("Sesión marcada como pendiente");
}
function desmarcarSesionDeHoy(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return;
  const s = ref.sesion;
  const u = Object.assign({}, estado.unidades[sesionId] || {});
  u.hecha = false; u.estudio = false; u.fecha = hoyISO();
  estado.unidades[sesionId] = u;
  if (s.check === "estudio") estado.dosis[s.tema + ":" + s.parte] = false;
  guardarEstado(); renderTodo();
  toast("Sesión marcada como pendiente");
}
function clickCheckSesion(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return;
  const s = ref.sesion, e = estadoSesion(s, estado);
  if (e === "hecha") {
    abrirModal("¿Desmarcar la sesión?", "<p>La sesión <strong>" + esc(s.titulo) + "</strong> está completada. Si la desmarcas volverá a quedar pendiente.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn btn-peligro' onclick=\"desmarcarSesion('" + s.id + "')\">Sí, desmarcar</button><button class='btn btn-sec' onclick=\"cerrarModal()\">Cancelar</button></div>");
    return;
  }
  if (s.check === "estudio") abrirModalEstudio(sesionId);
  else lanzarSesion(sesionId);
}
// Lanza la sesión: mini test si es de estudio, test si es de test/repaso/simulacro/práctica
function lanzarSesion(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return;
  const s = ref.sesion;
  cerrarModal();
  let config;
  if (s.check === "estudio") {
    config = { modo: "esenciales", tema: s.tema, sesionId: sesionId, titulo: "Mini test · Tema " + s.tema + " · " + buscarTema(s.tema).corto };
  } else {
    config = Object.assign({}, s.test, { sesionId: sesionId });
  }
  iniciarTest(config);
}
function abrirModalEstudio(sesionId) {
  const ref = refSesion(sesionId); if (!ref) return;
  const s = ref.sesion, t = buscarTema(s.tema);
  const u = estado.unidades[sesionId] || {};
  const enlace = (t && t.enlaceVence) ? t.enlaceVence : VENCE_BASE + s.tema;
  const estudiar = textoEstudiarSesion(s);
  const html =
    "<div class='fila envuelve' style='margin-bottom:10px'><span class='badge badge-verde'>Tema " + s.tema + "</span><span class='badge badge-azul'>" + esc(t.leyes || "") + "</span></div>" +
    "<p style='font-size:15px'><strong>" + esc(s.titulo) + "</strong></p>" +
    (estudiar ? "<div class='estudiar-caja'><span class='estudiar-caja-ico'>📖</span><div><span class='estudiar-caja-etq'>Lo que debes estudiar en esta sesión</span><strong>" + esc(estudiar.charAt(0).toUpperCase() + estudiar.slice(1)) + "</strong></div></div>" : "") +
    "<p class='muted pequena' style='margin-top:4px'>" + esc(s.detalle || "") + "</p>" +
    "<div class='aviso aviso-azul' style='margin-top:14px'><span class='aviso-ico'>📚</span><div>Estudia esta parte en tu temario o en <a href='" + esc(enlace) + "' target='_blank' rel='noopener'>vence.es (Tema " + s.tema + ")</a>. Cuando termines, márcalo y haz el mini test.</div></div>" +
    "<h4 style='margin:16px 0 8px;font-size:14px'>🔑 Claves que debes recordar</h4>" +
    "<ul class='claves'>" + (t.claves || []).map(c => "<li>" + esc(c) + "</li>").join("") + "</ul>" +
    "<div style='background:var(--ambar-suave);border-radius:12px;padding:11px 13px;margin-top:14px;font-size:13.5px'>⚡ <strong>Modo exprés (poco tiempo):</strong> si hoy no tienes 70 minutos, memoriza solo estas claves y haz el mini test. Al terminar el mini test la sesión quedará en verde ✓.</div>" +
    "<div class='fila envuelve' style='margin-top:16px'>" +
      (u.estudio ? "" : "<button class='btn btn-sec' onclick=\"marcarEstudio('" + s.id + "')\">✅ He estudiado el temario</button>") +
      "<button class='btn' onclick=\"lanzarSesion('" + s.id + "')\">📝 " + (u.estudio ? "Hacer mini test y completar" : "Hacer mini test") + "</button>" +
      "<a class='btn btn-sec' href='" + esc(enlace) + "' target='_blank' rel='noopener'>Abrir en vence.es ↗</a>" +
    "</div>";
  abrirModal("Estudiar · " + s.titulo, html, "660px");
}

// ---------- Fecha de examen ----------
function abrirModalFechaExamen() {
  const a = estado.ajustes;
  const av = a.fechaExamen ? analizarViabilidad(a, estado) : null;
  const html =
    "<p class='muted' style='font-size:14px'>Cuando el Ayuntamiento publique la fecha del examen, introdúcela aquí. El plan se recalculará solo: redistribuirá lo que te queda desde hoy y te avisará si necesitas estudiar más horas al día.</p>" +
    "<div class='campo' style='margin-top:14px'><label for='input-fecha-examen'>Fecha del examen</label><input type='date' id='input-fecha-examen' value='" + (a.fechaExamen || "") + "'></div>" +
    (av ? "<div class='aviso " + (av.factible ? "aviso-verde" : "aviso-ambar") + "'><span class='aviso-ico'>" + (av.factible ? "✅" : "⚠️") + "</span><div>" + textoViabilidadBreve(av) + "</div></div>" : "") +
    "<div class='fila envuelve' style='margin-top:16px'>" +
      "<button class='btn' onclick='guardarFechaExamen()'>Guardar y recalcular</button>" +
      (a.fechaExamen ? "<button class='btn btn-sec' onclick='quitarFechaExamen()'>Quitar fecha</button>" : "") +
      "<button class='btn btn-sec' onclick='cerrarModal()'>Cerrar</button>" +
    "</div>";
  abrirModal("📅 Fecha del examen", html, "560px");
}
function guardarFechaExamen() {
  const v = $("input-fecha-examen").value;
  if (!v) { toast("Elige una fecha"); return; }
  estado.ajustes.fechaExamen = v;
  regenerarPlan("hoy");
  const av = analizarViabilidad(estado.ajustes, estado);
  renderTodo();
  mostrarResultadoFecha(av);
}
function quitarFechaExamen() {
  estado.ajustes.fechaExamen = null;
  // fechaExamenOficial se conserva: si el Ayuntamiento ya publicó la fecha, no se vuelve a imponer
  // en cada carga. Si se publica una fecha nueva (rectificación), sí se aplicará.
  regenerarPlan("hoy");
  cerrarModal(); renderTodo();
  toast("Fecha de examen eliminada. Plan base restaurado.");
}
// Aplica la fecha oficial publicada en js/convocatoria.js (la escribe la vigilancia automática).
// Devuelve { fecha, cambiada } si la ha aplicado en esta carga, o null si no hay nada que hacer.
function aplicarFechaExamenOficial() {
  const f = CONVOCATORIA && CONVOCATORIA.fechaExamen;
  if (!f || !/^\d{4}-\d{2}-\d{2}$/.test(f)) return null;
  if (estado.ajustes.fechaExamenOficial === f) return null;
  if (f <= estado.ajustes.fechaInicio || f <= hoyISO()) return null;
  const yaEra = estado.ajustes.fechaExamen === f;
  const antes = estado.ajustes.fechaExamen;
  estado.ajustes.fechaExamenOficial = f;
  estado.ajustes.fechaExamen = f;
  if (yaEra) { guardarEstado(); return { fecha: f, cambiada: false, antes: antes }; }
  regenerarPlan("hoy");
  return { fecha: f, cambiada: true, antes: antes };
}
function textoViabilidadBreve(av) {
  if (!av) return "";
  if (av.antesDeInicio) return "La fecha del examen es anterior o igual a la fecha de inicio. Revisa las fechas en <strong>Ajustes</strong>.";
  if (av.factible) {
    return "Con <strong>" + formatoNota(av.unidadesDia === 1 ? estado.ajustes.horasDia : estado.ajustes.horasDia) + " h/día</strong> te da tiempo: terminarías el contenido el <strong>" + (av.finContenido ? fechaMedia(av.finContenido) : "—") + "</strong>, con <strong>" + av.margen + " días</strong> de margen antes del examen.";
  }
  if (av.horasRecomendadas) return "Con las horas actuales <strong>no cabe todo</strong> (quedarían " + (av.colaRestante + av.ofRestante) + " unidades). Necesitarías al menos <strong>" + formatoNota(av.horasRecomendadas) + " h/día</strong>.";
  return "Con la fecha actual, <strong>ni con 12 h/día cabe todo el temario</strong>. Prioriza el temario jurídico y los simulacros, y usa el modo exprés de cada día.";
}
function mostrarResultadoFecha(av) {
  if (!av) return;
  let html = "<div class='aviso " + (av.factible ? "aviso-verde" : "aviso-ambar") + "' style='margin-top:0'><span class='aviso-ico'>" + (av.factible ? "✅" : "⚠️") + "</span><div>" + textoViabilidadBreve(av) + "</div></div>";
  html += "<div class='dato-grid' style='margin-top:14px'>" +
    "<div class='dato'><strong>" + av.diasHastaExamen + "</strong><span>días hasta el examen</span></div>" +
    "<div class='dato'><strong>" + av.activos + "</strong><span>días de estudio disponibles</span></div>" +
    "<div class='dato'><strong>" + av.unidadesDia + "</strong><span>" + (av.unidadesDia === 1 ? "unidad principal al día" : "unidades principales al día") + "</span></div>" +
    "<div class='dato'><strong>" + (av.factible && av.finContenido ? fechaMedia(av.finContenido) : "—") + "</strong><span>fin del temario y simulacros</span></div>" +
    "</div>";
  html += "<p class='muted pequena' style='margin-top:12px'>El calendario ya está actualizado. Lo que ya habías hecho se conserva; lo pendiente se ha repartido desde hoy. Después del temario, el ciclo final repite simulacros y repasos hasta el examen.</p>";
  html += "<div class='fila envuelve' style='margin-top:16px'>";
  if (!av.factible && av.horasRecomendadas) html += "<button class='btn' onclick='aplicarHorasRecomendadas(" + av.horasRecomendadas + ")'>Aplicar " + formatoNota(av.horasRecomendadas) + " h/día y recalcular</button>";
  html += "<button class='btn btn-sec' onclick='cerrarModal();irA(\"calendario\")'>Ver calendario</button><button class='btn btn-sec' onclick='cerrarModal()'>Cerrar</button></div>";
  abrirModal("📅 Plan recalculado", html, "600px");
}
function aplicarHorasRecomendadas(h) {
  estado.ajustes.horasDia = h;
  regenerarPlan("hoy");
  cerrarModal();
  renderTodo();
  toast("Horas actualizadas a " + formatoNota(h) + " h/día. Plan recalculado.");
}
function regenerarPlan(motivo) {
  const p = asegurarPlan(motivo === "inicio" ? "inicio" : "hoy");
  return p;
}

// ---------- Exportar / importar ----------
function exportarDatos() {
  const datos = { app: "guadarrama-estudio", version: 1, exportado: new Date().toISOString(), estado: estado };
  const blob = new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "plan-estudio-guadarrama-" + hoyISO() + ".json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  toast("Progreso exportado");
}
function importarDatos(ev) {
  const file = ev.target.files && ev.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = function () {
    try {
      const obj = JSON.parse(reader.result);
      const e = obj && obj.estado ? obj.estado : obj;
      if (!e || typeof e !== "object" || !e.ajustes) throw new Error("formato no reconocido");
      if (!confirm("Se sustituirá tu progreso actual por el contenido del archivo. ¿Quieres continuar?")) return;
      estado = normalizarEstado(e);
      if (estadoTest) cancelarTest();
      plan = null; modalDiaAbierto = null;
      guardarEstado();
      asegurarPlan("auto");
      renderTodo();
      toast("Datos importados correctamente");
    } catch (err) { alert("No se pudo importar el archivo: " + err.message); }
    finally { ev.target.value = ""; }
  };
  reader.readAsText(file);
}
function pedirImportar() {
  let inp = $("input-importar");
  if (!inp) { inp = document.createElement("input"); inp.type = "file"; inp.accept = "application/json,.json"; inp.id = "input-importar"; inp.style.display = "none"; inp.addEventListener("change", importarDatos); document.body.appendChild(inp); }
  inp.click();
}
function borrarProgreso() {
  abrirModal("Borrar todo el progreso", "<p>Se borrarán las sesiones completadas, los tests, los simulacros y el calendario generado. <strong>No se puede deshacer.</strong></p><p class='muted pequena' style='margin-top:6px'>Te recomendamos exportar antes una copia de seguridad.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn btn-peligro' onclick='confirmarBorrarProgreso()'>Sí, borrar todo</button><button class='btn btn-sec' onclick='cerrarModal()'>Cancelar</button></div>");
}
function confirmarBorrarProgreso() {
  const ajustes = Object.assign({}, estado.ajustes);
  estado = estadoInicial();
  estado.ajustes = ajustes;
  if (estadoTest) cancelarTest();
  plan = null; modalDiaAbierto = null;
  guardarEstado();
  asegurarPlan("auto");
  cerrarModal(); renderTodo();
  toast("Progreso borrado. Plan reiniciado.");
}

// ---------- Tema claro / oscuro ----------
function aplicarTemaGuardado() {
  try { if (localStorage.getItem(CLAVE_TEMA) === "oscuro") document.documentElement.classList.add("dark"); } catch (err) { /* sin acceso */ }
}
function cambiarTema() {
  const oscuro = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem(CLAVE_TEMA, oscuro ? "oscuro" : "claro"); } catch (err) { /* sin acceso */ }
  if (estadoTest) { /* el test se repinta solo */ }
}
