// ============================================================
// Vista Calendario · mes de lunes a domingo y modal por día
// ============================================================

let calMes = null;

function claseEtiquetaSesion(s) {
  if (s.esB2) return "ofimatica";
  if (s.tipo === "estudio") return "estudio";
  if (s.tipo === "test") return "test";
  if (s.tipo === "repaso") return "repaso";
  if (s.tipo === "simulacro") return "simulacro";
  if (s.tipo === "practica") return "practica";
  return "test";
}

function mesPlanMinMax() {
  const ini = parseISO(plan.inicio);
  const ex = estado.ajustes.fechaExamen ? parseISO(estado.ajustes.fechaExamen) : null;
  let fin = parseISO(plan.fin);
  if (ex && ex > fin) fin = ex;
  return { min: ini.getFullYear() * 12 + ini.getMonth(), max: fin.getFullYear() * 12 + fin.getMonth() };
}
function mesDe(fecha) { const d = parseISO(fecha); return { y: d.getFullYear(), m: d.getMonth() }; }
function asegurarCalMes() {
  const mm = mesPlanMinMax();
  if (!calMes) {
    const hoy = hoyISO();
    let ref = hoy;
    if (hoy < plan.inicio) ref = plan.inicio;
    else if (hoy > plan.fin && !estado.ajustes.fechaExamen) ref = plan.fin;
    else if (hoy > plan.fin && estado.ajustes.fechaExamen) ref = plan.fin;
    calMes = mesDe(ref);
    const idx = calMes.y * 12 + calMes.m;
    if (idx < mm.min) calMes = { y: Math.floor(mm.min / 12), m: mm.min % 12 };
    if (idx > mm.max) calMes = { y: Math.floor(mm.max / 12), m: mm.max % 12 };
  }
}
function cambiarMes(delta) {
  asegurarCalMes();
  const mm = mesPlanMinMax();
  const idx = calMes.y * 12 + calMes.m + delta;
  if (idx < mm.min || idx > mm.max) return;
  calMes = { y: Math.floor(idx / 12), m: idx % 12 };
  renderVista();
}
function irMesActual() { calMes = null; asegurarCalMes(); renderVista(); }

function htmlCeldaFuera(numDia) {
  return "<div class='cal-celda vacia fuera' aria-hidden='true'><span class='cal-num'><span>" + numDia + "</span></span></div>";
}

function htmlCeldaCalendario(dia, esHoy) {
  if (!dia) return "<div class='cal-celda vacia' aria-hidden='true'></div>";
  const e = estadoDia(dia, estado);
  const clases = ["cal-celda"];
  let contenido = "";
  if (dia.tipo === "descanso") {
    clases.push("domingo");
    contenido = "<span class='cal-etq' style='background:transparent;color:var(--texto-3)'>Descanso</span>";
  } else if (dia.tipo === "festivo") {
    clases.push("festivo");
    contenido = "<span class='cal-etq' style='background:transparent;color:var(--texto-3)'>Festivo</span>";
  } else if (dia.tipo === "examen") {
    clases.push("examen");
    contenido = "<span class='cal-etq examen'>🎯 Examen oficial</span>";
  } else {
    if (e === "hecho") clases.push("hecho");
    else if (e === "parcial") clases.push("parcial");
    const sesiones = dia.sesiones.slice(0, 4);
    contenido = sesiones.map(s => "<span class='cal-etq " + claseEtiquetaSesion(s) + "'>" + (s.clave ? "" : "◦ ") + esc(s.etiquetaCorta) + "</span>").join("");
    if (dia.sesiones.length > 4) contenido += "<span class='cal-pie'>+" + (dia.sesiones.length - 4) + " más</span>";
  }
  if (esHoy) clases.push("hoy");
  return "<button class='" + clases.join(" ") + "' onclick=\"abrirModalDia('" + dia.fecha + "')\" title='" + esc(capitalizar(fechaLarga(dia.fecha))) + "'>" +
    "<span class='cal-num'><span>" + parseISO(dia.fecha).getDate() + "</span><span style='display:inline-flex;align-items:center;gap:4px'>" + (esHoy ? "<span class='hoy-tag'>Hoy</span>" : "") + (e === "hecho" ? "<span class='cal-check'>✓</span>" : "") + "</span></span>" +
    contenido +
    "<span class='cal-pie'><span>" + (dia.sesiones.length ? "⏱ " + esc(sumarMinutosTexto(dia.minutos)) : "") + "</span>" + (e === "parcial" ? "<span style='color:var(--ambar);font-weight:700'>parcial</span>" : "") + "</span>" +
  "</button>";
}

