// Datos oficiales de la convocatoria · Auxiliar Administrativo Ayuntamiento de Guadarrama (OEP 2026)
// Fuentes: BOE-A-2026-23718 (12/11/2026), BOCM n.º 255 (26/10/2026) y corrección BOCM n.º 267 (06/11/2026),
// bases publicadas en la web del Ayuntamiento.
const CONVOCATORIA = {
  titulo: "Auxiliar Administrativo/a — Ayuntamiento de Guadarrama",
  lugar: "Guadarrama (Madrid)",
  plazas: 17,
  plazasLibres: 13,
  plazasDiscapacidad: 4,
  subgrupo: "C2",
  escala: "Administración General · subescala Auxiliar · clase Auxiliar",
  sistema: "Oposición libre (sin fase de méritos)",
  titulacion: "Graduado en ESO o equivalente (nivel C2)",
  tasa: "30 € (12 € o 18 € con bonificaciones)",
  oep: "Oferta de Empleo Público 2026 (aprobada por Junta de Gobierno Local de 11/09/2026)",
  inicioPlazo: "13/11/2026",
  finPlazo: "02/12/2026",
  estado: "Plazo de solicitudes cerrado. Pendiente de lista de admitidos y fecha de examen.",
  actualizado: "20/12/2026",

  // Fecha oficial del examen (formato "AAAA-MM-DD"). La automatización diaria la escribe aquí
  // en cuanto se publique y la web la aplica sola al abrirse (sin tocar nada en Ajustes).
  fechaExamen: null,
  fechaExamenFuente: "",
  fechaExamenActualizada: "",

  // Fechas orientativas: si cambia algo, actualiza aquí.
  hitos: [
    { fecha: "24/09/2026", texto: "Oferta de Empleo Público 2026 publicada en el BOCM", hecho: true, enlace: "https://www.guadarrama.es/docs/anuncios/OEP%202026.pdf" },
    { fecha: "26/10/2026", texto: "Bases de las 17 plazas publicadas en el BOCM n.º 255", hecho: true, enlace: "https://www.bocm.es/bocm-20261026-85" },
    { fecha: "06/11/2026", texto: "Corrección de errores en el BOCM n.º 267: el sistema es «oposición libre»", hecho: true, enlace: "https://www.bocm.es/bocm-20261106-74" },
    { fecha: "12/11/2026", texto: "Anuncio de la convocatoria en el BOE n.º 282 (BOE-A-2026-23718)", hecho: true, enlace: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23718" },
    { fecha: "13/11/2026", texto: "Apertura del plazo de presentación de solicitudes", hecho: true },
    { fecha: "02/12/2026", texto: "Fin del plazo de presentación de solicitudes", hecho: true },
    { fecha: "Pendiente", texto: "Lista provisional de admitidos y excluidos (la publica el Ayuntamiento)", hecho: false },
    { fecha: "Pendiente", texto: "Lista definitiva de admitidos, tribunal y fecha del examen", hecho: false },
    { fecha: "Pendiente", texto: "1.º y 2.º ejercicio (psicotécnico + ortografía, mismo día)", hecho: false },
    { fecha: "Pendiente", texto: "3.º y 4.º ejercicio (ofimática + temario jurídico)", hecho: false }
  ],

  // Los cuatro ejercicios eliminatorios, según las bases.
  pruebas: [
    {
      n: 1, nombre: "Psicotécnico", icono: "🧠", tipo: "Test de aptitudes",
      descripcion: "50 preguntas tipo test de aptitudes administrativas, numéricas o verbales (+5 de reserva).",
      tiempo: "Máximo 50 minutos",
      puntos: "APTO / NO APTO",
      minimo: "25 aciertos",
      baremo: "Sin penalización: se cuenta el número de aciertos."
    },
    {
      n: 2, nombre: "Ortografía", icono: "✍️", tipo: "Test + corrección de texto",
      descripcion: "Parte a: 20 preguntas con 3 respuestas. Parte b: corregir a mano un texto con 20 faltas.",
      tiempo: "45 minutos (ambas partes)",
      puntos: "Hasta 20 puntos (10 + 10)",
      minimo: "5 puntos en cada parte",
      baremo: "Test: acierto +0,50 · error −0,10 · en blanco −0,05. Texto: cada falta no corregida resta 0,75."
    },
    {
      n: 3, nombre: "Bloque II · Informática y ofimática", icono: "💻", tipo: "Test de 30 preguntas",
      descripcion: "30 preguntas con 3 opciones sobre los temas 31 a 38 (informática, Windows, Word, Excel, Access, Outlook e Internet).",
      tiempo: "30 minutos (aprox.)",
      puntos: "Hasta 30 puntos",
      minimo: "15 puntos",
      baremo: "Acierto +1,00 · error −0,25 · en blanco −0,10."
    },
    {
      n: 4, nombre: "Bloque I · Temario jurídico", icono: "⚖️", tipo: "Test de 80 preguntas",
      descripcion: "80 preguntas con 3 opciones sobre los temas 1 a 30 (+5 de reserva).",
      tiempo: "80 minutos",
      puntos: "Hasta 50 puntos",
      minimo: "25 puntos",
      baremo: "Acierto +0,625 · error −0,20 · en blanco −0,05."
    }
  ],
  notasExamen: [
    "Los cuatro ejercicios son obligatorios y eliminatorios: si no superas uno, no pasas al siguiente.",
    "El 1.º y el 2.º ejercicio se realizan el mismo día, en llamamiento único.",
    "En los tests del temario y de ortografía las preguntas en blanco también restan.",
    "La nota final suma los cuatro ejercicios (hasta 100 puntos). En caso de empate decide la nota del 3.er ejercicio y después la del 2.º.",
    "Quien no obtenga plaza entra en la bolsa de empleo, por orden de puntuación."
  ],

  enlaces: [
    { nombre: "BOE-A-2026-23718 · Anuncio de la convocatoria", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23718", icono: "📰", nota: "BOE n.º 282, de 12 de noviembre de 2026" },
    { nombre: "Bases íntegras (PDF oficial del Ayuntamiento)", url: "https://www.guadarrama.es/docs/anuncios/1.1%20BASES%20AUX.%20ADMINISTRATIVO%20DEFINITIVAS%20V2-%20copia.pdf", icono: "📄", nota: "Documento con el temario (anexo I) y las pruebas" },
    { nombre: "Empleo y formación · Ayuntamiento de Guadarrama", url: "https://www.guadarrama.es/contents/index3.php?id=41", icono: "🏛️", nota: "Aquí saldrá la lista de admitidos y la fecha del examen" },
    { nombre: "Sede electrónica del Ayuntamiento", url: "https://ayuntamientodeguadarrama.sedelectronica.es/info.0", icono: "💻", nota: "Trámites y notificaciones" },
    { nombre: "BOCM n.º 255, de 26/10/2026", url: "https://www.bocm.es/bocm-20261026-85", icono: "📑", nota: "Publicación de las bases" },
    { nombre: "Temario completo en vence.es", url: "https://www.vence.es/auxiliar-administrativo-ayuntamiento-de-guadarrama/temario", icono: "📚", nota: "Los 38 temas con la legislación actualizada" },
    { nombre: "Tests por tema en vence.es", url: "https://www.vence.es/auxiliar-administrativo-ayuntamiento-de-guadarrama/test", icono: "✅", nota: "Práctica extra con preguntas de examen" }
  ],

  // Festivos de ámbito nacional y de la Comunidad de Madrid (2026-2028) que caen en día de estudio.
  // El Ayuntamiento de Guadarrama añade fiestas locales; puedes desactivar el salto en Ajustes.
  festivos: [
    "2026-12-25", "2027-01-01", "2027-01-06", "2027-03-19", "2027-03-25", "2027-03-26",
    "2027-05-01", "2027-07-25", "2027-08-15", "2027-10-12", "2027-11-01",
    "2027-12-06", "2027-12-08", "2027-12-25",
    "2028-01-01", "2028-01-06", "2028-03-19", "2028-04-13", "2028-04-14",
    "2028-05-01", "2028-05-02", "2028-07-25", "2028-08-15"
  ]
};
