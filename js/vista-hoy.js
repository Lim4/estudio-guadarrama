// ============================================================
// Vista Hoy · la sesión del día, tarjetas de sesión y modo exprés
// ============================================================

function esDiaConSesiones(d) { return !!(d && d.sesiones && d.sesiones.length > 0); }

function etiquetaSesionTipo(s) {
  switch (s.tipo) {
    case "estudio": return { texto: "Estudiar temario", clase: "badge-verde" };
    case "of-estudio": return { texto: "Ofimática · estudiar", clase: "badge-azul" };
    case "test": return { texto: "Test del tema", clase: "badge-azul" };
    case "of-test": return { texto: "Test de ofimática", clase: "badge-azul" };
    case "repaso": return { texto: "Repaso", clase: "badge-violeta" };
    case "simulacro": return { texto: "Simulacro", clase: "badge-ambar" };
    case "practica": return { texto: "Práctica diaria", clase: "badge-azul" };
    default: return { texto: "Sesión", clase: "" };
  }
}

function htmlSesion(s, dia, opciones) {
  opciones = opciones || {};
  const e = estadoSesion(s, estado);
  const et = etiquetaSesionTipo(s);
  const esEstudio = s.check === "estudio";
  const estudiar = esEstudio ? textoEstudiarSesion(s) : "";
  const clases = ["sesion", s.clave ? "clave" : "apoyo"];
  if (e === "hecha") clases.push("hecha");
  const idJs = String(s.id).replace(/'/g, "\\'");

  let badges = "<span class='badge " + et.clase + "'>" + esc(et.texto) + "</span>";
  if (esEstudio) badges += "<span class='badge'>Tema " + s.tema + (s.esB2 ? " · Bloque II" : " · Parte " + etiquetaParte(s.parte)) + "</span>";
  if (e === "hecha") badges += "<span class='badge badge-verde'>✓ Hecha</span>";
  else if (e === "parcial") badges += "<span class='badge badge-ambar'>Estudiado · falta el mini test</span>";

  let botones = "";
  if (esEstudio) {
    if (e === "pendiente") {
      botones += "<button class='btn btn-pequeno btn-sec' onclick=\"abrirModalEstudio('" + s.id + "')\">📖 Estudiar</button>";
      botones += "<button class='btn btn-pequeno' onclick=\"lanzarSesion('" + s.id + "')\">📝 Mini test</button>";
    } else if (e === "parcial") {
      botones += "<button class='btn btn-pequeno' onclick=\"lanzarSesion('" + s.id + "')\">📝 Hacer mini test y completar</button>";
      botones += "<button class='btn btn-pequeno btn-sec' onclick=\"abrirModalEstudio('" + s.id + "')\">Ver claves</button>";
    } else {
      botones += "<button class='btn btn-pequeno btn-sec' onclick=\"abrirModalEstudio('" + s.id + "')\">📖 Repasar claves</button>";
      botones += "<button class='btn btn-pequeno btn-sec' onclick=\"lanzarSesion('" + s.id + "')\">🔁 Repetir mini test</button>";
    }
  } else {
    if (e === "hecha") {
      botones += "<button class='btn btn-pequeno btn-sec' onclick=\"lanzarSesion('" + s.id + "')\">🔁 Repetir</button>";
    } else {
      const txt = s.tipo === "practica" ? "▶ Hacer práctica" : (s.tipo === "simulacro" ? "▶ Empezar simulacro" : "▶ Hacer test");
      botones += "<button class='btn btn-pequeno' onclick=\"lanzarSesion('" + s.id + "')\">" + txt + "</button>";
    }
  }

  return "<div class='" + clases.join(" ") + "'>" +
    "<button class='sesion-check' onclick=\"clickCheckSesion('" + s.id + "')\" title='" + (e === "hecha" ? "Desmarcar sesión" : "Abrir sesión") + "' aria-label='Estado de la sesión'>✓</button>" +
    "<div class='sesion-cuerpo'>" +
      "<div class='sesion-etiquetas'>" + badges + "</div>" +
      "<div class='sesion-titulo'>" + esc(s.titulo) + "</div>" +
      (estudiar ? "<div class='sesion-estudiar'><span class='sesion-estudiar-ico'>📖</span><span>Estudia: <strong>" + esc(estudiar) + "</strong></span></div>" : "") +
      (s.detalle ? "<div class='sesion-detalle'>" + esc(s.detalle) + "</div>" : "") +
      "<div class='sesion-pie'>" + botones + "<span class='duracion'>⏱ " + esc(sumarMinutosTexto(s.minutos || 0)) + "</span></div>" +
    "</div>" +
  "</div>";
}

function proximoDiaConSesiones(desdeIso) {
  if (!plan) return null;
  for (const d of plan.dias) if (d.fecha > desdeIso && esDiaConSesiones(d) && d.tipo !== "examen") return d;
  return null;
}
function resumenCortoDia(d) {
  if (!d) return "";
  if (!esDiaConSesiones(d)) return d.tipo === "examen" ? "Examen oficial" : "Descanso";
  return d.sesiones.map(s => s.etiquetaCorta).join(" · ");
}
function adelantarInicioHoy() {
  estado.ajustes.fechaInicio = hoyISO();
  regenerarPlan("inicio");
  renderTodo();
  toast("Plan adelantado a hoy");
}
function pendientesAtrasadas() {
  const hoy = hoyISO();
  let n = 0;
  for (const d of plan.dias) {
    if (d.fecha >= hoy) break;
    if (d.tipo === "descanso" || d.tipo === "festivo" || d.tipo === "examen") continue;
    for (const s of d.sesiones) if (estadoSesion(s, estado) !== "hecha") n++;
  }
  return n;
}

function abrirModalModoExpres() {
  const dia = diaEnPlan(plan, hoyISO());
  if (!dia || !esDiaConSesiones(dia)) { toast("Hoy no hay sesiones programadas"); return; }
  const principal = dia.sesiones.find(s => s.clave && estadoSesion(s, estado) !== "hecha") || dia.sesiones.find(s => estadoSesion(s, estado) !== "hecha");
  if (!principal) { toast("¡Ya has completado todo lo de hoy! 🎉"); return; }
  const practica = dia.sesiones.find(s => s.tipo === "practica" && estadoSesion(s, estado) !== "hecha");
  let html = "<p class='muted' style='font-size:14px'>¿Hoy solo tienes <strong>30–40 minutos</strong>? Esta es la sesión mínima priorizada. Lo importante es no romper el hábito: vale más poco y bien que nada.</p>";
  if (principal.check === "estudio") {
    const t = buscarTema(principal.tema);
    const estudiarExp = textoEstudiarSesion(principal);
    html += "<div class='tarjeta tarjeta-pad' style='margin-top:14px;box-shadow:none'>" +
      "<div class='fila envuelve' style='margin-bottom:8px'><span class='badge badge-verde'>Paso 1</span><span class='badge badge-azul'>10–15 min</span></div>" +
      "<strong>" + esc(principal.titulo) + "</strong>" +
      (estudiarExp ? "<div class='sesion-estudiar'><span class='sesion-estudiar-ico'>📖</span><span>Estudia: <strong>" + esc(estudiarExp) + "</strong></span></div>" : "") +
      "<ul class='claves' style='margin-top:10px'>" + (t.claves || []).slice(0, 4).map(c => "<li>" + esc(c) + "</li>").join("") + "</ul>" +
      "<div class='fila envuelve' style='margin-top:12px'><a class='btn btn-pequeno btn-sec' href='" + esc(t.enlaceVence) + "' target='_blank' rel='noopener'>Abrir en vence.es ↗</a>" +
      "<button class='btn btn-pequeno btn-sec' onclick=\"marcarEstudio('" + principal.id + "')\">He leído las claves</button>" +
      "<button class='btn btn-pequeno' onclick=\"lanzarSesion('" + principal.id + "')\">📝 Mini test</button></div>" +
      "</div>";
    html += "<p class='pequena muted' style='margin-top:10px'>Paso 2: haz el mini test del tema (5–7 preguntas). Al terminarlo, la sesión de hoy quedará completada.</p>";
  } else {
    html += "<div class='tarjeta tarjeta-pad' style='margin-top:14px;box-shadow:none'>" +
      "<strong>" + esc(principal.titulo) + "</strong>" +
      "<p class='muted pequena' style='margin-top:6px'>" + esc(principal.detalle || "") + "</p>" +
      "<div style='margin-top:12px'><button class='btn btn-pequeno' onclick=\"lanzarSesion('" + principal.id + "')\">▶ Empezar ahora</button></div>" +
      "</div>";
  }
  if (practica) html += "<p class='pequena muted' style='margin-top:10px'>Si te sobran 5 minutos, haz también la <strong>práctica diaria</strong> (" + esc(practica.subtipo === "orto" ? "ortografía" : practica.subtipo === "psico" ? "psicotécnico" : "test relámpago") + "): son 4 preguntas y en el examen es eliminatoria.</p>";
  html += "<div class='fila' style='margin-top:16px'><button class='btn btn-sec' onclick='cerrarModal()'>Cerrar</button></div>";
  abrirModal("⚡ Modo exprés · sesión mínima de hoy", html, "600px");
}

function htmlHeroHoy(dia, estadoDiaHoy, activosHastaHoy, totalActivos, nActivo) {
  const d = parseISO(dia.fecha);
  const total = dia.sesiones.length, hechas = dia.sesiones.filter(s => estadoSesion(s, estado) === "hecha").length;
  const pct = total ? Math.round((hechas / total) * 100) : 0;
  const circ = 2 * Math.PI * 40;
  const offset = circ * (1 - pct / 100);
  let saludo = capitalizar(DIAS_SEMANA[d.getDay()]) + " · " + d.getDate() + " de " + MESES[d.getMonth()];
  let titulo, texto;
  if (estadoDiaHoy === "hecho") { titulo = "¡Día completado! 🎉"; texto = "Has terminado todas las sesiones de hoy. Disfruta del descanso: mañana toca seguir."; }
  else if (estadoDiaHoy === "parcial") { titulo = "¡Ya has empezado! 💪"; texto = "Llevas " + hechas + " de " + total + " sesiones. Termina lo que falta para poner el día en verde."; }
  else { titulo = "Tu sesión de hoy"; texto = "Sigue los pasos en orden: estudia, haz el mini test y completa la práctica diaria. Cuando termines todo, el día se pondrá en verde ✓."; }
  const pildoraExamen = estado.ajustes.fechaExamen
    ? "<div class='pildora-hero'><strong>" + Math.max(0, diffDias(hoyISO(), estado.ajustes.fechaExamen)) + " días</strong>para el examen</div>"
    : "<div class='pildora-hero'><strong>Sin fecha</strong>aún de examen</div>";
  return "<div class='hero'>" +
    "<div><div class='hero-saludo'>" + esc(saludo) + "</div><h1>" + titulo + "</h1><p>" + texto + "</p></div>" +
    "<div class='hero-derecha'>" +
      "<div class='anillo'><svg width='96' height='96' viewBox='0 0 96 96'><circle cx='48' cy='48' r='40' fill='none' stroke='rgba(255,255,255,.2)' stroke-width='8'/><circle cx='48' cy='48' r='40' fill='none' stroke='#fff' stroke-width='8' stroke-linecap='round' stroke-dasharray='" + circ.toFixed(2) + "' stroke-dashoffset='" + offset.toFixed(2) + "'/></svg><div class='anillo-txt'><div><strong>" + pct + "%</strong><span>de hoy</span></div></div></div>" +
      "<div class='hero-pildoras'>" +
        "<div class='pildora-hero'><strong>Día " + nActivo + " de " + totalActivos + "</strong>" + esc(resumenCortoDia(dia)) + "</div>" +
        pildoraExamen +
      "</div>" +
    "</div>" +
  "</div>";
}

function htmlCajaLateralHoy(dia) {
  const r = resumirPlan(plan.dias, estado);
  const temasHechos = temasEstudiados(estado);
  const prox = [];
  let cursor = dia.fecha;
  for (let i = 0; i < 3; i++) { const nd = proximoDiaConSesiones(cursor); if (!nd) break; prox.push(nd); cursor = nd.fecha; }
  const av = estado.ajustes.fechaExamen ? analizarViabilidad(estado.ajustes, estado) : null;
  let html = "<div class='tarjeta lado-caja'><h3>📊 Tu avance</h3><div class='estad-mini'>" +
    "<div><strong>" + r.hechos + "</strong><span>" + (r.hechos === 1 ? "día completado" : "días completados") + "</span></div>" +
    "<div><strong>" + temasHechos + "/38</strong><span>temas completados</span></div>" +
    "<div><strong>" + r.porcentaje + "%</strong><span>del plan hecho</span></div>" +
    "<div><strong>" + (estado.tests || []).length + "</strong><span>tests realizados</span></div>" +
    "</div>";
  if (av && !av.antesDeInicio) {
    html += "<div class='aviso " + (av.factible ? "aviso-verde" : "aviso-ambar") + "' style='margin-top:12px;padding:10px 12px;font-size:13px'><span class='aviso-ico'>" + (av.factible ? "✅" : "⚠️") + "</span><div>" + (av.factible ? "Con tu ritmo actual llegas: contenido completo el <strong>" + fechaMedia(av.finContenido) + "</strong>." : "Con las horas actuales no cabe todo. Necesitarías <strong>" + (av.horasRecomendadas ? formatoNota(av.horasRecomendadas) + " h/día" : "más tiempo") + "</strong>. <a href='#/ajustes'>Revisar plan</a>") + "</div></div>";
  }
  html += "</div>";
  if (prox.length) {
    html += "<div class='tarjeta lado-caja' style='margin-top:16px'><h3>🗓️ Próximos días</h3><ul class='lista-limpia'>" +
      prox.map(nd => "<li><span class='punto'></span><div><strong>" + capitalizar(fechaLarga(nd.fecha).split(",")[0]) + " " + fechaCorta(nd.fecha) + "</strong><br><span class='muted'>" + esc(nd.titulos.join(" · ")) + "</span></div></li>").join("") +
      "</ul></div>";
  }
  html += "<div class='tarjeta lado-caja' style='margin-top:16px'><h3>💡 Recuerda</h3><p class='pequena muted'>Los cuatro ejercicios son <strong>eliminatorios</strong>: psicotécnico (mínimo 25 aciertos), ortografía (mínimo 5 en cada parte), ofimática (mínimo 15/30) y jurídico (mínimo 25/50). Por eso el plan incluye práctica diaria de ortografía y psicotécnico, y ofimática cada sábado.</p></div>";
  return html;
}

VISTAS.hoy = function () {
  const hoy = hoyISO();
  const planInicio = plan.inicio, planFin = plan.fin;
  const activos = plan.dias.filter(esDiaConSesiones);
  const totalActivos = activos.length;
  const idxHoy = activos.findIndex(d => d.fecha === hoy);
  let dia = diaEnPlan(plan, hoy);
  let avisoFecha = "";

  if (hoy < plan.inicio) {
    dia = activos[0] || plan.dias[0];
    avisoFecha = "<div class='aviso aviso-azul'><span class='aviso-ico'>📅</span><div>Tu plan empieza el <strong>" + fechaLarga(plan.inicio) + "</strong>. Te mostramos el primer día como vista previa. <button class='btn btn-pequeno' style='margin-left:6px' onclick='adelantarInicioHoy()'>Empezar hoy</button></div></div>";
  } else if (!dia || (!esDiaConSesiones(dia) && dia.tipo !== "examen" && dia.tipo !== "descanso" && dia.tipo !== "festivo")) {
    // Hoy está fuera del horizonte del plan (p. ej. plan base terminado)
    const ultimo = activos[activos.length - 1];
    avisoFecha = "<div class='aviso aviso-ambar'><span class='aviso-ico'>📅</span><div>Hoy (" + fechaCorta(hoy) + ") queda fuera de tu plan" + (estado.ajustes.fechaExamen ? "." : ", que llega hasta el " + fechaMedia(plan.fin) + ". Si ya tienes fecha de examen, introdúcela para recalcular; si no, pulsa «Recalcular plan» en Ajustes para ampliarlo.") + " <a href='#/ajustes'>Ir a Ajustes</a></div></div>";
    dia = ultimo || null;
  }

  if (!dia) return "<div class='tarjeta tarjeta-pad'><h2>Tu plan está vacío</h2><p class='muted'>Revisa los ajustes y pulsa «Recalcular plan».</p></div>";

  const dow = dia.dow != null ? dia.dow : parseISO(dia.fecha).getDay();
  const nActivo = idxHoy >= 0 ? idxHoy + 1 : (hoy < plan.inicio ? 1 : Math.max(1, activos.findIndex(d => d.fecha === dia.fecha) + 1));
  let html = avisoFecha;

  // ---- Día de examen ----
  if (dia.tipo === "examen" && dia.fecha === hoy) {
    return html + "<div class='hero'><div><div class='hero-saludo'>" + esc(capitalizar(fechaLarga(hoy))) + "</div><h1>¡Hoy es el examen! 🍀</h1><p>Mucha suerte. Confía en todo lo que has preparado: lee con calma, no te bloquees y recuerda que cada fallo resta, así que es mejor no dejar dudas a ciegas.</p></div></div>" +
      "<div class='aviso aviso-verde' style='margin-top:16px'><span class='aviso-ico'>📋</span><div>Revisa la convocatoria para la hora y el lugar exactos. Lleva DNI, bolígrafo azul o negro y la citación.</div></div>";
  }
  // ---- Descanso o festivo ----
  if (dia.tipo === "descanso" || dia.tipo === "festivo") {
    const nd = proximoDiaConSesiones(hoy);
    const titulo = dia.tipo === "descanso" ? "Hoy descansa 😌" : "Hoy es festivo 🎉";
    const texto = dia.tipo === "descanso" ? "Los domingos son días de descanso. Reponer fuerzas también forma parte del plan." : "Hoy no hay sesión programada por ser festivo.";
    return html + "<div class='hero'><div><div class='hero-saludo'>" + esc(capitalizar(fechaLarga(hoy))) + "</div><h1>" + titulo + "</h1><p>" + texto + "</p></div></div>" +
      (nd ? "<div style='margin-top:18px'><div class='seccion-titulo'><h2>Tu próxima sesión</h2><span class='sub'>" + esc(capitalizar(fechaLarga(nd.fecha))) + "</span></div><div class='rejilla-2'><div>" + nd.sesiones.map(s => htmlSesion(s, nd)).join("") + "</div><div>" + htmlCajaLateralHoy(nd) + "<div style='margin-top:16px'><button class='btn btn-sec btn-bloque' onclick=\"abrirModalDia('" + nd.fecha + "')\">Ver el día completo</button></div></div></div></div>" : "") +
      "<div class='aviso aviso-azul' style='margin-top:16px'><span class='aviso-ico'>⚡</span><div>¿Quieres adelantar trabajo? Puedes hacer la próxima sesión desde la vista del día. Pero si llevas la semana completa, <strong>descansa</strong>: rendirás más mañana.</div></div>";
  }

  // ---- Día activo ----
  const eDia = estadoDia(dia, estado);
  const principales = dia.sesiones.filter(s => s.clave);
  const practica = dia.sesiones.filter(s => !s.clave);
  const pendientesHoy = dia.sesiones.filter(s => estadoSesion(s, estado) !== "hecha");
  const atrasadas = pendientesAtrasadas();

  html += htmlHeroHoy(dia, eDia, nActivo, totalActivos, nActivo);
  html += "<div class='fila envuelve' style='margin-top:14px'>" +
    "<button class='btn btn-ambar' onclick='abrirModalModoExpres()'>⚡ Modo exprés (poco tiempo)</button>" +
    "<button class='btn btn-sec' onclick=\"abrirModalDia('" + dia.fecha + "')\">Ver día completo</button>" +
    "<button class='btn btn-sec' onclick=\"irA('calendario')\">🗓️ Calendario</button>" +
  "</div>";

  // Aviso de bienvenida el día de inicio
  if (dia.fecha === plan.inicio && estado.ajustes.fechaInicio === dia.fecha && eDia === "pendiente") {
    html += "<div class='aviso aviso-azul'><span class='aviso-ico'>👋</span><div><strong>Así funciona tu plan:</strong> cada día tiene una sesión principal (estudiar una parte del tema + su mini test) y una práctica corta de 15 min (ortografía, psicotécnico o test relámpago). Cuando completas todo, el día se pone en verde ✓ en el calendario. <strong>Retomas el Tema 1 donde lo dejaste: parte C (el refrendo del art. 64 y las Cortes Generales, arts. 65–96); la parte B (arts. 56–63) ya está hecha.</strong></div></div>";
  }
  if (atrasadas > 0) {
    html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>🗂️</span><div>Tienes <strong>" + atrasadas + " sesión" + (atrasadas === 1 ? "" : "es") + " pendiente" + (atrasadas === 1 ? "" : "s") + "</strong> de días anteriores. No pasa nada: avanza con el día de hoy o pulsa <button class='btn btn-pequeno btn-sec' onclick='recalcularDesdeAjustes()'>Recalcular plan</button> para redistribuir lo que queda desde hoy.</div></div>";
  }
  if (!estado.ajustes.fechaExamen) {
    html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>📅</span><div><strong>Aún no hay fecha de examen publicada.</strong> En cuanto el Ayuntamiento la publique, esta web la aplicará automáticamente y recalculará el plan (te avisará y te dirá si necesitas más horas al día). También puedes introducirla a mano con <strong>«Fecha examen»</strong> arriba.</div></div>";
  } else {
    const av = analizarViabilidad(estado.ajustes, estado);
    if (av && !av.factible) {
      html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>⚠️</span><div><strong>Con las horas actuales no cabe todo antes del examen.</strong> " + (av.horasRecomendadas ? "Necesitarías al menos <strong>" + formatoNota(av.horasRecomendadas) + " h/día</strong>." : "Prioriza el temario jurídico y los simulacros.") + " <a href='#/ajustes'>Revisar plan</a></div></div>";
    }
  }

  html += "<div class='seccion-titulo' style='margin-top:22px'><h2>Sesiones de hoy</h2><span class='sub'>" + (pendientesHoy.length === 0 ? "¡Todo hecho! 🎉" : "Te quedan " + pendientesHoy.length + " de " + dia.sesiones.length) + "</span></div>";
  html += "<div class='rejilla-2'><div>";
  html += "<div class='seccion-titulo' style='margin:0 0 8px'><h3 style='font-size:14px;color:var(--texto-2)'>Sesión principal</h3></div>";
  html += principales.map(s => htmlSesion(s, dia)).join("");
  if (practica.length) {
    html += "<div class='seccion-titulo' style='margin:18px 0 8px'><h3 style='font-size:14px;color:var(--texto-2)'>Práctica diaria (obligatoria · 15 min)</h3></div>";
    html += practica.map(s => htmlSesion(s, dia)).join("");
  }
  if (pendientesHoy.length === 0) {
    const man = proximoDiaConSesiones(dia.fecha);
    html += "<div class='aviso aviso-verde'><span class='aviso-ico'>🎉</span><div><strong>¡Día completado!</strong> Has terminado todas las sesiones de hoy." + (man ? " Mañana: <strong>" + esc(man.titulos.join(" · ")) + "</strong>." : "") + "</div></div>";
  }
  html += "</div><div>" + htmlCajaLateralHoy(dia) + "</div></div>";
  return html;
};

function recalcularDesdeAjustes() {
  regenerarPlan("hoy");
  renderTodo();
  toast("Plan recalculado desde hoy");
}
