// ============================================================
// Vista Ajustes · fechas, horas, festivos, recálculo del plan y copia de seguridad
// ============================================================

function opcionesHoras(actual) {
  const vals = [1.5, 2, 2.5, 3, 3.5, 4, 5, 6];
  if (vals.indexOf(actual) < 0) vals.push(actual);
  vals.sort((a, b) => a - b);
  return vals.map(h => "<option value='" + h + "'" + (Math.abs(h - actual) < 0.001 ? " selected" : "") + ">" + formatoNota(h) + " h/día · " + unidadesPorDiaSegunHoras(h) + " unidad" + (unidadesPorDiaSegunHoras(h) === 1 ? "" : "es") + " principal" + (unidadesPorDiaSegunHoras(h) === 1 ? "" : "es") + " + práctica</option>").join("");
}

VISTAS.ajustes = function () {
  const a = estado.ajustes;
  const r = resumirPlan(plan.dias, estado);
  const av = a.fechaExamen ? analizarViabilidad(a, estado) : null;
  const proxFestivos = CONVOCATORIA.festivos.filter(f => f >= hoyISO()).slice(0, 8);

  let html = "<div class='tarjeta tarjeta-pad'>" +
    "<h2 style='font-size:20px;margin-bottom:4px'>Ajustes de tu plan</h2><p class='muted pequena'>Cambia las fechas o las horas y pulsa «Guardar y recalcular». Lo que ya has hecho se conserva.</p>" +
    "<div class='ajuste-fila'><div class='txt'><strong>Fecha de inicio del plan</strong><span>Primer día de estudio. Por defecto, el 20 de diciembre de 2026.</span></div><div class='ctl'><div class='campo' style='margin:0'><input type='date' id='aj-inicio' value='" + esc(a.fechaInicio) + "'></div></div></div>" +
    "<div class='ajuste-fila'><div class='txt'><strong>Fecha del examen</strong><span>Déjala vacía mientras no se publique. Al introducirla, el plan se recalcula y te avisa si necesitas más horas.</span></div><div class='ctl'><div class='campo' style='margin:0'><input type='date' id='aj-examen' value='" + esc(a.fechaExamen || "") + "'></div></div></div>" +
    "<div class='ajuste-fila'><div class='txt'><strong>Horas de estudio al día</strong><span>Con 2–3 h/día: 1 unidad principal (70–80 min) + práctica de 15 min. Con 3,5–5 h: 2 unidades principales. Con 6 h o más: 3.</span></div><div class='ctl'><div class='campo' style='margin:0'><select id='aj-horas'>" + opcionesHoras(Number(a.horasDia) || 2) + "</select></div></div></div>" +
    "<div class='ajuste-fila'><div class='txt'><strong>Saltar festivos</strong><span>No programa sesiones los festivos nacionales y de la Comunidad de Madrid (Navidad, Año Nuevo, Reyes, Semana Santa, 1 de mayo...).</span></div><div class='ctl'><label class='fila' style='gap:6px'><input type='checkbox' id='aj-festivos' " + (a.saltarFestivos !== false ? "checked" : "") + "> Activo</label></div></div>" +
    "<div class='ajuste-fila'><div class='txt'><strong>Descansar los domingos</strong><span>El domingo no hay sesiones (salvo el día de inicio si empiezas en domingo). Recomendado: descansar rinde más.</span></div><div class='ctl'><label class='fila' style='gap:6px'><input type='checkbox' id='aj-domingo' " + (a.domingoDescanso !== false ? "checked" : "") + "> Activo</label></div></div>" +
    "<div class='fila envuelve' style='margin-top:16px'><button class='btn btn-grande' onclick='guardarAjustes()'>💾 Guardar y recalcular</button><button class='btn btn-sec' onclick='pedirRegenerarDesdeInicio()'>🔄 Regenerar desde la fecha de inicio</button></div>" +
  "</div>";

  if (av) {
    html += "<div class='aviso " + (av.factible ? "aviso-verde" : "aviso-ambar") + "'><span class='aviso-ico'>" + (av.factible ? "✅" : "⚠️") + "</span><div>" + textoViabilidadBreve(av) + "</div></div>";
  } else {
    html += "<div class='aviso aviso-azul'><span class='aviso-ico'>📅</span><div><strong>Aún no hay fecha de examen publicada.</strong> El plan base cubre el temario completo, los repasos y los simulacros, y después entra en un ciclo de repaso y simulacros. En cuanto el Ayuntamiento publique la fecha, esta web la aplicará automáticamente y recalculará el plan (la revisión diaria comprueba las fuentes oficiales). También puedes introducirla a mano arriba.</div></div>";
  }
  if (CONVOCATORIA.fechaExamen && a.fechaExamenOficial !== CONVOCATORIA.fechaExamen) {
    html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>📅</span><div>La fecha oficial publicada (<strong>" + esc(capitalizar(fechaLarga(CONVOCATORIA.fechaExamen))) + "</strong>) no se ha aplicado a tu plan porque no es una fecha futura válida. Revísala en la vista Convocatoria.</div></div>";
  }

  html += "<div class='seccion-titulo'><h2>Estado actual del plan</h2><span class='sub'>Generado el " + esc(formatoFechaHora(plan.generado)) + "</span></div>";
  html += "<div class='dato-grid'>" +
    "<div class='dato'><strong>" + fechaMedia(plan.inicio) + "</strong><span>inicio del plan</span></div>" +
    "<div class='dato'><strong>" + fechaMedia(plan.fin) + "</strong><span>" + (estado.ajustes.fechaExamen ? "día antes del examen" : "horizonte del plan base") + "</span></div>" +
    "<div class='dato'><strong>" + r.activos + "</strong><span>días de estudio programados</span></div>" +
    "<div class='dato'><strong>" + r.sesiones + "</strong><span>sesiones en total (" + r.sesionesHechas + " hechas)</span></div>" +
    "<div class='dato'><strong>" + plan.unidadesPorDia + "</strong><span>" + (plan.unidadesPorDia === 1 ? "unidad principal al día" : "unidades principales al día") + "</span></div>" +
    "<div class='dato'><strong>" + (plan.colaRestante + plan.ofRestante) + "</strong><span>unidades de temario/tests sin colocar</span></div>" +
    "<div class='dato'><strong>" + (plan.finContenido ? fechaMedia(plan.finContenido) : "—") + "</strong><span>fin del temario + repasos + simulacros</span></div>" +
    "<div class='dato'><strong>" + (r.simulacro + r.repaso + r.test + r.estudio) + "</strong><span>sesiones principales</span></div>" +
  "</div>";

  html += "<div class='seccion-titulo'><h2>Cómo funciona el plan</h2><span class='sub'>Léelo una vez y olvídate del resto</span></div>";
  html += "<div class='tarjeta tarjeta-pad'><ul class='claves' style='margin:0'>" +
    "<li><strong>Un día = una sesión principal + práctica diaria.</strong> La principal es estudiar una parte del tema y hacer su mini test (o un test completo, un repaso o un simulacro). La práctica son 4 preguntas de ortografía, psicotécnico o repaso.</li>" +
    "<li><strong>Día en verde ✓.</strong> Cuando terminas la sesión principal (estudiar + mini test) y la práctica, el día se marca en verde en el calendario.</li>" +
    "<li><strong>Sábados de ofimática.</strong> Los temas 31 a 38 se estudian los sábados (un tema por sábado: estudio + test), porque el bloque II es eliminatorio (mínimo 15/30).</li>" +
    "<li><strong>Ortografía y psicotécnico no son opcionales.</strong> Son eliminatorios, por eso hay práctica diaria rotatoria y simulacros específicos.</li>" +
    "<li><strong>Modo exprés.</strong> Si un día tienes poco tiempo, pulsa «Modo exprés» en Hoy: verás la sesión mínima priorizada (claves + mini test).</li>" +
    "<li><strong>Si te retrasas.</strong> El calendario es una guía. Para redistribuir lo que queda desde hoy, pulsa «Regenerar desde la fecha de inicio» o simplemente «Guardar y recalcular».</li>" +
    "<li><strong>Los repasos y simulacros</strong> van al final del temario: 6 repasos, 4 simulacros (B2, ortografía, psicotécnico y B1) y después un ciclo continuo de simulacros y repasos de puntos débiles.</li>" +
  "</ul></div>";

  html += "<div class='seccion-titulo'><h2>Festivos próximos</h2><span class='sub'>Se saltan automáticamente si tienes la opción activada</span></div>";
  html += "<div class='tarjeta tarjeta-pad'><div class='fila envuelve'>" + (proxFestivos.length ? proxFestivos.map(f => "<span class='badge'>" + esc(fechaMedia(f)) + "</span>").join("") : "<span class='muted pequena'>No hay más festivos registrados.</span>") + "</div><p class='mini muted' style='margin-top:8px'>Se incluyen los festivos nacionales y de la Comunidad de Madrid de 2026 a 2028. Si tu Ayuntamiento añade fiestas locales, ese día puedes hacer la sesión igualmente o recuperarla al día siguiente.</p></div>";

  html += "<div class='seccion-titulo'><h2>Copia de seguridad</h2><span class='sub'>Exporta tu progreso de vez en cuando</span></div>";
  html += "<div class='tarjeta tarjeta-pad'><div class='fila envuelve'><button class='btn' onclick='exportarDatos()'>⬇️ Exportar progreso</button><button class='btn btn-sec' onclick='pedirImportar()'>⬆️ Importar progreso</button><button class='btn btn-peligro' onclick='borrarProgreso()'>🗑️ Borrar todo el progreso</button></div></div>";

  if (typeof htmlSync === "function") html += htmlSync();

  return html;
};