VISTAS.calendario = function () {
  asegurarCalMes();
  const y = calMes.y, m = calMes.m;
  const mm = mesPlanMinMax();
  const idx = y * 12 + m;
  const hoy = hoyISO();
  const primero = new Date(y, m, 1);
  const diasDelMes = new Date(y, m + 1, 0).getDate();
  const offset = (primero.getDay() + 6) % 7; // lunes = 0
  const cabSemana = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];

  let html = "<div class='cal-cabecera'>" +
    "<div class='fila'><button class='btn btn-sec btn-pequeno' onclick='cambiarMes(-1)' " + (idx <= mm.min ? "disabled" : "") + ">◀ Anterior</button>" +
    "<span class='cal-mes'>" + esc(capitalizar(MESES[m]) + " de " + y) + "</span>" +
    "<button class='btn btn-sec btn-pequeno' onclick='cambiarMes(1)' " + (idx >= mm.max ? "disabled" : "") + ">Siguiente ▶</button></div>" +
    "<div class='fila'><button class='btn btn-pequeno' onclick='irMesActual()'>Hoy</button></div>" +
  "</div>";

  const r = resumirPlan(plan.dias, estado);
  html += "<div class='aviso " + (r.porcentaje >= 100 ? "aviso-verde" : "aviso-azul") + "' style='margin-top:0;margin-bottom:14px'><span class='aviso-ico'>🗓️</span><div>Llevas <strong>" + r.hechos + " de " + r.activos + " días completados</strong> (" + r.porcentaje + "%). Los días en <strong>verde ✓</strong> son los que ya has terminado por completo (sesión principal + práctica). Los <strong>parciales</strong> tienen alguna parte hecha.</div></div>";

  html += "<div class='cal-rejilla'>";
  cabSemana.forEach(d => { html += "<div class='cal-dia-sem'>" + d + "</div>"; });
  for (let i = 0; i < offset; i++) html += "<div class='cal-celda vacia' aria-hidden='true'></div>";
  for (let d = 1; d <= diasDelMes; d++) {
    const iso = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
    const dia = diaEnPlan(plan, iso);
    html += dia ? htmlCeldaCalendario(dia, iso === hoy) : htmlCeldaFuera(d);
  }
  const totalCeldas = offset + diasDelMes;
  const restantes = (7 - (totalCeldas % 7)) % 7;
  for (let i = 0; i < restantes; i++) html += "<div class='cal-celda vacia' aria-hidden='true'></div>";
  html += "</div>";

  html += "<div class='cal-leyenda'>" +
    "<span><i class='muestra' style='background:var(--verde-suave)'></i>Estudio</span>" +
    "<span><i class='muestra' style='background:var(--azul-suave)'></i>Test</span>" +
    "<span><i class='muestra' style='background:var(--violeta-suave)'></i>Repaso</span>" +
    "<span><i class='muestra' style='background:var(--ambar-suave)'></i>Simulacro</span>" +
    "<span><i class='muestra' style='background:#e5f1f8'></i>Ofimática (sábados)</span>" +
    "<span><i class='muestra' style='background:var(--superficie-2);border:1px dashed var(--borde)'></i>Práctica diaria</span>" +
    "<span><i class='muestra' style='background:var(--verde)'></i>Día completado ✓</span>" +
    "<span><i class='muestra' style='background:var(--ambar)'></i>Día parcial</span>" +
  "</div>";

  // Próximos días activos
  const prox = [];
  let cursor = hoy;
  for (let i = 0; i < 6; i++) { const nd = proximoDiaConSesiones(cursor); if (!nd) break; prox.push(nd); cursor = nd.fecha; }
  if (prox.length) {
    html += "<div class='seccion-titulo'><h2>Próximos días</h2><span class='sub'>Pulsa un día para ver o hacer sus sesiones</span></div><div class='lista-dias'>";
    html += prox.map(d => {
      const dt = parseISO(d.fecha);
      const e = estadoDia(d, estado);
      const marca = e === "hecho" ? "<span class='badge badge-verde'>✓ Hecho</span>" : (e === "parcial" ? "<span class='badge badge-ambar'>Parcial</span>" : "");
      return "<button class='dia-fila" + (d.fecha === hoy ? " hoy" : "") + "' onclick=\"abrirModalDia('" + d.fecha + "')\">" +
        "<span class='dia-fecha'><strong>" + dt.getDate() + "</strong><span>" + esc(MESES_CORTOS[dt.getMonth()]) + "</span></span>" +
        "<span class='dia-info'><strong>" + esc(capitalizar(DIAS_SEMANA[dt.getDay()])) + " · " + esc(d.sesiones.map(s => s.etiquetaCorta).join(" + ")) + "</strong><span>" + esc(d.sesiones.map(s => s.titulo).join(" · ")) + "</span></span>" +
        marca +
      "</button>";
    }).join("");
    html += "</div>";
  }
  return html;
};

