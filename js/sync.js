// ============================================================
// Sincronización entre dispositivos · GitHub (repositorio privado)
// Guarda el progreso en un archivo del repositorio usando la API de contenidos de GitHub.
// El repositorio, la rama, la ruta y el token se guardan SOLO en el localStorage de este
// navegador: no se incluyen en el progreso ni en las copias de seguridad exportadas.
// ============================================================

const CLAVE_SYNC = "guadarrama_sync_v1";
const SYNC_RUTA_DEFECTO = "estado-guadarrama.json";
const SYNC_RAMA_DEFECTO = "main";

let syncListo = false;        // no se sube automáticamente hasta terminar la comprobación inicial
let syncOcupado = false;
let syncSuprimir = 0;         // > 0 mientras se aplica un estado remoto (no programar subida)
let syncTemporizador = null;
let syncMensaje = "";
let syncConflicto = null;     // { remoto, evaluacion } cuando ambos dispositivos tienen cambios
let syncUltimoError = "";
let syncEscuchas = false;
let syncUltimoFoco = 0;

function syncConfigDefecto() {
  return { repo: "", rama: SYNC_RAMA_DEFECTO, ruta: SYNC_RUTA_DEFECTO, token: "", auto: true, ultimaSync: null, huellaLocal: null, huellaRemota: null, sha: null };
}
function leerConfigSync() {
  try {
    const raw = localStorage.getItem(CLAVE_SYNC);
    if (raw) return Object.assign(syncConfigDefecto(), JSON.parse(raw));
  } catch (err) { /* sin acceso o formato antiguo */ }
  return syncConfigDefecto();
}
function guardarConfigSync(cfg) {
  try { localStorage.setItem(CLAVE_SYNC, JSON.stringify(cfg)); } catch (err) { /* sin acceso */ }
}
function syncConfigurada(cfg) {
  cfg = cfg || leerConfigSync();
  return !!(cfg.repo && cfg.token);
}
function normalizarRepo(repo) {
  const r = String(repo || "").trim().replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$/i, "").replace(/\/+$/, "");
  const m = r.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  return m ? m[1] + "/" + m[2] : "";
}
function normalizarRutaSync(ruta) {
  const r = String(ruta || "").trim().replace(/^\/+/, "").replace(/\/+$/, "");
  if (!/^[A-Za-z0-9_.\-\/]+$/.test(r) || r.indexOf("..") >= 0) return "";
  return r;
}
function normalizarRamaSync(rama) {
  const r = String(rama || "").trim();
  return /^[A-Za-z0-9_.\-\/]+$/.test(r) && r.indexOf("..") < 0 ? r : "";
}