function guardarAjustes() {
  const nuevaInicio = $("aj-inicio").value || FECHA_INICIO_DEFECTO;
  const nuevaExamen = $("aj-examen").value || null;
  const horas = Number($("aj-horas").value) || 2;
  const saltar = $("aj-festivos").checked;
  const dom = $("aj-domingo").checked;
  if (nuevaExamen && nuevaExamen <= nuevaInicio) { toast("La fecha de examen debe ser posterior a la fecha de inicio"); return; }
  const cambioInicio = nuevaInicio !== estado.ajustes.fechaInicio;
  estado.ajustes.fechaInicio = nuevaInicio;
  estado.ajustes.fechaExamen = nuevaExamen;
  estado.ajustes.horasDia = horas;
  estado.ajustes.saltarFestivos = saltar;
  estado.ajustes.domingoDescanso = dom;
  if (cambioInicio) regenerarPlan("inicio"); else regenerarPlan("hoy");
  renderTodo();
  const av = analizarViabilidad(estado.ajustes, estado);
  if (av) mostrarResultadoFecha(av); else toast("Ajustes guardados y plan recalculado");
}
function pedirRegenerarDesdeInicio() {
  abrirModal("Regenerar el plan desde el inicio", "<p>Se volverá a repartir todo lo pendiente desde la fecha de inicio, conservando los temas ya estudiados y tu historial de tests. Los días ya completados quedarán vacíos si su sesión deja de estar en el plan.</p><p class='muted pequena' style='margin-top:6px'>Si solo quieres redistribuir lo que queda desde hoy, usa mejor «Guardar y recalcular».</p><div class='fila envuelve' style='margin-top:16px'><button class='btn' onclick='confirmarRegenerarDesdeInicio()'>Sí, regenerar desde el inicio</button><button class='btn btn-sec' onclick='cerrarModal()'>Cancelar</button></div>");
}
function confirmarRegenerarDesdeInicio() {
  cerrarModal();
  regenerarPlan("inicio");
  renderTodo();
  toast("Plan regenerado desde la fecha de inicio");
}