function abrirModalDia(iso) {
  modalDiaAbierto = iso;
  refrescarModalDia();
}
function refrescarModalDia() {
  if (!modalDiaAbierto) return;
  const dia = diaEnPlan(plan, modalDiaAbierto);
  if (!dia) { cerrarModal(); return; }
  const e = estadoDia(dia, estado);
  const esHoy = dia.fecha === hoyISO();
  let html = "<div class='fila envuelve' style='margin-bottom:12px'>";
  if (dia.tipo === "examen") html += "<span class='badge badge-rojo'>🎯 Examen oficial</span>";
  else if (dia.tipo === "descanso") html += "<span class='badge'>😌 Descanso</span>";
  else if (dia.tipo === "festivo") html += "<span class='badge'>🎉 Festivo</span>";
  else {
    html += "<span class='badge " + (e === "hecho" ? "badge-verde" : (e === "parcial" ? "badge-ambar" : "badge-azul")) + "'>" + (e === "hecho" ? "✓ Día completado" : (e === "parcial" ? "Día parcial" : "Día pendiente")) + "</span>";
    html += "<span class='badge'>⏱ " + esc(sumarMinutosTexto(dia.minutos)) + "</span>";
    html += "<span class='badge'>" + dia.sesiones.length + " sesión" + (dia.sesiones.length === 1 ? "" : "es") + "</span>";
  }
  html += "</div>";
  if (dia.tipo === "examen") {
    html = "<p>Hoy es el día del examen oficial. Mucha suerte 🍀. Consulta la hora y el lugar en la convocatoria.</p>" + html;
  } else if (dia.tipo === "descanso" || dia.tipo === "festivo" || !dia.sesiones.length) {
    const nd = proximoDiaConSesiones(dia.fecha);
    html += "<p class='muted'>" + (dia.tipo === "descanso" ? "Domingo de descanso. Recupera fuerzas y vuelve con ganas." : (dia.tipo === "festivo" ? "Día festivo: no hay sesión programada." : "Este día no tiene sesiones.")) + "</p>";
    if (nd) html += "<div class='aviso aviso-azul' style='margin-top:12px'><span class='aviso-ico'>➡️</span><div>Próxima sesión: <strong>" + esc(capitalizar(fechaLarga(nd.fecha))) + "</strong> · " + esc(nd.titulos.join(" · ")) + " <button class='btn btn-pequeno btn-sec' onclick=\"abrirModalDia('" + nd.fecha + "')\">Ver</button></div></div>";
  } else {
    html += dia.sesiones.map(s => htmlSesion(s, dia)).join("");
    if (e === "pendiente" && dia.sesiones.length > 1) {
      html += "<div class='aviso aviso-azul' style='margin-top:12px'><span class='aviso-ico'>💡</span><div>Para poner el día en verde ✓ completa todas las sesiones: la principal (estudiar + mini test) y la práctica diaria.</div></div>";
    }
    if (e === "hecho") {
      html += "<div class='aviso aviso-verde' style='margin-top:12px'><span class='aviso-ico'>🎉</span><div>¡Día completado! Todas las sesiones de este día están hechas.</div></div>";
    }
    if (esHoy) html += "<div class='fila' style='margin-top:14px'><button class='btn btn-sec' onclick=\"cerrarModal();irA('hoy')\">Ir a la vista de Hoy</button></div>";
  }
  abrirModal(capitalizar(fechaLarga(dia.fecha)), html, "640px");
}