// ---------- Base64 y UTF-8 ----------
function textoAB64(txt) {
  const bytes = new TextEncoder().encode(txt);
  let bin = "";
  const trozo = 0x8000;
  for (let i = 0; i < bytes.length; i += trozo) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + trozo));
  return btoa(bin);
}
function b64ATexto(b64) {
  const bin = atob(String(b64 || "").replace(/\s/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder("utf-8").decode(bytes);
}
function rutaApi(ruta) {
  return String(ruta).split("/").map(encodeURIComponent).join("/");
}

// ---------- Huella del estado (para detectar cambios y conflictos) ----------
function huellaTexto(str) {
  let h1 = 0x811c9dc5, h2 = 0x9747b28c;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 ^= c; h1 = Math.imul(h1, 0x01000193);
    h2 ^= c; h2 = Math.imul(h2, 0x5bd1e995); h2 ^= h2 >>> 15;
  }
  return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
}
function huellaEstado(e) {
  if (!e) return null;
  const a = normalizarEstado(e).ajustes;
  const ajustes = {
    fechaInicio: a.fechaInicio || null, fechaExamen: a.fechaExamen || null, fechaExamenOficial: a.fechaExamenOficial || null,
    horasDia: Number(a.horasDia) || 2, saltarFestivos: a.saltarFestivos !== false, domingoDescanso: a.domingoDescanso !== false
  };
  const dosis = {};
  Object.keys(e.dosis || {}).sort().forEach(k => { if (e.dosis[k]) dosis[k] = true; });
  const unidades = {};
  Object.keys(e.unidades || {}).sort().forEach(k => { unidades[k] = e.unidades[k]; });
  return huellaTexto(JSON.stringify({ ajustes: ajustes, dosis: dosis, unidades: unidades, tests: e.tests || [] }));
}
function esEstadoVacio(e) {
  e = e || estado;
  if ((e.tests || []).length) return false;
  if (Object.keys(e.dosis || {}).some(k => e.dosis[k])) return false;
  if (Object.keys(e.unidades || {}).some(k => { const u = e.unidades[k]; return u && (u.hecha || u.estudio); })) return false;
  return true;
}
// Copia que se sube a la nube: como máximo los 60 tests más recientes y 10 fallos por test
// (los tests con sus notas y el dominio por tema se conservan íntegros). Así siempre cabe
// en el límite de 1 MB de la API de contenidos de GitHub.
function estadoParaNube() {
  const e = normalizarEstado(JSON.parse(JSON.stringify(estado)));
  e.tests = (e.tests || []).slice(0, 60).map(t => Object.assign({}, t, { fallos: (t.fallos || []).slice(0, 10) }));
  const bytes = x => new TextEncoder().encode(JSON.stringify(x)).length;
  if (bytes(e) > 850000) e.tests = e.tests.map(t => Object.assign({}, t, { fallos: [] }));
  if (bytes(e) > 850000) e.plan = null;
  return e;
}

// ---------- API de GitHub ----------
async function ghFetch(cfg, url, opts) {
  opts = opts || {};
  const headers = {
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Authorization": "Bearer " + cfg.token
  };
  let resp;
  try {
    resp = await fetch(url, { method: opts.method || "GET", headers: headers, body: opts.body ? JSON.stringify(opts.body) : undefined, cache: "no-store" });
  } catch (err) {
    throw new Error("No se pudo conectar con GitHub. Comprueba la conexión a internet.");
  }
  return resp;
}
function errorGithub(resp, datos) {
  const msg = datos && datos.message ? String(datos.message) : "";
  if (resp.status === 401) return "El token de GitHub no es válido o ha caducado.";
  if (resp.status === 403) return "GitHub no permite la operación. Revisa que el token tenga permiso de Contents (lectura y escritura) sobre este repositorio." + (msg ? " (" + msg + ")" : "");
  if (resp.status === 404) return "No se encuentra el repositorio o la rama. Revisa «usuario/repositorio» y que el repositorio no esté vacío (debe tener al menos un archivo, por ejemplo un README).";
  if (resp.status === 409 || resp.status === 422) return "El archivo ha cambiado en GitHub mientras se guardaba. Vuelve a intentarlo.";
  return "Error de GitHub (" + resp.status + ")" + (msg ? ": " + msg : "");
}
async function ghInfoRepo(cfg) {
  const resp = await ghFetch(cfg, "https://api.github.com/repos/" + cfg.repo);
  const datos = await resp.json().catch(() => null);
  if (!resp.ok) throw new Error(errorGithub(resp, datos));
  return datos || {};
}
async function ghLeerArchivo(cfg) {
  const url = "https://api.github.com/repos/" + cfg.repo + "/contents/" + rutaApi(cfg.ruta) + "?ref=" + encodeURIComponent(cfg.rama) + "&t=" + Date.now();
  const resp = await ghFetch(cfg, url);
  const datos = await resp.json().catch(() => null);
  if (resp.status === 404) return { existe: false, sha: null, datos: null };
  if (!resp.ok) throw new Error(errorGithub(resp, datos));
  if (!datos || !datos.content) throw new Error("GitHub no ha devuelto el contenido del archivo de sincronización.");
  let paquete;
  try { paquete = JSON.parse(b64ATexto(datos.content)); }
  catch (err) { throw new Error("El archivo de sincronización de GitHub no tiene un formato válido."); }
  if (!paquete || !paquete.estado || !paquete.estado.ajustes) throw new Error("El archivo de sincronización de GitHub no contiene un progreso válido.");
  return { existe: true, sha: datos.sha, datos: paquete };
}
async function ghEscribirArchivo(cfg, paquete, sha) {
  const url = "https://api.github.com/repos/" + cfg.repo + "/contents/" + rutaApi(cfg.ruta);
  const body = {
    message: "Progreso de estudio · " + new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
    content: textoAB64(JSON.stringify(paquete)),
    branch: cfg.rama
  };
  if (sha) body.sha = sha;
  const resp = await ghFetch(cfg, url, { method: "PUT", body: body });
  const datos = await resp.json().catch(() => null);
  if (!resp.ok) { const err = new Error(errorGithub(resp, datos)); err.status = resp.status; throw err; }
  return { sha: datos && datos.content ? datos.content.sha : null };
}

// ---------- Evaluación y acciones ----------
function syncEvaluar(cfg, remoto) {
  const local = estadoParaNube();
  const huellaLocal = huellaEstado(local);
  const hayRemoto = !!(remoto && remoto.existe);
  const huellaRemota = hayRemoto ? huellaEstado(remoto.datos.estado) : null;
  if (!hayRemoto) return { accion: esEstadoVacio(local) ? "igual" : "subir", huellaLocal: huellaLocal, huellaRemota: null, localVacio: esEstadoVacio(local) };
  if (huellaLocal === huellaRemota) return { accion: "igual", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  const localVacio = esEstadoVacio(local), remotoVacio = esEstadoVacio(remoto.datos.estado);
  if (localVacio && remotoVacio) return { accion: "igual", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  if (localVacio) return { accion: "bajar", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  if (remotoVacio) return { accion: "subir", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  const nuncaSincronizado = cfg.huellaLocal == null || cfg.huellaRemota == null;
  if (nuncaSincronizado) return { accion: "conflicto", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  const localCambio = cfg.huellaLocal !== huellaLocal;
  const remotoCambio = cfg.huellaRemota !== huellaRemota;
  if (localCambio && remotoCambio) return { accion: "conflicto", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  if (remotoCambio) return { accion: "bajar", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  if (localCambio) return { accion: "subir", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
  return { accion: "conflicto", huellaLocal: huellaLocal, huellaRemota: huellaRemota };
}

function syncMarcarSubido(cfg, ev) {
  cfg.huellaLocal = ev.huellaLocal;
  cfg.huellaRemota = ev.huellaLocal;
  cfg.ultimaSync = new Date().toISOString();
  guardarConfigSync(cfg);
}
async function syncSubir(cfg, remoto, ev, forzar) {
  const paquete = { app: "guadarrama-estudio", version: 1, guardado: new Date().toISOString(), estado: estadoParaNube() };
  if (!forzar && remoto && remoto.existe && ev && ev.accion === "conflicto") return { conflicto: true };
  if (!forzar && remoto && remoto.existe && cfg.huellaRemota && ev && ev.huellaRemota !== cfg.huellaRemota && cfg.huellaRemota !== cfg.huellaLocal) {
    return { conflicto: true };
  }
  let sha = remoto && remoto.existe ? remoto.sha : null;
  let res;
  try {
    res = await ghEscribirArchivo(cfg, paquete, sha);
  } catch (err) {
    if (err.status === 409 || err.status === 422) {
      // El archivo cambió justo antes de guardar: si no es forzado, pedimos decidir.
      if (!forzar) return { conflicto: true };
      const otra = await ghLeerArchivo(cfg);
      res = await ghEscribirArchivo(cfg, paquete, otra.existe ? otra.sha : null);
    } else throw err;
  }
  const huella = huellaEstado(paquete.estado);
  cfg.sha = res.sha;
  cfg.huellaLocal = huella;
  cfg.huellaRemota = huella;
  cfg.ultimaSync = new Date().toISOString();
  guardarConfigSync(cfg);
  return { ok: true };
}
async function aplicarEstadoRemoto(paquete) {
  syncSuprimir++;
  try {
    if (estadoTest) cancelarTest();
    estado = normalizarEstado(paquete.estado);
    plan = null; modalDiaAbierto = null;
    guardarEstado(); // no programa subida porque syncSuprimir > 0
    asegurarPlan("auto");
    if (typeof aplicarFechaExamenOficial === "function") aplicarFechaExamenOficial();
    renderTodo();
  } finally { syncSuprimir--; }
}
async function syncBajar(cfg, remoto, huellaRemota, forzar) {
  if (!remoto || !remoto.existe) throw new Error("Todavía no hay ningún progreso guardado en la nube.");
  if (!forzar && cfg.huellaLocal && cfg.huellaLocal !== huellaEstado(estadoParaNube())) {
    // El local tiene cambios sin subir: no pisar sin preguntar
    return { conflicto: true };
  }
  await aplicarEstadoRemoto(remoto.datos);
  cfg.sha = remoto.sha;
  // La huella local queda como la del remoto recibido. Si al aplicar la fecha oficial o
  // regenerar el plan el estado local cambia, la próxima sincronización lo subirá.
  cfg.huellaLocal = huellaRemota;
  cfg.huellaRemota = huellaRemota;
  cfg.ultimaSync = new Date().toISOString();
  guardarConfigSync(cfg);
  return { ok: true };
}

function refrescarVistaSync() {
  if (estadoTest) return;
  const v = vistaActual();
  if (v === "ajustes" || v === "progreso") renderVista();
}
function syncPonerMensaje(msg) { syncMensaje = msg || ""; }

// Sincronización automática (al iniciar, tras guardar cambios o con el botón «Sincronizar ahora»).
// opciones.silencioso: no muestra toasts de subida ni de "igual" (para el arranque y el autoguardado).
async function syncAuto(opciones) {
  opciones = opciones || {};
  if (syncOcupado) return;
  const cfg = leerConfigSync();
  if (!syncConfigurada(cfg)) return;
  syncOcupado = true; syncUltimoError = "";
  let bajado = false;
  try {
    const remoto = await ghLeerArchivo(cfg);
    const ev = syncEvaluar(cfg, remoto);
    if (ev.accion === "igual") {
      if (remoto.existe) { cfg.sha = remoto.sha; cfg.huellaLocal = ev.huellaLocal; cfg.huellaRemota = ev.huellaLocal; cfg.ultimaSync = new Date().toISOString(); guardarConfigSync(cfg); }
      syncConflicto = null;
    } else if (ev.accion === "subir") {
      syncConflicto = null;
      const rSub = await syncSubir(cfg, remoto, ev, false);
      if (rSub && rSub.conflicto) {
        let remoto2 = remoto;
        try { remoto2 = await ghLeerArchivo(cfg); } catch (err) { /* se usa el anterior */ }
        const ev2 = syncEvaluar(cfg, remoto2);
        syncConflicto = { remoto: remoto2, evaluacion: ev2 };
        toast("⚠️ El archivo de la nube ha cambiado mientras se subía. Entra en Ajustes → Sincronización para elegir.");
      } else if (!opciones.silencioso) toast("☁️ Progreso subido a la nube");
    } else if (ev.accion === "bajar") {
      syncConflicto = null;
      await syncBajar(cfg, remoto, ev.huellaRemota, false);
      bajado = true;
      toast("⬇️ Progreso actualizado desde tu otro dispositivo");
    } else if (ev.accion === "conflicto") {
      syncConflicto = { remoto: remoto, evaluacion: ev };
      if (!opciones.silencioso) toast("⚠️ Hay cambios en la nube y en este dispositivo. Entra en Ajustes para elegirlos.");
      else toast("⚠️ Sincronización: hay cambios distintos en la nube y en este dispositivo. Entra en Ajustes → Sincronización.");
    }
  } catch (err) {
    syncUltimoError = err.message || "No se pudo sincronizar.";
    syncPonerMensaje(syncUltimoError);
    if (!opciones.silencioso) toast("⚠️ " + syncUltimoError);
  } finally {
    syncOcupado = false;
    refrescarVistaSync();
  }
}

function programarSubidaSync() {
  if (!syncListo || syncSuprimir > 0) return;
  const cfg = leerConfigSync();
  if (!cfg.auto || !syncConfigurada(cfg)) return;
  if (syncTemporizador) clearTimeout(syncTemporizador);
  syncTemporizador = setTimeout(function () { syncTemporizador = null; syncAuto({ silencioso: true }); }, 1500);
}

// Al volver a la pestaña (cambiar del PC al móvil, desbloquear el móvil, recuperar conexión)
// se comprueba la nube: si el otro dispositivo ha avanzado, se descarga solo.
function syncComprobarAlVolver() {
  if (document.visibilityState !== "visible" || estadoTest) return;
  const ahora = Date.now();
  if (ahora - syncUltimoFoco < 8000) return;
  syncUltimoFoco = ahora;
  const cfg = leerConfigSync();
  if (!syncListo || !cfg.auto || !syncConfigurada(cfg) || syncOcupado) return;
  syncAuto({ silencioso: true });
}
function syncInstalarEscuchas() {
  if (syncEscuchas) return;
  syncEscuchas = true;
  document.addEventListener("visibilitychange", syncComprobarAlVolver);
  window.addEventListener("focus", syncComprobarAlVolver);
  window.addEventListener("online", function () { syncUltimoFoco = 0; syncComprobarAlVolver(); });
}

// Comprobación al abrir la web. Si la nube tiene un progreso más reciente (o este dispositivo
// aún no tiene progreso), se aplica automáticamente. Nunca pisa cambios locales sin avisar.
async function syncIniciar() {
  syncInstalarEscuchas();
  const cfg = leerConfigSync();
  if (!syncConfigurada(cfg) || !cfg.auto) { syncListo = true; return; }
  try { await syncAuto({ silencioso: true }); }
  catch (err) { syncUltimoError = err.message || ""; console.warn("Sincronización inicial:", err); }
  syncListo = true;
  const cfg2 = leerConfigSync();
  if (cfg2.auto && !syncConflicto && syncConfigurada(cfg2)) programarSubidaSync();
}

// ---------- Acciones manuales (botones de Ajustes) ----------
async function syncSincronizarAhora() {
  if (syncOcupado) return;
  syncPonerMensaje("Sincronizando…");
  refrescarVistaSync();
  await syncAuto({ silencioso: false });
  syncPonerMensaje("");
  if (syncConflicto) syncPreguntarConflicto(); else refrescarVistaSync();
}
function syncForzarSubida() {
  if (syncOcupado) return;
  abrirModal("Subir este dispositivo", "<p>Se guardará el progreso de <strong>este dispositivo</strong> en la nube. Si el otro dispositivo tiene cambios que aún no se han descargado aquí, se sustituirán.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn' onclick='syncConfirmarSubida()'>Sí, subir este dispositivo</button><button class='btn btn-sec' onclick='cerrarModal()'>Cancelar</button></div>", "520px");
}
async function syncConfirmarSubida() {
  cerrarModal();
  if (syncOcupado) return;
  syncOcupado = true; syncUltimoError = "";
  const cfg = leerConfigSync();
  try {
    const remoto = await ghLeerArchivo(cfg);
    const paquete = { app: "guadarrama-estudio", version: 1, guardado: new Date().toISOString(), estado: estadoParaNube() };
    let sha = remoto.existe ? remoto.sha : null;
    let res;
    try { res = await ghEscribirArchivo(cfg, paquete, sha); }
    catch (err) {
      if (err.status === 409 || err.status === 422) { const otra = await ghLeerArchivo(cfg); res = await ghEscribirArchivo(cfg, paquete, otra.existe ? otra.sha : null); }
      else throw err;
    }
    const huella = huellaEstado(paquete.estado);
    cfg.sha = res.sha; cfg.huellaLocal = huella; cfg.huellaRemota = huella; cfg.ultimaSync = new Date().toISOString();
    guardarConfigSync(cfg);
    syncConflicto = null; syncMensaje = "";
    toast("☁️ Progreso subido a la nube");
  } catch (err) { syncMensaje = err.message || "No se pudo subir"; toast("⚠️ " + syncMensaje); }
  finally { syncOcupado = false; refrescarVistaSync(); }
}
function syncForzarBajada() {
  if (syncOcupado) return;
  abrirModal("Descargar de la nube", "<p>Se sustituirá el progreso de <strong>este dispositivo</strong> por el que está guardado en la nube. Lo que hayas hecho aquí y aún no se haya subido se perderá.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn' onclick='syncConfirmarBajada()'>Sí, descargar de la nube</button><button class='btn btn-sec' onclick='cerrarModal()'>Cancelar</button></div>", "520px");
}
async function syncConfirmarBajada() {
  cerrarModal();
  if (syncOcupado) return;
  syncOcupado = true; syncUltimoError = "";
  const cfg = leerConfigSync();
  try {
    const remoto = await ghLeerArchivo(cfg);
    if (!remoto.existe) throw new Error("Todavía no hay ningún progreso guardado en la nube. Sube primero desde el otro dispositivo.");
    await aplicarEstadoRemoto(remoto.datos);
    const huella = huellaEstado(remoto.datos.estado);
    cfg.sha = remoto.sha; cfg.huellaLocal = huella; cfg.huellaRemota = huella; cfg.ultimaSync = new Date().toISOString();
    guardarConfigSync(cfg);
    syncConflicto = null; syncMensaje = "";
    toast("⬇️ Progreso descargado de la nube");
  } catch (err) { syncMensaje = err.message || "No se pudo descargar"; toast("⚠️ " + syncMensaje); }
  finally { syncOcupado = false; refrescarVistaSync(); }
}
function syncPreguntarConflicto() {
  const c = syncConflicto; if (!c) return;
  abrirModal("⚠️ Sincronización: hay dos versiones distintas",
    "<p>El progreso ha cambiado <strong>en este dispositivo</strong> y <strong>en la nube</strong> desde la última sincronización. Elige cuál quieres conservar; el otro se sustituirá.</p>" +
    "<p class='muted pequena' style='margin-top:8px'>Nube: guardada el " + esc(formatoFechaHora(c.remoto && c.remoto.datos ? c.remoto.datos.guardado : "")) + " · Este dispositivo: " + esc(formatoFechaHora(new Date().toISOString())) + "</p>" +
    "<div class='fila envuelve' style='margin-top:16px'>" +
      "<button class='btn' onclick=\"syncResolverConflicto('nube')\">Usar el de la nube</button>" +
      "<button class='btn btn-sec' onclick=\"syncResolverConflicto('local')\">Conservar este dispositivo</button>" +
      "<button class='btn btn-sec' onclick='cerrarModal()'>Cancelar</button>" +
    "</div>", "580px");
}
async function syncResolverConflicto(lado) {
  const c = syncConflicto;
  cerrarModal();
  if (!c || syncOcupado) return;
  if (lado === "nube") {
    const cfg = leerConfigSync();
    syncOcupado = true;
    try {
      await syncBajar(cfg, c.remoto, c.evaluacion.huellaRemota, true);
      syncConflicto = null;
      toast("⬇️ Se ha aplicado el progreso de la nube");
    } catch (err) { toast("⚠️ " + (err.message || "No se pudo aplicar")); }
    finally { syncOcupado = false; refrescarVistaSync(); }
  } else {
    await syncConfirmarSubida();
  }
}
function syncDesconectar() {
  abrirModal("Desconectar la sincronización", "<p>Se dejará de sincronizar este dispositivo con GitHub. <strong>Tu progreso local no se borra</strong> y el archivo de la nube tampoco.</p><div class='fila envuelve' style='margin-top:16px'><button class='btn btn-peligro' onclick='syncConfirmarDesconectar()'>Sí, desconectar</button><button class='btn btn-sec' onclick='cerrarModal()'>Cancelar</button></div>", "500px");
}
function syncConfirmarDesconectar() {
  try { localStorage.removeItem(CLAVE_SYNC); } catch (err) { /* sin acceso */ }
  syncConflicto = null; syncMensaje = ""; syncUltimoError = ""; syncListo = false;
  if (estadoTest) cancelarTest();
  cerrarModal(); renderTodo();
  toast("Sincronización desconectada. Tu progreso local se conserva.");
}
function syncCambiarAuto() {
  const chk = $("sync-auto"); if (!chk) return;
  const cfg = leerConfigSync();
  cfg.auto = !!chk.checked;
  guardarConfigSync(cfg);
  if (cfg.auto) { syncListo = true; programarSubidaSync(); }
  toast(cfg.auto ? "Sincronización automática activada" : "Sincronización automática desactivada");
}
function syncMostrarFormulario() {
  const caja = $("sync-form"); if (!caja) return;
  caja.classList.remove("oculto");
  const btn = $("sync-btn-cambiar"); if (btn) btn.classList.add("oculto");
}
async function syncProbarYConectar() {
  if (syncOcupado) return;
  const cfgPrevia = leerConfigSync();
  const repo = normalizarRepo($("sync-repo") ? $("sync-repo").value : "");
  const rama = normalizarRamaSync($("sync-rama") ? $("sync-rama").value : SYNC_RAMA_DEFECTO);
  const ruta = normalizarRutaSync($("sync-ruta") ? $("sync-ruta").value : SYNC_RUTA_DEFECTO);
  const token = ($("sync-token") ? $("sync-token").value.trim() : "") || cfgPrevia.token || "";
  const auto = $("sync-auto-check") ? !!$("sync-auto-check").checked : (cfgPrevia.auto !== false);
  if (!repo) { toast("Escribe el repositorio como «usuario/nombre»"); return; }
  if (!rama) { toast("La rama no es válida"); return; }
  if (!ruta) { toast("La ruta del archivo no es válida"); return; }
  if (!token) { toast("Falta el token de GitHub"); return; }
  const cfg = { repo: repo, rama: rama, ruta: ruta, token: token, auto: auto, ultimaSync: null, huellaLocal: null, huellaRemota: null, sha: null };
  syncOcupado = true; syncMensaje = "Comprobando el repositorio…"; syncUltimoError = ""; refrescarVistaSync();
  try {
    const info = await ghInfoRepo(cfg);
    if (!info.private) throw new Error("El repositorio " + repo + " es público: tu progreso sería visible para cualquiera. Créalo privado o usa otro.");
    const remoto = await ghLeerArchivo(cfg);
    if (remoto.existe) { cfg.sha = remoto.sha; cfg.huellaRemota = huellaEstado(remoto.datos.estado); }
    guardarConfigSync(cfg);
    syncListo = true;
    syncOcupado = false;
    await syncAuto({ silencioso: false });
    if (syncConflicto) syncPreguntarConflicto();
    else { toast("☁️ Sincronización conectada con " + repo); syncMensaje = ""; refrescarVistaSync(); }
  } catch (err) {
    syncOcupado = false;
    syncMensaje = ""; syncUltimoError = err.message || "No se pudo conectar";
    toast("⚠️ " + syncUltimoError);
    refrescarVistaSync();
  }
}

// ---------- HTML de la sección de Ajustes ----------
function htmlSync() {
  const cfg = leerConfigSync();
  const conectada = syncConfigurada(cfg);
  let html = "<div class='seccion-titulo'><h2>Sincronización entre dispositivos</h2><span class='sub'>El mismo progreso en el PC y en el móvil</span></div>";

  if (conectada) {
    html += "<div class='tarjeta tarjeta-pad' id='caja-sync'>" +
      "<div class='fila envuelve' style='justify-content:space-between;gap:10px'><div><strong>☁️ Conectada a " + esc(cfg.repo) + "</strong>" +
      "<div class='mini muted'>Rama " + esc(cfg.rama) + " · archivo " + esc(cfg.ruta) + " · última sincronización: " + (cfg.ultimaSync ? esc(formatoFechaHora(cfg.ultimaSync)) : "pendiente") + "</div></div>" +
      "<span class='badge " + (syncOcupado ? "badge-ambar" : "badge-verde") + "'>" + (syncOcupado ? "Sincronizando…" : "Conectada") + "</span></div>" +
      (syncUltimoError ? "<div class='aviso aviso-ambar' style='margin-top:10px'><span class='aviso-ico'>⚠️</span><div>" + esc(syncUltimoError) + "</div></div>" : "") +
      (syncConflicto ? "<div class='aviso aviso-ambar' style='margin-top:10px'><span class='aviso-ico'>⚖️</span><div><strong>Hay dos versiones distintas:</strong> este dispositivo y la nube han cambiado desde la última sincronización. <button class='btn btn-pequeno btn-ambar' onclick='syncPreguntarConflicto()'>Elegir cuál conservar</button></div></div>" : "") +
      "<div class='fila envuelve' style='margin-top:12px'>" +
        "<button class='btn' id='btn-sync-ahora' onclick='syncSincronizarAhora()'" + (syncOcupado ? " disabled" : "") + ">🔄 Sincronizar ahora</button>" +
        "<button class='btn btn-sec' onclick='syncForzarSubida()'" + (syncOcupado ? " disabled" : "") + ">⬆️ Subir este dispositivo</button>" +
        "<button class='btn btn-sec' onclick='syncForzarBajada()'" + (syncOcupado ? " disabled" : "") + ">⬇️ Descargar de la nube</button>" +
      "</div>" +
      "<div class='ajuste-fila' style='margin-top:6px'><div class='txt'><strong>Sincronizar automáticamente</strong><span>Cada vez que completes una sesión, un test o un simulacro se sube el progreso; al abrir la web en el otro dispositivo se descarga si es más reciente.</span></div><div class='ctl'><label class='fila' style='gap:6px'><input type='checkbox' id='sync-auto' onchange='syncCambiarAuto()' " + (cfg.auto ? "checked" : "") + "> Activo</label></div></div>" +
      "<div class='fila envuelve' style='margin-top:8px'><button class='btn btn-sec' id='sync-btn-cambiar' onclick='syncMostrarFormulario()'>✏️ Cambiar repositorio o token</button><button class='btn btn-peligro' onclick='syncDesconectar()'>Desconectar</button></div>" +
    "</div>";
  }

  const repoVal = cfg.repo || "";
  const ramaVal = cfg.rama || SYNC_RAMA_DEFECTO;
  const rutaVal = cfg.ruta || SYNC_RUTA_DEFECTO;
  html += "<div class='tarjeta tarjeta-pad" + (conectada ? " oculto" : "") + "' id='sync-form'>" +
    (conectada ? "" : "<p class='muted pequena' style='margin-bottom:12px'>Sincroniza tu progreso a través de un <strong>repositorio privado de GitHub</strong>. Así puedes estudiar en el PC y en el móvil y seguir donde lo dejaste. El token se guarda solo en este navegador y no se incluye en las copias de seguridad.</p>") +
    "<div class='campo'><label for='sync-repo'>Repositorio de GitHub (privado)</label><input type='text' id='sync-repo' value='" + esc(repoVal) + "' placeholder='tu-usuario/guadarrama-estudio' autocomplete='off' spellcheck='false'><span class='ayuda'>Formato «usuario/nombre». Debe ser un repositorio privado con al menos un archivo (por ejemplo, un README) en la rama indicada.</span></div>" +
    "<div class='fila envuelve' style='gap:12px'><div class='campo' style='flex:1;min-width:160px'><label for='sync-rama'>Rama</label><input type='text' id='sync-rama' value='" + esc(ramaVal) + "' placeholder='main' autocomplete='off' spellcheck='false'></div>" +
    "<div class='campo' style='flex:2;min-width:200px'><label for='sync-ruta'>Archivo dentro del repositorio</label><input type='text' id='sync-ruta' value='" + esc(rutaVal) + "' placeholder='estado-guadarrama.json' autocomplete='off' spellcheck='false'></div></div>" +
    "<div class='campo'><label for='sync-token'>Token de acceso de GitHub (fine-grained)</label><input type='password' id='sync-token' value='' placeholder='" + (cfg.token ? "•••••••• (guardado; déjalo vacío para conservarlo)" : "github_pat_…") + "' autocomplete='new-password' spellcheck='false'><span class='ayuda'>Crea un token <em>Fine-grained</em> limitado a ese repositorio con permiso <strong>Contents: Read and write</strong>. No uses un token con permisos de más.</span></div>" +
    "<label class='fila' style='gap:6px;margin-bottom:12px'><input type='checkbox' id='sync-auto-check' " + (cfg.auto ? "checked" : "") + "> Sincronizar automáticamente</label>" +
    "<div class='fila envuelve'><button class='btn' id='btn-sync-conectar' onclick='syncProbarYConectar()'" + (syncOcupado ? " disabled" : "") + ">🔌 Probar y conectar</button>" +
    (conectada ? "" : "") + "</div>" +
    "<details style='margin-top:12px'><summary class='pequena' style='cursor:pointer;font-weight:650'>¿Cómo creo el repositorio y el token? (3 pasos)</summary>" +
      "<ol class='claves' style='margin-top:8px;font-size:13.3px'>" +
        "<li>Crea un repositorio <strong>privado</strong> en GitHub (por ejemplo, <code>guadarrama-estudio</code>) marcando «Add a README file» para que la rama <code>main</code> exista.</li>" +
        "<li>Entra en <a href='https://github.com/settings/personal-access-tokens/new' target='_blank' rel='noopener'>github.com/settings/personal-access-tokens/new</a>, elige <em>Fine-grained token</em>, limita el acceso a ese repositorio y dale el permiso <strong>Contents → Read and write</strong>. Genera el token y cópialo aquí.</li>" +
        "<li>Pulsa «Probar y conectar». En el móvil, abre la web, entra en Ajustes → Sincronización y pega los mismos datos (mismo repositorio y token). El progreso se descargará solo.</li>" +
      "</ol>" +
      "<p class='mini muted' style='margin-top:6px'>Nota: el repositorio tiene que ser privado. La API de GitHub no permite leer ni escribir un repositorio privado sin el token, y el token nunca se envía a ningún sitio salvo a github.com.</p>" +
    "</details>" +
  "</div>";
  return html;
}
