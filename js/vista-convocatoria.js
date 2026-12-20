// ============================================================
// Vista Convocatoria · datos oficiales, pruebas, hitos y enlaces
// ============================================================

VISTAS.convocatoria = function () {
  const c = CONVOCATORIA;
  const a = estado.ajustes;
  let html = "<div class='tarjeta tarjeta-pad'>" +
    "<div class='fila envuelve' style='justify-content:space-between'><div><div class='mini muted' style='font-weight:700;text-transform:uppercase;letter-spacing:.06em'>Convocatoria oficial · OEP 2026</div><h2 style='font-size:22px;margin-top:4px'>" + esc(c.titulo) + "</h2><p class='muted pequena' style='margin-top:4px'>" + esc(c.lugar) + " · " + esc(c.escala) + "</p></div>" +
    "<span class='badge badge-azul'>Actualizado: " + esc(c.actualizado) + "</span></div>" +
    "<p style='margin-top:12px;font-size:14.5px'>" + esc(c.estado) + "</p>" +
    (c.fechaExamen
      ? "<div class='aviso aviso-verde' style='margin-top:12px'><span class='aviso-ico'>📅</span><div><strong>Fecha oficial del examen: " + esc(capitalizar(fechaLarga(c.fechaExamen))) + "</strong>. " +
        (a.fechaExamenOficial === c.fechaExamen ? "Ya está aplicada a tu plan y el calendario se ha recalculado." : "Se aplicará automáticamente a tu plan al abrir la web.") +
        (c.fechaExamenFuente ? " <a href='" + esc(c.fechaExamenFuente) + "' target='_blank' rel='noopener'>Ver publicación oficial ↗</a>" : "") +
        " <a href='#/calendario'>Ver calendario</a></div></div>"
      : (a.fechaExamen
        ? "<div class='aviso aviso-verde' style='margin-top:12px'><span class='aviso-ico'>📅</span><div>Fecha de examen introducida en tu plan: <strong>" + esc(capitalizar(fechaLarga(a.fechaExamen))) + "</strong>. <a href='#/ajustes'>Cambiar en Ajustes</a></div></div>"
        : "<div class='aviso aviso-ambar' style='margin-top:12px'><span class='aviso-ico'>📅</span><div><strong>Aún no hay fecha de examen publicada.</strong> En cuanto el Ayuntamiento la publique, esta web la aplicará automáticamente y recalculará tu plan. También puedes introducirla a mano: <button class='btn btn-pequeno btn-ambar' onclick='abrirModalFechaExamen()'>Introducir fecha de examen</button></div></div>")) +
  "</div>";

  html += "<div class='seccion-titulo'><h2>Datos de la convocatoria</h2><span class='sub'>BOE-A-2026-23718 · BOCM n.º 255 (corregido en n.º 267)</span></div>";
  html += "<div class='dato-grid'>" +
    "<div class='dato'><strong>" + c.plazas + "</strong><span>plazas (" + c.plazasLibres + " libres + " + c.plazasDiscapacidad + " discapacidad)</span></div>" +
    "<div class='dato'><strong>" + esc(c.subgrupo) + "</strong><span>subgrupo · " + esc(c.escala) + "</span></div>" +
    "<div class='dato'><strong>" + esc(c.sistema) + "</strong><span>sistema selectivo</span></div>" +
    "<div class='dato'><strong>ESO</strong><span>titulación: " + esc(c.titulacion) + "</span></div>" +
    "<div class='dato'><strong>" + esc(c.tasa) + "</strong><span>tasa de examen</span></div>" +
    "<div class='dato'><strong>" + esc(c.finPlazo) + "</strong><span>fin del plazo de solicitudes (cerrado)</span></div>" +
  "</div>";

  html += "<div class='seccion-titulo'><h2>Las 4 pruebas eliminatorias</h2><span class='sub'>Hasta 100 puntos en total · si no superas una, no pasas a la siguiente</span></div>";
  html += "<div class='modo-grid'>";
  c.pruebas.forEach(p => {
    html += "<div class='modo-caja'>" +
      "<span class='ico'>" + p.icono + "</span>" +
      "<h3>" + p.n + ". " + esc(p.nombre) + "</h3>" +
      "<div class='mini muted' style='font-weight:700'>" + esc(p.tipo) + "</div>" +
      "<p>" + esc(p.descripcion) + "</p>" +
      "<div class='pie'><span class='badge badge-azul'>⏱ " + esc(p.tiempo) + "</span><span class='badge badge-ambar'>" + esc(p.puntos) + "</span><span class='badge badge-verde'>" + esc(p.minimo) + "</span></div>" +
      "<p class='mini muted' style='margin-top:2px'>" + esc(p.baremo) + "</p>" +
    "</div>";
  });
  html += "</div>";

  html += "<div class='aviso aviso-azul'><span class='aviso-ico'>📌</span><div><strong>Importante:</strong></div></div>";
  html += "<div class='tarjeta tarjeta-pad' style='margin-top:-8px'><ul class='claves' style='margin:0'>" + c.notasExamen.map(n => "<li>" + esc(n) + "</li>").join("") + "</ul></div>";

  html += "<div class='seccion-titulo'><h2>Calendario de la convocatoria</h2><span class='sub'>Lo que ya ha pasado y lo que queda por publicar</span></div>";
  html += "<div class='tarjeta tarjeta-pad'><ul class='linea-tiempo'>" +
    c.hitos.map(h => "<li><span class='hecho-ico'>" + (h.hecho ? "✓" : "○") + "</span><span class='fecha'>" + esc(h.fecha) + "</span><span class='que'>" + (h.enlace ? "<a href='" + esc(h.enlace) + "' target='_blank' rel='noopener'>" + esc(h.texto) + " ↗</a>" : esc(h.texto)) + "</span></li>").join("") +
  "</ul></div>";

  html += "<div class='seccion-titulo'><h2>Enlaces oficiales</h2><span class='sub'>Consulta siempre la fuente original</span></div>";
  html += "<div class='enlaces-oficiales'>" +
    c.enlaces.map(e => "<a class='enlace-oficial' href='" + esc(e.url) + "' target='_blank' rel='noopener'><span class='ico'>" + e.icono + "</span><span><strong>" + esc(e.nombre) + " ↗</strong><small>" + esc(e.nota) + "</small></span></a>").join("") +
  "</div>";

  html += "<div class='aviso aviso-ambar'><span class='aviso-ico'>🔔</span><div><strong>¿Y cuando publiquen la lista de admitidos y la fecha?</strong> La lista provisional y definitiva de admitidos, el tribunal y la fecha del examen se publican en la web del Ayuntamiento (sección Empleo y formación) y en el tablón de anuncios. La vigilancia automática revisa esas fuentes a diario: en cuanto salga la fecha, se escribe en esta web y tu plan la aplica solo (te avisará y te dirá si necesitas más horas al día). Si tienes prisa, también puedes introducirla con el botón <strong>«Fecha examen»</strong> de arriba.</div></div>";
  return html;
};
