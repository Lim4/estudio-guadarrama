// ============================================================
// Vista Temario · los 38 temas, su progreso y el detalle con claves
// ============================================================

function estadoTemaVisual(temaId) {
  const t = buscarTema(temaId);
  const hechas = t.partes.filter(p => dosisHecha(estado, t.id, p.id)).length;
  if (hechas === t.partes.length) return { estado: "hecho", hechas: hechas, total: t.partes.length };
  if (hechas > 0) return { estado: "curso", hechas: hechas, total: t.partes.length };
  return { estado: "pendiente", hechas: 0, total: t.partes.length };
}

function htmlFilaTema(t) {
  const v = estadoTemaVisual(t.id);
  const pct = Math.round((v.hechas / v.total) * 100);
  const badge = v.estado === "hecho" ? "<span class='badge badge-verde'>✓ Completo</span>"
    : (v.estado === "curso" ? "<span class='badge badge-ambar'>" + v.hechas + "/" + v.total + " partes</span>"
    : "<span class='badge'>Pendiente</span>");
  return "<button class='tema-fila' data-estado='" + v.estado + "' onclick='abrirModalTema(" + t.id + ")'>" +
    "<span class='tema-num'>" + (v.estado === "hecho" ? "✓" : t.id) + "</span>" +
    "<span class='tema-info'><strong>Tema " + t.id + " · " + esc(t.corto) + "</strong><span>" + esc(t.leyes || "") + "</span></span>" +
    "<span class='tema-der'><span class='tema-mini-barra'><span class='barra'><i style='width:" + pct + "%'></i></span></span>" + badge + "</span>" +
  "</button>";
}

VISTAS.temario = function () {
  const b1 = TEMAS.filter(t => t.bloque === 1), b2 = TEMAS.filter(t => t.bloque === 2);
  const completos = TEMAS.filter(t => estadoTemaVisual(t.id).estado === "hecho").length;
  let totalPartes = 0, hechasPartes = 0;
  TEMAS.forEach(t => t.partes.forEach(p => { totalPartes++; if (dosisHecha(estado, t.id, p.id)) hechasPartes++; }));
  let html = "<div class='tarjeta tarjeta-pad' style='margin-bottom:6px'>" +
    "<div class='fila-entre envuelve'><div><h2 style='font-size:20px'>Temario oficial · 38 temas</h2><p class='muted pequena' style='margin-top:4px'>Sigue el programa oficial de la convocatoria (Anexo I de las bases), con los artículos contrastados con los textos consolidados del BOE. Las partes se marcan como hechas al completar la sesión de estudio + mini test en tu calendario.</p></div>" +
    "<div style='text-align:right'><strong style='font-size:22px'>" + completos + "/38</strong><div class='mini muted'>temas completos</div><div class='mini muted'>" + hechasPartes + "/" + totalPartes + " partes estudiadas</div></div></div>" +
    "<div class='barra' style='margin-top:12px'><i style='width:" + Math.round((completos / 38) * 100) + "%'></i></div>" +
    "</div>";

  html += "<div class='bloque-cab'><span class='num'>⚖️</span><div><h2>Bloque I · Temario jurídico (temas 1 a 30)</h2><p>Parte del 4.º ejercicio: 80 preguntas · 80 minutos · máximo 50 puntos · mínimo 25. Acierto +0,625 · error −0,20 · blanco −0,05.</p></div></div>";
  html += "<div class='temas-lista'>" + b1.map(htmlFilaTema).join("") + "</div>";

  html += "<div class='bloque-cab'><span class='num'>💻</span><div><h2>Bloque II · Informática y ofimática (temas 31 a 38)</h2><p>3.er ejercicio: 30 preguntas · 30 minutos · máximo 30 puntos · mínimo 15. Acierto +1,00 · error −0,25 · blanco −0,10. En el plan se estudia los sábados.</p></div></div>";
  html += "<div class='temas-lista'>" + b2.map(htmlFilaTema).join("") + "</div>";
  return html;
};

function abrirModalTema(id) {
  const t = buscarTema(id); if (!t) return;
  const v = estadoTemaVisual(id);
  let html = "<div class='tema-detalle-cab'><div class='tema-detalle-num'>" + t.id + "</div><div><strong style='font-size:17px;display:block'>" + esc(t.titulo) + "</strong>" +
    "<span class='badge " + (t.bloque === 1 ? "badge-verde" : "badge-azul") + "' style='margin-top:6px'>Bloque " + (t.bloque === 1 ? "I · Jurídico" : "II · Ofimática") + "</span> " +
    "<span class='badge'>" + esc(t.leyes || "") + "</span></div></div>" +
    "<p class='muted' style='margin-top:8px;font-size:14px'>" + esc(t.resumen || "") + "</p>";
  if (t.claves && t.claves.length) {
    html += "<h4 style='margin:16px 0 8px;font-size:14px'>🔑 Claves que debes recordar</h4><ul class='claves'>" + t.claves.map(c => "<li>" + esc(c) + "</li>").join("") + "</ul>";
  }
  html += "<h4 style='margin:16px 0 4px;font-size:14px'>📚 Partes de estudio (" + v.hechas + "/" + v.total + " hechas)</h4><div class='partes-lista'>";
  html += t.partes.map(p => {
    const hecha = dosisHecha(estado, id, p.id);
    return "<div class='parte-fila" + (hecha ? " hecha" : "") + "'><span class='parte-check'>✓</span><div><strong>Parte " + etiquetaParte(p.id) + ": " + esc(p.titulo) + "</strong>" + (p.estudiar ? "<span class='parte-estudiar'>📖 Estudia: <strong>" + esc(p.estudiar) + "</strong></span>" : "") + "<span>" + esc(p.detalle || "") + "</span></div></div>";
  }).join("");
  html += "</div>";
  html += "<p class='mini muted' style='margin-top:8px'>Las partes se marcan solas al completar la sesión de estudio y su mini test en el calendario. Si quieres practicar por tu cuenta, usa estos botones:</p>";
  html += "<div class='fila envuelve' style='margin-top:14px'>" +
    "<button class='btn btn-pequeno' onclick='cerrarModal();lanzarTestTema(" + id + ",\"tema\")'>📝 Test completo del tema</button>" +
    "<button class='btn btn-pequeno btn-sec' onclick='cerrarModal();lanzarTestTema(" + id + ",\"esenciales\")'>⚡ Mini test esencial</button>" +
    "<a class='btn btn-pequeno btn-sec' href='" + esc(t.enlaceVence) + "' target='_blank' rel='noopener'>Abrir en vence.es ↗</a>" +
    "<button class='btn btn-pequeno btn-sec' onclick='cerrarModal()'>Cerrar</button>" +
  "</div>";
  abrirModal("Tema " + t.id + " · " + t.corto, html, "680px");
}
