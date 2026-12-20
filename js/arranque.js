// ============================================================
// Arranque · eventos globales, router, teclado y primer render
// ============================================================

function cerrarMenuMovil() {
  const sb = $("sidebar"), tel = $("telon");
  if (sb) sb.classList.remove("abierto");
  if (tel) tel.classList.remove("visible");
}
function abrirMenuMovil() {
  const sb = $("sidebar"), tel = $("telon");
  if (sb) sb.classList.add("abierto");
  if (tel) tel.classList.add("visible");
}

function alCambiarHash() {
  const nueva = vistaActual();
  if (estadoTest) {
    const enCurso = estadoTest.fase === "test" || estadoTest.fase === "texto" || estadoTest.fase === "autoeval";
    if (enCurso && nueva !== estadoTest.vistaFondo) {
      if (!confirm("Tienes un test en curso. Si cambias de página se perderá el test. ¿Quieres salir?")) {
        location.hash = "#/" + estadoTest.vistaFondo;
        return;
      }
      cancelarTest();
    } else if (!enCurso) {
      // Estaba viendo el resultado y ha navegado a otra página
      if (nueva !== estadoTest.vistaFondo) cancelarTest();
    }
  }
  cerrarModal();
  cerrarMenuMovil();
  renderTodo();
}

function iniciarApp() {
  aplicarTemaGuardado();
  estado = cargarEstado();
  asegurarPlan("auto");
  // Si el Ayuntamiento ya publicó la fecha (la escribe la vigilancia automática en convocatoria.js),
  // se aplica sola y se recalcula el plan antes de pintar.
  const fechaOficial = aplicarFechaExamenOficial();

  const btnMenu = $("btn-menu"); if (btnMenu) btnMenu.addEventListener("click", abrirMenuMovil);
  const btnCerrar = $("btn-cerrar-menu"); if (btnCerrar) btnCerrar.addEventListener("click", cerrarMenuMovil);
  const telon = $("telon"); if (telon) telon.addEventListener("click", cerrarMenuMovil);
  document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", cerrarMenuMovil));
  const btnTema = $("btn-tema"); if (btnTema) btnTema.addEventListener("click", cambiarTema);
  const btnEx = $("btn-examen-rapido"); if (btnEx) btnEx.addEventListener("click", abrirModalFechaExamen);
  const btnModCerrar = $("modal-cerrar"); if (btnModCerrar) btnModCerrar.addEventListener("click", cerrarModal);
  const modal = $("modal"); if (modal) modal.addEventListener("click", cerrarModalSiFondo);

  window.addEventListener("hashchange", alCambiarHash);

  document.addEventListener("keydown", function (ev) {
    const m = $("modal");
    if (m && !m.classList.contains("oculto")) {
      if (ev.key === "Escape") { ev.preventDefault(); cerrarModal(); }
      return;
    }
    if (!estadoTest) return;
    const tag = (ev.target && ev.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (estadoTest.fase === "test") {
      if (ev.key === "1" || ev.key === "a" || ev.key === "A") { ev.preventDefault(); responderTest(0); }
      else if (ev.key === "2" || ev.key === "b" || ev.key === "B") { ev.preventDefault(); responderTest(1); }
      else if (ev.key === "3" || ev.key === "c" || ev.key === "C") { ev.preventDefault(); responderTest(2); }
      else if (ev.key === "ArrowRight") { ev.preventDefault(); navegarTest(1); }
      else if (ev.key === "ArrowLeft") { ev.preventDefault(); navegarTest(-1); }
    }
  });

  if (!location.hash || RUTAS.indexOf(vistaActual()) < 0) {
    try { history.replaceState(null, "", "#/" + "hoy"); } catch (err) { location.hash = "#/" + "hoy"; }
  }
  renderTodo();
  if (fechaOficial && fechaOficial.cambiada) {
    toast("📅 Fecha oficial del examen publicada: se ha aplicado y el plan se ha recalculado");
    mostrarResultadoFecha(analizarViabilidad(estado.ajustes, estado));
  }
  // Sincronización entre dispositivos: comprueba la nube sin bloquear el arranque.
  if (typeof syncIniciar === "function") syncIniciar();
}

iniciarApp();
