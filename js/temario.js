// Temario oficial · 38 temas (Bloque I: 1-30 jurídico · Bloque II: 31-38 informática y ofimática)
// Estructura por partes = dosis de estudio. Cada parte es una sesión de estudio con su mini test.
// Programa oficial: bases de la convocatoria (Anexo I), contrastado artículo a artículo con los textos consolidados del BOE.
// Tema 1: el usuario ya estudió los arts. 1-63 (partes 1a y 1b marcadas como hechas).
// El art. 64 (refrendo) se repasa en la parte 1c, que es la sesión de hoy (20/12/2026).
const VENCE_BASE = "https://www.vence.es/auxiliar-administrativo-ayuntamiento-de-guadarrama/temario/tema-";

const TEMAS = [
  // ============ BLOQUE I ============
  {
    id: 1, bloque: 1, corto: "La Constitución Española de 1978",
    titulo: "La Constitución española de 1978: principios generales, derechos y deberes fundamentales, libertades públicas, la Corona y las Cortes Generales",
    leyes: "Constitución Española (arts. 1-53, 55-96 y 166-169)",
    resumen: "Título Preliminar, Título I (derechos y deberes), Título II (la Corona), Título III (las Cortes Generales) y Título X (reforma constitucional).",
    partes: [
      { id: "1a", estudiar: "de los artículos 1 al 53 y 55 de la Constitución Española", titulo: "Título Preliminar y derechos fundamentales (arts. 1-53 y 55)", detalle: "Título Preliminar (arts. 1-9) · Título I: de los españoles y extranjeros, derechos y libertades, principios rectores y garantías (arts. 10-53) · suspensión de los derechos y libertades (art. 55).", hecha: true },
      { id: "1b", estudiar: "del artículo 56 al 63 de la Constitución Española", titulo: "La Corona (I): arts. 56-63", detalle: "El Rey como Jefe del Estado (art. 56), sucesión y regencia (57-59), tutela (60), proclamación y juramento (61) y funciones (62-63).", hecha: true },
      { id: "1c", estudiar: "del artículo 64 al 96 y del 166 al 169 de la Constitución Española", titulo: "La Corona (fin), las Cortes Generales y la reforma constitucional (arts. 64-96 y 166-169)", detalle: "El refrendo (art. 64) · Casa Real (65) · Cortes Generales: Congreso y Senado (66-80) · leyes y normas (81-86) · tratados (87-96) · reforma constitucional (166-169).", hecha: false }
    ],
    claves: [
      "El Rey no es responsable (art. 56.3). Art. 64: los actos del Rey serán refrendados por el Presidente del Gobierno y, en su caso, por los Ministros competentes; la propuesta de disolución y convocatoria de elecciones y el nombramiento del Presidente del Gobierno se refrendan por el Presidente del Congreso.",
      "Cortes Generales: representan al pueblo, ejercen la potestad legislativa, aprueban los presupuestos y controlan al Gobierno (art. 66).",
      "Congreso de los Diputados: entre 300 y 400 diputados, elegidos por sufragio universal, libre, igual, directo y secreto (art. 68.1). Senado: cuatro senadores por provincia peninsular (art. 69.2).",
      "Decreto-ley (art. 86): el Gobierno solo puede dictarlo en caso de urgente necesidad y debe someterlo a debate y votación del Congreso en el plazo de 30 días.",
      "Reforma constitucional (arts. 166-169): la iniciativa corresponde al Gobierno, al Congreso, al Senado y a las Asambleas Legislativas de las Comunidades Autónomas (art. 166). El procedimiento agravado del art. 168 (revisión total o que afecte al Título Preliminar, al Capítulo II, Sección 1.ª del Título I o al Título II) exige mayoría de 2/3 de cada Cámara, disolución de las Cortes y referéndum; no puede iniciarse en tiempo de guerra o de estado de excepción o sitio (art. 169).",
      "Repaso de la parte A: valores superiores: libertad, justicia, igualdad y pluralismo político (art. 1.1). Forma política: Monarquía parlamentaria.",
      "Repaso de la parte A: los derechos de la Sección 1.ª del Capítulo II (arts. 15-29) + art. 14 tienen tutela preferente y sumaria y recurso de amparo (art. 53)."
    ]
  },
  {
    id: 2, bloque: 1, corto: "El Poder Ejecutivo: Gobierno y Administración",
    titulo: "El Poder Ejecutivo: composición y funciones. El Gobierno y la Administración",
    leyes: "CE arts. 97-102, 104 y 106-107 · Ley 50/1997 del Gobierno (arts. 1-6)",
    resumen: "Composición, funciones y nombramiento del Gobierno; el Consejo de Ministros, las Comisiones Delegadas y las instituciones del Ejecutivo.",
    partes: [
      { id: "2a", estudiar: "de los artículos 97 al 102 de la Constitución Española y del 1 al 6 de la Ley 50/1997", titulo: "El Gobierno: composición, funciones y nombramiento", detalle: "CE arts. 97-102 · Ley 50/1997 arts. 1-6: el Gobierno, el Presidente, los Vicepresidentes, los Ministros, el Consejo de Ministros y las Comisiones Delegadas · nombramiento, cese y funciones." },
      { id: "2b", estudiar: "de los artículos 104, 106 y 107 de la Constitución Española", titulo: "Fuerzas y Cuerpos de Seguridad, control judicial y Consejo de Estado", detalle: "CE art. 104: Fuerzas y Cuerpos de Seguridad bajo la dependencia del Gobierno · art. 106: control de la potestad reglamentaria y de la legalidad de la actuación administrativa y responsabilidad patrimonial · art. 107: el Consejo de Estado, supremo órgano consultivo del Gobierno." }
    ],
    claves: [
      "El Gobierno se compone del Presidente, de los Vicepresidentes en su caso, y de los Ministros (art. 98.1 CE; art. 1.2 Ley 50/1997). Se reúne en Consejo de Ministros y en Comisiones Delegadas del Gobierno.",
      "El Presidente del Gobierno es nombrado por el Rey, previa propuesta del Congreso y con el refrendo del Presidente del Congreso (art. 99 CE).",
      "El Gobierno dirige la política interior y exterior, la Administración civil y militar y la defensa del Estado; ejerce la función ejecutiva y la potestad reglamentaria (art. 97 CE).",
      "El Consejo de Ministros (art. 5 Ley 50/1997) aprueba los proyectos de ley, el Proyecto de Ley de Presupuestos Generales del Estado, los Reales Decretos-leyes y los Reales Decretos Legislativos y los Tratados internacionales, entre otras funciones.",
      "Las Fuerzas y Cuerpos de Seguridad dependen del Gobierno y tienen como misión proteger el libre ejercicio de los derechos y libertades y garantizar la seguridad ciudadana (art. 104 CE). El Consejo de Estado es el supremo órgano consultivo del Gobierno (art. 107 CE)."
    ]
  },
  {
    id: 3, bloque: 1, corto: "Poder Judicial, Tribunal Constitucional y Defensor del Pueblo",
    titulo: "El Poder Judicial. Regulación constitucional de la Justicia. El Tribunal Constitucional. El Defensor del Pueblo",
    leyes: "CE arts. 54, 117-127 y 159-165 · LO 6/1985 (LOPJ, arts. 1-20) · LO 2/1979 (LOTC, arts. 1-26) · LO 3/1981 (Defensor del Pueblo, arts. 1-37)",
    resumen: "Organización y garantías de la Justicia, el máximo intérprete de la Constitución y el alto comisionado de las Cortes.",
    partes: [
      { id: "3a", estudiar: "de los artículos 117 al 127 de la Constitución Española y del 1 al 20 de la LOPJ 6/1985", titulo: "El Poder Judicial: organización y estatuto de los jueces", detalle: "CE Título VI (arts. 117-127): independencia, inamovilidad, unidad jurisdiccional, Ministerio Fiscal · LOPJ 6/1985 arts. 1-20: la jurisdicción y su ejercicio, potestad jurisdiccional y órganos jurisdiccionales." },
      { id: "3b", estudiar: "de los artículos 159 al 165 y del artículo 54 de la Constitución Española, de la LOTC 2/1979 (arts. 1-26) y de la LO 3/1981 (arts. 1-37)", titulo: "El Tribunal Constitucional y el Defensor del Pueblo", detalle: "CE Título IX (arts. 159-165) · LOTC 2/1979 arts. 1-26: composición (12 magistrados), funciones y competencias · CE art. 54 y LO 3/1981 arts. 1-37: el Defensor del Pueblo." }
    ],
    claves: [
      "La justicia emana del pueblo y se administra en nombre del Rey por Jueces y Magistrados independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley (art. 117.1 CE).",
      "El Tribunal Constitucional se compone de 12 miembros nombrados por el Rey: 4 por el Congreso, 4 por el Senado, 2 por el Gobierno y 2 por el CGPJ; por un período de 9 años (art. 159 CE).",
      "El Tribunal Constitucional es el intérprete supremo de la Constitución (art. 1 LOTC) y conoce del recurso de inconstitucionalidad, de la cuestión de inconstitucionalidad, del recurso de amparo y de los conflictos de competencias (arts. 161-163 CE; arts. 2 y 27 y ss. LOTC).",
      "El Defensor del Pueblo es alto comisionado de las Cortes Generales, designado por mayoría de 3/5 de cada Cámara, para la defensa de los derechos del Título I (art. 54 CE); supervisa la actividad de las Administraciones Públicas (LO 3/1981)."
    ]
  },
  {
    id: 4, bloque: 1, corto: "Organización territorial y Estatuto de la Comunidad de Madrid",
    titulo: "La organización territorial del Estado. Las Comunidades Autónomas. El Estatuto de Autonomía de la Comunidad de Madrid. Asamblea y Gobierno Regional",
    leyes: "CE arts. 137-139 y 143-158 · LO 3/1983 (Estatuto de Autonomía de la Comunidad de Madrid, arts. 1-64)",
    resumen: "El Estado de las Autonomías (principios, competencias y organización) y las instituciones de la Comunidad de Madrid.",
    partes: [
      { id: "4a", estudiar: "de los artículos 137 al 139 y del 143 al 158 de la Constitución Española", titulo: "El Estado de las Autonomías: principios y competencias", detalle: "CE arts. 137-139: organización territorial, autonomía, solidaridad e igualdad · arts. 143-158: iniciativa autonómica, Estatutos, competencias exclusivas, compartidas y concurrentes (148-150), coordinación, control y conflictos (150-155), Hacienda autonómica y solidaridad (156-158)." },
      { id: "4b", estudiar: "de la LO 3/1983 (Estatuto de Autonomía de la Comunidad de Madrid, arts. 1-64)", titulo: "El Estatuto de Autonomía de la Comunidad de Madrid", detalle: "LO 3/1983 (arts. 1-64): territorio, competencias, organización institucional (Asamblea, Consejo de Gobierno, Presidente) y reforma del Estatuto." }
    ],
    claves: [
      "El Estado se organiza territorialmente en municipios, provincias y Comunidades Autónomas (art. 137 CE); las Comunidades Autónomas se rigen por sus Estatutos (art. 147 CE).",
      "La Asamblea de Madrid se compone de un Diputado por cada 50.000 habitantes o fracción superior a 25.000 (art. 10.2 EA-MAD), elegidos por sufragio universal, libre, igual, directo y secreto durante cuatro años.",
      "La Comunidad de Madrid asume competencias exclusivas (art. 26 EA-MAD), compartidas y ejecutivas conforme al Estatuto (LO 3/1983) y a la Constitución.",
      "El Estatuto de Autonomía de la Comunidad de Madrid fue aprobado por la LO 3/1983, de 25 de febrero; su reforma se tramita conforme al propio Estatuto y a la Constitución."
    ]
  },
  {
    id: 5, bloque: 1, corto: "Principios de actuación y funcionamiento del sector público",
    titulo: "Principios generales de actuación y funcionamiento del sector público. Los principios de actuación de la Administración Pública. Jerarquía, eficacia, descentralización, desconcentración y coordinación",
    leyes: "Ley 40/2015 (LRJSP, arts. 1-4) · CE art. 103",
    resumen: "Principios generales de actuación y de intervención de las Administraciones Públicas y principios constitucionales de la Administración.",
    partes: [
      { id: "5a", estudiar: "de los artículos 1 al 4 de la Ley 40/2015 (LRJSP)", titulo: "Principios generales de actuación y funcionamiento del sector público", detalle: "Ley 40/2015 arts. 1-4: objeto y ámbito subjetivo · principios generales de actuación (art. 3) · principios de intervención y facultades de comprobación e inspección (art. 4)." },
      { id: "5b", estudiar: "del artículo 103 de la Constitución Española y de los artículos 3 y 4 de la Ley 40/2015 (LRJSP)", titulo: "Los principios de la Administración Pública (CE art. 103) y su desarrollo", detalle: "CE art. 103: objetividad, eficacia, jerarquía, descentralización, desconcentración y coordinación, sometimiento pleno a la ley y al Derecho · LRJSP arts. 3 y 4: principios generales y de intervención." }
    ],
    claves: [
      "Principios generales de actuación (art. 3 LRJSP): servicio efectivo a los ciudadanos; objetividad, transparencia y servicio; jerarquía; descentralización; desconcentración; coordinación; eficacia; economía y eficiencia del gasto; simplicidad; participación; y sometimiento a la ley.",
      "Principios de intervención (art. 4 LRJSP): proporcionalidad y las facultades de comprobación, verificación, investigación e inspección.",
      "La Administración Pública sirve con objetividad a los intereses generales y actúa con sometimiento pleno a la ley y al Derecho (art. 103.1 CE), con eficacia, jerarquía, descentralización, desconcentración y coordinación.",
      "La LRJSP regula el régimen jurídico de las Administraciones Públicas y del sector público institucional (arts. 1-2)."
    ]
  },
  {
    id: 6, bloque: 1, corto: "Las fuentes del derecho público: ley y reglamento",
    titulo: "Las fuentes del derecho público. La Ley y sus clases. El reglamento: sus clases. Otras fuentes de derecho administrativo",
    leyes: "CE arts. 81-96 · Ley 39/2015 (LPACAP, arts. 127-132) · Ley 50/1997 (arts. 22-28) · Código Civil (arts. 1-2)",
    resumen: "La Constitución, la ley y las normas con rango de ley, el reglamento, la potestad reglamentaria y los principios de buena regulación.",
    partes: [
      { id: "6a", estudiar: "de los artículos 81 al 96 de la Constitución Española", titulo: "La Constitución, la ley y las normas con rango de ley", detalle: "CE arts. 81-86: leyes orgánicas (mayoría absoluta del Congreso) · leyes ordinarias · Decretos-leyes (30 días al Congreso) · Decretos legislativos: leyes de bases y textos refundidos · arts. 87-96: iniciativa legislativa, tratados internacionales y demás fuentes." },
      { id: "6b", estudiar: "de los artículos 127 al 132 de la Ley 39/2015 (LPACAP), del 22 al 28 de la Ley 50/1997 y de los artículos 1 y 2 del Código Civil", titulo: "El reglamento, la potestad reglamentaria y otras fuentes", detalle: "LPACAP arts. 127-132: iniciativa legislativa y potestad reglamentaria (127) · potestad reglamentaria (128) · principios de buena regulación (129) · evaluación normativa (130) · publicidad de las normas (131) · planificación normativa (132) · Ley 50/1997 arts. 22-28: iniciativa legislativa y potestad reglamentaria del Gobierno, jerarquía de disposiciones, Plan Anual Normativo, procedimiento de elaboración, tramitación urgente e informe anual de evaluación · Código Civil arts. 1-2: fuentes del derecho y aplicación temporal." }
    ],
    claves: [
      "Ley orgánica: las relativas al desarrollo de los derechos fundamentales y libertades públicas, los Estatutos de Autonomía, el régimen electoral general y las demás previstas en la Constitución (art. 81 CE).",
      "Decreto-ley: disposiciones provisionales dictadas por el Gobierno en caso de extraordinaria y urgente necesidad; deben ser inmediatamente sometidas a debate y votación de totalidad en el Congreso en el plazo de 30 días (art. 86 CE).",
      "La potestad reglamentaria corresponde al Gobierno (art. 97 CE) y a los Ministros en las materias de su Departamento (art. 4.1.b Ley 50/1997); el reglamento es jerárquicamente inferior a la ley y no puede contradecirla.",
      "Principios de buena regulación (art. 129 LPACAP): necesidad, eficacia, proporcionalidad, seguridad jurídica, transparencia y eficiencia.",
      "Ley 50/1997: el art. 22 regula la iniciativa legislativa y la potestad reglamentaria del Gobierno; el art. 25, el Plan Anual Normativo; el art. 26, el procedimiento de elaboración de normas; el art. 27, la tramitación urgente; el art. 28, el informe anual de evaluación.",
      "Código Civil (arts. 1-2): las fuentes del ordenamiento jurídico español son la ley, la costumbre y los principios generales del derecho; carecerán de validez las disposiciones que contradigan otra de rango superior (art. 1.2); la jurisprudencia complementará el ordenamiento jurídico (art. 1.6)."
    ]
  },
  {
    id: 7, bloque: 1, corto: "El administrado: interesados, identificación y firma",
    titulo: "El administrado. Colaboración y participación de los ciudadanos en las funciones administrativas. La capacidad de obrar y concepto de interesado. Identificación y firma de los interesados en el procedimiento administrativo. El principio de audiencia al interesado",
    leyes: "Ley 39/2015 (LPACAP, arts. 3-12, 53, 82-83 y 133) · CE art. 105",
    resumen: "Capacidad de obrar, interesados, representación, identificación y firma, derechos del interesado, audiencia, información pública y participación ciudadana.",
    partes: [
      { id: "7a", estudiar: "de los artículos 3 al 12 de la Ley 39/2015 (LPACAP)", titulo: "Capacidad de obrar, interesados, representación, identificación y firma", detalle: "LPACAP arts. 3-12: capacidad de obrar · concepto de interesado · representación · registros electrónicos de apoderamientos · pluralidad de interesados y nuevos interesados · sistemas de identificación y firma · asistencia en el uso de medios electrónicos." },
      { id: "7b", estudiar: "de los artículos 53, 82, 83 y 133 de la Ley 39/2015 (LPACAP) y del artículo 105 de la Constitución Española", titulo: "Derechos del interesado, audiencia, información pública y participación", detalle: "LPACAP art. 53: derechos del interesado en el procedimiento administrativo · arts. 82-83: trámite de audiencia (10-15 días) e información pública (mínimo 20 días) · art. 133: participación ciudadana (consulta pública previa y audiencia) · CE art. 105: audiencia de los ciudadanos, acceso a archivos y registros y procedimiento administrativo." }
    ],
    claves: [
      "Tienen capacidad de obrar ante las Administraciones Públicas las personas físicas y jurídicas; también los menores de edad para el ejercicio de los derechos que la ley les reconozca y los grupos de afectados, uniones sin personalidad y patrimonios independientes (art. 3 LPACAP).",
      "El trámite de audiencia al interesado se confiere por un plazo no inferior a 10 días ni superior a 15 (art. 82.2 LPACAP).",
      "La información pública (art. 83 LPACAP) se anuncia en el diario oficial correspondiente para que cualquier persona pueda examinar el expediente y formular alegaciones durante un plazo mínimo de 20 días.",
      "La participación ciudadana en la elaboración de normas (art. 133 LPACAP): con carácter previo se sustancia una consulta pública previa (art. 133.1) y, cuando la norma afecte a los derechos e intereses legítimos de las personas, se publica el texto en el portal web para recabar aportaciones (art. 133.2).",
      "CE art. 105: la ley regulará la audiencia de los ciudadanos en la elaboración de disposiciones administrativas, el acceso a archivos y registros (salvo seguridad y defensa, investigación de delitos e intimidad) y el procedimiento de los actos administrativos.",
      "La representación de los interesados (art. 5 LPACAP) puede acreditarse por cualquier medio válido en Derecho; los registros electrónicos de apoderamientos (art. 6) permiten acreditar la representación ante todas las Administraciones Públicas. Los sistemas de identificación y firma se regulan en los arts. 9-11 y la asistencia en el uso de medios electrónicos en el art. 12."
    ]
  },
  {
    id: 8, bloque: 1, corto: "Actuación de las AAPP: términos, plazos y órganos",
    titulo: "La actividad de las Administraciones Públicas. Normas generales de actuación. Términos y plazos. Los órganos de las Administraciones Públicas. Competencia. Órganos colegiados. Abstención y recusación",
    leyes: "Ley 39/2015 (LPACAP, arts. 13-15, 17-23 y 28-33) · Ley 40/2015 (LRJSP, arts. 5-24)",
    resumen: "Derechos de las personas, normas de actuación, cómputo de plazos, órganos administrativos, competencia, órganos colegiados, abstención y recusación.",
    partes: [
      { id: "8a", estudiar: "de los artículos 13 al 15, 17 al 23 y 28 al 33 de la Ley 39/2015 (LPACAP)", titulo: "Normas de actuación, términos y plazos", detalle: "LPACAP arts. 13-15: derechos de las personas y actuación administrativa · arts. 17-23: obligación de resolver, suspensión, ampliación, silencio administrativo y falta de resolución expresa · arts. 28-33: documentos, cómputo de plazos, días hábiles, plazos en meses y años y tramitación de urgencia." },
      { id: "8b", estudiar: "de los artículos 5 al 24 de la Ley 40/2015 (LRJSP)", titulo: "Órganos administrativos, competencia, abstención y recusación", detalle: "LRJSP arts. 5-14: órganos administrativos · competencia · delegación, avocación, encomienda de gestión, delegación de firma, suplencia · arts. 15-18: órganos colegiados · arts. 19-22: régimen de la AGE · arts. 23-24: abstención y recusación." }
    ],
    claves: [
      "Los plazos en días son hábiles y se excluyen del cómputo los sábados, los domingos y los días declarados festivos (art. 30.2 LPACAP). Si el plazo se fija en meses o años, se cuenta de fecha a fecha y vence el mismo día del mes o año de vencimiento.",
      "Silencio administrativo: en los procedimientos de oficio, el silencio es desestimatorio salvo norma con rango de ley o de Derecho de la Unión Europea que establezca lo contrario (art. 25.1 LPACAP); en los iniciados a solicitud del interesado se entiende estimada la solicitud, salvo las excepciones del art. 24.1 LPACAP.",
      "La tramitación de urgencia (art. 33 LPACAP) reduce a la mitad los plazos del procedimiento ordinario, salvo los relativos a la presentación de solicitudes y recursos.",
      "La competencia (art. 8 LRJSP) es la atribución de potestades a un órgano administrativo y es irrenunciable: se ejerce por el órgano titular, por delegación (art. 9) o por avocación (art. 10).",
      "Abstención y recusación (arts. 23-24 LRJSP): si el recusado niega la causa de recusación, el superior competente resolverá en el plazo de 3 días (art. 24.4); en el día siguiente al de su comparecencia el recusado manifestará si se da o no la causa (art. 24.3); contra la resolución no cabe recurso (art. 24.5).",
      "Los órganos colegiados (arts. 15-18 LRJSP): el Presidente ostenta la representación del órgano, convoca las reuniones y vela por el cumplimiento de las normas; el Secretario extiende las actas y da fe de los acuerdos."
    ]
  },
  {
    id: 9, bloque: 1, corto: "El acto administrativo: requisitos, elementos y eficacia",
    titulo: "El acto administrativo. Concepto. Requisitos y elementos del acto administrativo. Eficacia de los actos",
    leyes: "Ley 39/2015 (LPACAP, arts. 34-46)",
    resumen: "Requisitos y elementos, motivación, forma, inderogabilidad singular, ejecutividad, eficacia, notificación y publicación de los actos.",
    partes: [
      { id: "9a", estudiar: "de los artículos 34 al 40 de la Ley 39/2015 (LPACAP)", titulo: "Requisitos, elementos y producción del acto", detalle: "LPACAP arts. 34-40: producción y contenido (34) · motivación (35) · forma (36) · inderogabilidad singular (37) · ejecutividad (38) · efectos (39) · notificación: práctica (40)." },
      { id: "9b", estudiar: "de los artículos 40 al 46 de la Ley 39/2015 (LPACAP)", titulo: "Eficacia, notificación y publicación", detalle: "LPACAP arts. 40-46: notificación: práctica y requisitos (40) · condiciones generales (41) · notificación en papel (42) · notificación por medios electrónicos (43) · notificación infructuosa (44) · publicación (45) · indicación de notificaciones y publicaciones (46)." }
    ],
    claves: [
      "Los actos administrativos se presumen válidos y producen efectos desde la fecha en que se dicten, salvo que en ellos se disponga otra cosa (art. 39.1 LPACAP).",
      "La eficacia del acto queda demorada cuando así lo exija el contenido del acto o esté supeditada a su notificación, publicación o aprobación posterior (art. 39.2 LPACAP).",
      "Toda notificación deberá ser cursada en el plazo de 10 días a partir de la fecha en que el acto haya sido dictado (art. 40.2 LPACAP).",
      "Los actos administrativos serán motivados, con sucinta referencia de hechos y fundamentos de derecho, en los casos del art. 35.1 LPACAP (actos que limitan derechos, resuelven recursos, se separan del criterio seguido en actuaciones precedentes, etc.).",
      "Inderogabilidad singular de los reglamentos (art. 37 LPACAP): las resoluciones administrativas de carácter particular no podrán vulnerar lo establecido en una disposición de carácter general, aunque aquéllas procedan de un órgano de igual o superior jerarquía al que dictó la disposición general.",
      "Notificación por medios electrónicos (art. 43 LPACAP): será obligatoria para los sujetos obligados a relacionarse electrónicamente con la Administración; se entiende rechazada transcurridos 10 días naturales desde la puesta a disposición sin acceder a su contenido.",
      "Notificación infructuosa (art. 44 LPACAP): cuando los interesados sean desconocidos, se ignore el lugar o el medio de la notificación o intentada ésta no se pudo practicar, se hará por medio de un anuncio publicado en el Boletín Oficial del Estado."
    ]
  },
  {
    id: 10, bloque: 1, corto: "Administración electrónica, registro y documento electrónico",
    titulo: "La Administración electrónica. Principios generales del procedimiento administrativo. Dimensión temporal del procedimiento. Recepción y registro de documentos. El Documento electrónico",
    leyes: "Ley 39/2015 (LPACAP, arts. 16 y 26-27) · Ley 40/2015 (LRJSP, arts. 38-46) · RD 203/2021 (arts. 1-4, 37-40, 46-50 y 53)",
    resumen: "Registros, documento y expediente electrónico, copias auténticas, archivo, sede electrónica, actuación automatizada y funcionamiento electrónico del sector público.",
    partes: [
      { id: "10a", estudiar: "de los artículos 16 y 26 al 27 de la Ley 39/2015 (LPACAP)", titulo: "Registros y documento electrónico", detalle: "LPACAP art. 16: registros y digitalización de documentos · arts. 26-27: documentos electrónicos y copias auténticas." },
      { id: "10b", estudiar: "de los artículos 38 al 46 de la Ley 40/2015 (LRJSP) y del RD 203/2021 (arts. 1-4, 37-40, 46-50 y 53)", titulo: "Sede electrónica, actuación automatizada y RD 203/2021", detalle: "LRJSP arts. 38-46: sede electrónica · portal de internet · identificación y firma de las AAPP · actuación administrativa automatizada · intercambio de datos en entornos cerrados · archivo electrónico · RD 203/2021 arts. 1-4 (disposiciones generales), 37-40 (registros), 46-50 (documento electrónico, copias y referencia temporal) y 53 (conservación y destrucción)." }
    ],
    claves: [
      "Los documentos presentados de manera presencial ante las Administraciones Públicas deberán ser digitalizados y los originales devueltos al interesado, salvo que la norma reguladora del procedimiento establezca otro criterio (art. 16.2 LPACAP).",
      "El registro electrónico general de cada Administración Pública permitirá la presentación de documentos todos los días del año durante las 24 horas (art. 16.4 LPACAP); el RD 203/2021 regula el Registro Electrónico General de la AGE (REGAGE), las oficinas de asistencia en materia de registros y la presentación de documentos.",
      "La copia auténtica tiene la misma validez y eficacia que el documento original (art. 27 LPACAP); las copias auténticas electrónicas son válidas también en soporte papel.",
      "La sede electrónica es la dirección electrónica disponible para los ciudadanos a través de la que se accede a los servicios de la Administración (art. 38 LRJSP); el portal de internet es el punto de acceso electrónico a la información y servicios (art. 39 LRJSP).",
      "RD 203/2021: el art. 37 regula el Registro Electrónico; los arts. 46-50 regulan el documento electrónico, las copias y la referencia temporal; el art. 53, la conservación y destrucción de documentos.",
      "Actuación administrativa automatizada (arts. 41-42 LRJSP): actuación realizada por medios electrónicos por una Administración Pública en el marco de un procedimiento administrativo, cuyo resultado se plasma en un documento electrónico; se firma mediante sello electrónico de la Administración u otro sistema de firma electrónica."
    ]
  },
  {
    id: 11, bloque: 1, corto: "Fases del procedimiento y silencio administrativo",
    titulo: "Fases del procedimiento administrativo general. El expediente electrónico. El silencio administrativo",
    leyes: "Ley 39/2015 (LPACAP, arts. 24-25, 54-64, 66, 68, 70-80, 84-90 y 93-105) · RD 203/2021 (arts. 51-52)",
    resumen: "Iniciación, ordenación, instrucción, finalización y ejecución del procedimiento; el expediente electrónico y el silencio administrativo.",
    partes: [
      { id: "11a", estudiar: "de los artículos 54 al 64, 66, 68 y 70 al 83 de la Ley 39/2015 (LPACAP) y de los artículos 51 y 52 del RD 203/2021", titulo: "Iniciación, ordenación e instrucción del procedimiento y expediente electrónico", detalle: "LPACAP arts. 54-64: clases de iniciación, información y actuaciones previas, medidas provisionales, acumulación, inicio de oficio y especialidades · art. 66: solicitudes · art. 68: subsanación · arts. 70-80: expediente, ordenación, instrucción, alegaciones, prueba, vista del expediente e informes · arts. 82-83: audiencia e información pública · RD 203/2021 arts. 51-52: expediente electrónico y acceso al expediente." },
      { id: "11b", estudiar: "de los artículos 24, 25 y 84 al 90 y 93 al 105 de la Ley 39/2015 (LPACAP)", titulo: "Finalización, ejecución y silencio administrativo", detalle: "LPACAP arts. 24-25: silencio administrativo · arts. 84-90: terminación del procedimiento · arts. 93-95: desistimiento de la Administración, desistimiento y renuncia del interesado · art. 96: procedimiento simplificado · arts. 98-105: ejecutoriedad, ejecución forzosa y medios de ejecución forzosa." }
    ],
    claves: [
      "El plazo máximo para resolver y notificar es el que fije la norma reguladora del procedimiento; si no lo fija, será de 3 meses (art. 21.3 LPACAP).",
      "Pasado el plazo sin resolución expresa, en los procedimientos iniciados a solicitud del interesado se entiende estimada la solicitud, salvo las excepciones del art. 24.1 LPACAP (norma con rango de ley o de Derecho de la UE en sentido contrario, derecho de petición, facultades sobre dominio público o servicio público e impugnación de actos y recursos).",
      "En los procedimientos iniciados de oficio, la falta de resolución expresa en el plazo máximo produce los efectos del silencio desestimatorio, salvo norma con rango de ley o de Derecho de la Unión Europea en contrario (art. 25.1 LPACAP).",
      "La iniciación del procedimiento (arts. 54-62 LPACAP): de oficio (por propia iniciativa, orden superior, petición razonada de otros órganos o denuncia) o a solicitud del interesado.",
      "Medidas provisionales (art. 56 LPACAP): podrán acordarse, una vez iniciado el procedimiento o antes, por el órgano competente para resolver, cuando se considere necesario para asegurar la eficacia de la resolución.",
      "Audiencia (art. 82 LPACAP): plazo no inferior a 10 días ni superior a 15; información pública (art. 83 LPACAP): mínimo 20 días.",
      "El procedimiento administrativo simplificado (art. 96 LPACAP) reduce los trámites y los plazos a la mitad.",
      "Medios de ejecución forzosa (arts. 99-105 LPACAP): apremio sobre el patrimonio, ejecución subsidiaria, multa coercitiva y compulsión sobre las personas (art. 100)."
    ]
  },
  {
    id: 12, bloque: 1, corto: "Invalidez del acto, revisión de oficio y recursos",
    titulo: "Teoría de la invalidez del acto administrativo: actos nulos y anulables. Convalidación. Revisión de oficio. Los recursos administrativos. Principios generales. Clases. Recurso de Alzada. Recurso de reposición",
    leyes: "Ley 39/2015 (LPACAP, arts. 47-52 y 106-126)",
    resumen: "Actos nulos y anulables, convalidación, revisión de oficio, declaración de lesividad y recursos administrativos.",
    partes: [
      { id: "12a", estudiar: "de los artículos 47 al 52 de la Ley 39/2015 (LPACAP)", titulo: "Nulidad, anulabilidad, convalidación y conservación", detalle: "LPACAP arts. 47-52: actos nulos de pleno derecho · actos anulables · convalidación · conservación de actos y trámites · conversión · límites de la revisión." },
      { id: "12b", estudiar: "de los artículos 106 al 126 de la Ley 39/2015 (LPACAP)", titulo: "Revisión de oficio y recursos administrativos", detalle: "LPACAP arts. 106-126: revisión de oficio de disposiciones y actos nulos · declaración de lesividad de actos anulables · suspensión · revocación y rectificación de errores · límites · competencia · recursos: alzada, potestativo de reposición y extraordinario de revisión · plazos y efectos." }
    ],
    claves: [
      "Son nulos de pleno derecho los actos que lesionan derechos y libertades susceptibles de amparo constitucional, los dictados por órgano manifiestamente incompetente, los de contenido imposible y los que prescinden total y absolutamente del procedimiento legalmente establecido, entre otros (art. 47.1 LPACAP).",
      "La revisión de oficio de los actos nulos (art. 106 LPACAP) se inicia por el órgano competente cuando concurra alguna de las causas del art. 47.1; exige dictamen favorable del Consejo de Estado u órgano consultivo equivalente de la Comunidad Autónoma; si no aprecia nulidad, acuerda la inadmisión motivada (art. 106.3). En la AGE, la competencia corresponde al Ministro respectivo (art. 111).",
      "La declaración de lesividad de los actos anulables (art. 107 LPACAP) se acuerda por el órgano competente antes de que transcurran 4 años desde la adopción del acto, previa audiencia de los interesados, y habilita para impugnarlo ante la jurisdicción contencioso-administrativa.",
      "El recurso de alzada se interpone en el plazo de 1 mes si el acto es expreso, o en cualquier momento si es presunto (art. 122.1 LPACAP); transcurridos 3 meses sin resolución se entiende desestimado (art. 122.2) y su resolución pone fin a la vía administrativa (art. 122.3).",
      "El recurso potestativo de reposición se interpone contra actos firmes en vía administrativa en el plazo de 1 mes si son expresos o en cualquier momento si son presuntos (art. 124 LPACAP); transcurridos 3 meses sin resolución se entiende desestimado.",
      "El recurso extraordinario de revisión se interpone en el plazo de 4 años cuando se base en error de hecho manifiesto que resulte de los propios documentos incorporados al expediente, y en 3 meses en los demás casos (art. 125.2 LPACAP).",
      "La revocación de actos y la rectificación de errores (art. 109 LPACAP): las Administraciones Públicas podrán revocar sus actos de gravamen o desfavorables siempre que no constituya dispensa o exención no permitida por las leyes y no sea contraria al principio de igualdad, al interés público o al ordenamiento jurídico."
    ]
  },
  {
    id: 13, bloque: 1, corto: "La potestad sancionadora: principios",
    titulo: "La potestad sancionadora. Principios",
    leyes: "Ley 40/2015 (LRJSP, arts. 25-31) · Ley 7/1985 (LBRL, arts. 139-141)",
    resumen: "Principios de legalidad, irretroactividad, tipicidad, responsabilidad, proporcionalidad, prescripción y non bis in idem; infracciones y sanciones locales.",
    partes: [
      { id: "13a", estudiar: "de los artículos 25 al 31 de la Ley 40/2015 (LRJSP) y de los artículos 139 al 141 de la Ley 7/1985 (LBRL)", titulo: "Principios de la potestad sancionadora y régimen local", detalle: "LRJSP arts. 25-31: legalidad, irretroactividad, tipicidad, responsabilidad, proporcionalidad, prescripción y non bis in idem · LBRL arts. 139-141: tipificación, clasificación de infracciones (muy graves, graves y leves) y límites de las multas." }
    ],
    claves: [
      "La potestad sancionadora se ejercerá cuando haya sido expresamente reconocida por una norma con rango de ley, con aplicación del procedimiento previsto para su ejercicio (art. 25.1 LRJSP).",
      "Principios: legalidad (art. 25), irretroactividad (art. 26), tipicidad (art. 27), responsabilidad (art. 28), proporcionalidad (art. 29), prescripción (art. 30) y non bis in idem (art. 31 LRJSP).",
      "Non bis in idem (art. 31 LRJSP): no se podrán imponer dos o más sanciones por los mismos hechos cuando concurra identidad de sujeto, hecho y fundamento.",
      "Las infracciones locales se clasifican en muy graves, graves y leves (art. 140 LBRL); las multas no podrán exceder de 3.000 € (muy graves), 1.500 € (graves) y 750 € (leves), salvo lo previsto en el art. 141 LBRL.",
      "La Administración civil no podrá imponer sanciones que, directa o subsidiariamente, impliquen privación de libertad (art. 25.3 CE)."
    ]
  },
  {
    id: 14, bloque: 1, corto: "La responsabilidad patrimonial de la Administración",
    titulo: "La responsabilidad patrimonial de la Administración Pública. Procedimiento",
    leyes: "Ley 40/2015 (LRJSP, arts. 32-37) · Ley 39/2015 (LPACAP, arts. 65, 67, 81, 91-92) · Ley 7/1985 (LBRL, art. 54)",
    resumen: "Requisitos de la responsabilidad, indemnización, responsabilidad de las autoridades y personal y procedimiento de reclamación.",
    partes: [
      { id: "14a", estudiar: "de los artículos 32 al 37 de la Ley 40/2015 (LRJSP) y del artículo 54 de la Ley 7/1985 (LBRL)", titulo: "Régimen de la responsabilidad patrimonial", detalle: "LRJSP arts. 32-37: lesión antijurídica, funcionamiento de los servicios públicos, relación de causalidad, fuerza mayor, indemnización, responsabilidad concurrente y de las autoridades y personal · LBRL art. 54: responsabilidad directa de las entidades locales por los daños causados en bienes y derechos de los particulares." },
      { id: "14b", estudiar: "de los artículos 65, 67, 81, 91 y 92 de la Ley 39/2015 (LPACAP)", titulo: "Procedimiento de responsabilidad patrimonial", detalle: "LPACAP art. 65: especialidades de la iniciación de oficio · art. 67: solicitudes de iniciación y plazo de prescripción (1 año) · art. 81: solicitud de informes y dictámenes (dictamen del Consejo de Estado u órgano consultivo equivalente) · arts. 91-92: especialidades de la resolución y competencia para resolver." }
    ],
    claves: [
      "Los particulares tendrán derecho a ser indemnizados por las Administraciones Públicas de toda lesión que sufran en sus bienes y derechos como consecuencia del funcionamiento normal o anormal de los servicios públicos (art. 32.1 LRJSP); la lesión debe ser antijurídica y no producida por fuerza mayor.",
      "El daño debe ser efectivo, evaluable económicamente e individualizado con relación a una persona o grupo de personas (art. 32.2 LRJSP).",
      "El plazo para reclamar la responsabilidad patrimonial es de 1 año desde que se produjo el hecho o se manifestó el efecto lesivo (art. 67.1 LPACAP).",
      "Las entidades locales responden directamente de los daños y perjuicios causados a particulares en bienes y derechos por el funcionamiento de los servicios públicos o la actuación de autoridades, funcionarios o agentes, en los términos de la legislación general sobre responsabilidad administrativa (art. 54 LBRL).",
      "En la AGE, la competencia para resolver corresponde al Ministro respectivo o al Consejo de Ministros, según los casos (art. 92.1 LPACAP); el dictamen del Consejo de Estado u órgano consultivo equivalente será preceptivo en los supuestos del art. 81.2 LPACAP.",
      "La responsabilidad es concurrente cuando varias Administraciones Públicas respondan de los daños causados al particular (art. 33 LRJSP)."
    ]
  },
  {
    id: 15, bloque: 1, corto: "Formas de actividad: policía, fomento y subvenciones",
    titulo: "Formas de la actividad administrativa. La Policía. El fomento. El régimen jurídico de las subvenciones. Conceptos generales",
    leyes: "Ley 38/2003 (LGS, arts. 1-21) · RD 887/2006 (arts. 1-7) · Decreto 17/06/1955 (RSCL, arts. 1-7 y 9-29) · Ley 7/1985 (LBRL, art. 84)",
    resumen: "La actividad de limitación o policía, el fomento, el régimen jurídico de las subvenciones y la intervención local de la actividad de los ciudadanos.",
    partes: [
      { id: "15a", estudiar: "de los artículos 1 al 7 y 9 al 29 del RSCL (Decreto 17/06/1955) y del artículo 84 de la Ley 7/1985 (LBRL)", titulo: "Policía y fomento: la actividad de limitación e intervención local", detalle: "RSCL art. 1: intervención de la actividad de los administrados · arts. 2-7 y 9-29: licencias, autorizaciones, procedimiento de otorgamiento, transmisión, caducidad y revocación · Título II: fomento · LBRL art. 84: intervención de la actividad de los ciudadanos." },
      { id: "15b", estudiar: "de los artículos 1 al 21 de la Ley 38/2003 (LGS) y del 1 al 7 del RD 887/2006", titulo: "Las subvenciones públicas: conceptos generales", detalle: "LGS arts. 1-21: objeto, concepto, ámbito subjetivo, exclusiones, régimen jurídico, fondos de la Unión Europea, principios generales, requisitos de otorgamiento, órganos competentes, beneficiarios y entidades colaboradoras, convenios y contratos, bases reguladoras, publicidad, financiación, Base de Datos Nacional de Subvenciones y garantías · RD 887/2006 arts. 1-7: objeto, ámbito, ayudas en especie, régimen jurídico y fondos de la Unión Europea." }
    ],
    claves: [
      "La subvención es toda disposición dineraria realizada por una Administración Pública a favor de personas o entidades públicas o privadas, sin contraprestación directa (art. 2.1 LGS).",
      "Principios generales de la gestión de subvenciones (art. 8.3 LGS): publicidad, transparencia, concurrencia, objetividad, igualdad y no discriminación, eficacia en el cumplimiento de los objetivos y eficiencia en la asignación y utilización de los recursos públicos.",
      "Los beneficiarios de las subvenciones están obligados a cumplir las obligaciones del art. 14 LGS (ejecutar la actividad, justificar la aplicación de los fondos, someterse a la comprobación y al control y comunicar las alteraciones, entre otras).",
      "La actividad de policía o limitación se ejerce mediante licencias, autorizaciones, declaraciones responsables, órdenes y sanciones; las autorizaciones y licencias se entienden otorgadas salvo el derecho de propiedad y sin perjuicio de tercero (art. 12 RSCL).",
      "La intervención de las corporaciones locales en la actividad de sus administrados se rige por el RSCL (Título I: intervención; Título II: fomento); la LBRL atribuye a los municipios la intervención de la actividad de los ciudadanos (art. 84 LBRL).",
      "El fomento se articula a través de ayudas y subvenciones públicas, respetando los principios de la LGS (art. 8); el RD 887/2006 desarrolla la LGS en materia de subvenciones."
    ]
  },
  {
    id: 16, bloque: 1, corto: "La Ley de Transparencia: publicidad activa y acceso",
    titulo: "La Ley de Transparencia, acceso a la información pública y Buen Gobierno. Transparencia en la actividad pública: ámbito y publicidad activa. Derecho de acceso a la información pública. Régimen general. Ejercicio del derecho de acceso. Régimen de impugnaciones",
    leyes: "Ley 19/2013 (LTBG, arts. 2-24)",
    resumen: "Sujetos obligados, publicidad activa, derecho de acceso a la información pública, límites, solicitud, tramitación, resolución e impugnaciones.",
    partes: [
      { id: "16a", estudiar: "de los artículos 2 al 24 de la Ley 19/2013 (LTBG)", titulo: "Publicidad activa, derecho de acceso y reclamación", detalle: "LTBG arts. 2-4: ámbito de aplicación y otros sujetos obligados · art. 5: obligación de suministrar información y principios · arts. 6-8: información institucional, organizativa, de relevancia jurídica y económica · arts. 9-11: control, portal de transparencia y principios técnicos · arts. 12-14: derecho de acceso, información pública y límites · arts. 15-16: protección de datos y acceso parcial · arts. 17-20: solicitud, inadmisión, tramitación y resolución · arts. 21-22: unidades de información y formalización · arts. 23-24: recursos y reclamación ante el Consejo de Transparencia y Buen Gobierno." }
    ],
    claves: [
      "Ámbito subjetivo (art. 2 LTBG): la Administración General del Estado, las Administraciones de las Comunidades Autónomas y las entidades locales; el art. 3 extiende las obligaciones a otros sujetos, como las corporaciones de derecho público.",
      "El solicitante no está obligado a motivar su solicitud de acceso (art. 17.3 LTBG); el plazo máximo para resolver es de 1 mes, ampliable por otro mes (art. 20.1).",
      "Transcurrido el plazo sin resolución, la solicitud se entiende desestimada (art. 20.4 LTBG).",
      "Contra la resolución se podrá interponer recurso contencioso-administrativo, sin perjuicio de la reclamación potestativa ante el Consejo de Transparencia y Buen Gobierno (arts. 20.5 y 24 LTBG).",
      "Se inadmiten a trámite las solicitudes que se refieran a información en curso de elaboración o publicación general, que no obre en poder del sujeto obligado, que requiera una acción previa de reelaboración o que tenga carácter auxiliar o de apoyo, entre otras causas (art. 18 LTBG).",
      "Límites al derecho de acceso (art. 14 LTBG): seguridad nacional, defensa, relaciones exteriores, seguridad pública, prevención e investigación de delitos, intimidad y protección de datos personales, entre otros; cuando el límite afecte solo a parte de la información se concede el acceso parcial (art. 16).",
      "La publicidad activa comprende la información institucional, organizativa y de planificación (art. 6), la de relevancia jurídica (art. 7) y la económica, presupuestaria y estadística (art. 8)."
    ]
  },
  {
    id: 17, bloque: 1, corto: "El servicio público y sus modos de gestión local",
    titulo: "El servicio público. Nociones generales. Modos de gestión del servicio público. El servicio público en la esfera local. Modos de gestión",
    leyes: "Ley 7/1985 (LBRL, arts. 85-86) · RDLeg 781/1986 (TRRL, arts. 95-109) · Decreto 17/06/1955 (RSCL, arts. 30-36, 41-75 y 85-147) · Ley 9/2017 (LCSP, arts. 284-297)",
    resumen: "Concepto de servicio público; gestión directa e indirecta; los servicios públicos locales y sus formas de gestión; la concesión de servicios.",
    partes: [
      { id: "17a", estudiar: "de los artículos 85 y 86 de la Ley 7/1985 (LBRL), del 95 al 109 del TRRL, de los artículos 30 al 36, 41 al 75 y 85 al 147 del RSCL y de los artículos 284 al 297 de la LCSP", titulo: "El servicio público y sus modos de gestión local", detalle: "LBRL arts. 85-86: servicios públicos locales e iniciativa económica · TRRL arts. 95-109: servicios públicos locales, requisitos, monopolio, formas de gestión directa e indirecta y tarifas · RSCL arts. 30-36, 41-75 y 85-147: régimen de los servicios públicos locales · LCSP arts. 284-297: contrato de concesión de servicios." }
    ],
    claves: [
      "Los servicios públicos locales son los que prestan las entidades locales en el ámbito de sus competencias (art. 85.1 LBRL); los servicios de competencia local se gestionan de la forma más sostenible y eficiente entre las formas previstas en el art. 85.2.",
      "Formas de gestión directa (art. 85.2.A LBRL): gestión por la propia entidad local, organismo autónomo local, entidad pública empresarial local y sociedad mercantil local de capital social de titularidad pública.",
      "La gestión directa mediante entidad pública empresarial local o sociedad mercantil local solo puede acordarse cuando quede acreditado, mediante memoria justificativa, que resultan más sostenibles y eficientes que la gestión por la propia entidad local o el organismo autónomo local.",
      "La gestión indirecta se realiza mediante las distintas formas previstas en la LCSP, preferentemente la concesión de servicios (arts. 284-297 LCSP), sin perjuicio de otras formas como el concierto.",
      "Las entidades locales podrán ejercer la iniciativa pública para el desarrollo de actividades económicas, con los requisitos del art. 86 LBRL; se declarará el servicio público cuando quede acreditada su conveniencia y oportunidad.",
      "El TRRL (arts. 95-109) regula los servicios públicos locales: servicios (95), iniciativa económica y libre concurrencia (96), requisitos (97), monopolio (98), expropiación y rescate (99), formas de gestión directa (100-103), sociedad y cooperativa (104-105), actos de gestión frente a los usuarios (106), tarifas (107), prestación indirecta (108) y monopolio de varios municipios (109)."
    ]
  },
  {
    id: 18, bloque: 1, corto: "La Ley de Contratos del Sector Público",
    titulo: "La Ley de Contratos del Sector Público. Principios generales y requisitos. Clases de contratos. Organización de las Entidades Locales en materia de Contratación. Mesa de contratación. El expediente de contratación. Contratos menores. Procedimiento y formas de adjudicación de los contratos",
    leyes: "Ley 9/2017 (LCSP, arts. 1, 12-28, 34-37, 61-64, 115-122, 131-187 y 326-327)",
    resumen: "Ámbito, clases de contratos, régimen jurídico, órganos de contratación, expediente, pliegos, contratos menores, procedimientos de adjudicación y mesa de contratación.",
    partes: [
      { id: "18a", estudiar: "de los artículos 1, 12 al 28, 34 al 37, 61 al 64 y 115 al 122 de la Ley 9/2017 (LCSP)", titulo: "Ámbito, clases de contratos, régimen jurídico y preparación del contrato", detalle: "LCSP art. 1: objeto y finalidad · art. 3: ámbito subjetivo · arts. 12-18: calificación de los contratos (obras, concesión de obras, concesión de servicios, suministro, servicios y mixtos) · arts. 24-28: régimen jurídico de los contratos administrativos y privados · arts. 34-37: normas generales sobre los procedimientos de adjudicación · arts. 61-64: competencia y órganos de contratación · arts. 115-122: expediente de contratación, pliegos, umbrales de los contratos menores y clasificación." },
      { id: "18b", estudiar: "de los artículos 131 al 187 y 326 al 327 de la Ley 9/2017 (LCSP)", titulo: "Procedimientos de adjudicación y mesa de contratación", detalle: "LCSP arts. 131-187: procedimiento abierto, procedimiento simplificado, procedimiento restringido, licitación con negociación, diálogo competitivo, asociación para la innovación y concurso de proyectos, con sus trámites y criterios de adjudicación · arts. 326-327: mesa de contratación." }
    ],
    claves: [
      "La LCSP se aplica a las Administraciones Públicas, las entidades locales y, entre otros, a las sociedades mercantiles de capital íntegramente público (art. 3 LCSP, ámbito subjetivo). Su objeto y finalidad se recogen en el art. 1.",
      "El contrato menor de obras: importe inferior a 40.000 € (IVA excluido); contratos menores de servicios y suministro: inferior a 15.000 € (art. 118 LCSP).",
      "Son contratos privados los que celebren las entidades del sector público cuyo objeto no sea típico (obras, suministro, servicios...), como los de seguros o arrendamiento de inmuebles (art. 26 LCSP); tienen carácter administrativo los contratos de obras, suministro y servicios sujetos a regulación armonizada y los contratos administrativos típicos (art. 25 LCSP).",
      "Clases de contratos (arts. 12-18 LCSP): contrato de obras (13), concesión de obras (14), concesión de servicios (15), suministro (16), servicios (17) y mixtos (18).",
      "Procedimientos de adjudicación (arts. 131-187 LCSP): procedimiento abierto, procedimiento simplificado, procedimiento restringido, licitación con negociación, diálogo competitivo, asociación para la innovación y concurso de proyectos.",
      "La mesa de contratación es el órgano colegiado de asistencia al órgano de contratación en la valoración de las ofertas y propuesta de adjudicación (arts. 326-327 LCSP)."
    ]
  },
  {
    id: 19, bloque: 1, corto: "Protección de datos personales (LOPDGDD)",
    titulo: "La Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales. Nociones generales",
    leyes: "LO 3/2018 (LOPDGDD, arts. 1-97)",
    resumen: "Principios, derechos de los afectados, responsable y encargado del tratamiento, seguridad y derechos digitales.",
    partes: [
      { id: "19a", estudiar: "de los artículos 1 al 97 de la LO 3/2018 (LOPDGDD)", titulo: "Protección de datos (arts. 1-33) y derechos digitales (arts. 79-97)", detalle: "LOPDGDD arts. 1-33: objeto, principios de protección de datos, derechos del afectado (acceso, rectificación, supresión, limitación, portabilidad y oposición), responsable y encargado del tratamiento, seguridad y Agencia Española de Protección de Datos · arts. 34-78: tratamientos concretos y sector público · arts. 79-97: derechos digitales (neutralidad de Internet, acceso universal, seguridad y educación digital, menores, intimidad en dispositivos, desconexión digital, videovigilancia, geolocalización, olvido, testamento digital...)." }
    ],
    claves: [
      "La LO 3/2018 adapta al ordenamiento español el Reglamento (UE) 2016/679 y garantiza los derechos digitales conforme al art. 18.4 CE (art. 1 LOPDGDD).",
      "El ejercicio de los derechos del afectado es gratuito (art. 12.5 del Reglamento (UE) 2016/679 y art. 12.7 LOPDGDD), sin perjuicio de los supuestos de solicitudes manifiestamente infundadas o excesivas.",
      "Derechos del afectado (LOPDGDD arts. 13-18): acceso (13), rectificación (14), supresión (15), limitación del tratamiento (16), portabilidad (17) y oposición (18); el art. 12 regula las disposiciones generales de su ejercicio.",
      "La LOPDGDD garantiza los derechos digitales en su título X (arts. 79-97): intimidad y uso de dispositivos digitales en el ámbito laboral (87), derecho a la desconexión digital (88), videovigilancia en el lugar de trabajo (89), geolocalización (90), derecho al olvido en búsquedas en Internet (93) y en redes sociales (94) y testamento digital (96), entre otros.",
      "La Agencia Española de Protección de Datos es la autoridad administrativa independiente de ámbito estatal encargada de velar por el cumplimiento de la normativa de protección de datos personales."
    ]
  },
  {
    id: 20, bloque: 1, corto: "Régimen local, el municipio y el RPDT",
    titulo: "Régimen local español. Principios generales. El municipio. El término municipal. El empadronamiento. La población. El Reglamento de Población y Demarcación Territorial de las Entidades Locales",
    leyes: "CE arts. 140-142 · Ley 7/1985 (LBRL, arts. 1-18) · RD 1690/1986 (RPDT, arts. 1-107) · Ley 2/2003 CAM (LAL-MAD, arts. 1-7 y 9-25)",
    resumen: "Entidades locales, el municipio, el término municipal, la población, el padrón y la demarcación territorial (RPDT y LAL-MAD).",
    partes: [
      { id: "20a", estudiar: "de los artículos 1 al 18 de la Ley 7/1985 (LBRL) y de los artículos 1 al 7 y 9 al 25 de la Ley 2/2003 de la Comunidad de Madrid (LAL-MAD)", titulo: "Entidades locales, el municipio y el término municipal", detalle: "CE arts. 140-142: autonomía local · LBRL arts. 1-18: entidades locales, municipio, término municipal, población, denominación y capitalidad · LAL-MAD arts. 1-7 (objeto, entidades locales de la CAM, registro, federaciones, municipio, nombre y capitalidad, símbolos) y 9-25 (concepto, competencia autonómica, alteración de términos, incorporación, fusión, agregación, segregación, procedimiento, deslinde, comisiones gestoras, población, vecinos, participación y consultas populares)." },
      { id: "20b", estudiar: "de los artículos 53 al 107 del RD 1690/1986 (RPDT) y de los artículos 15 al 18 de la Ley 7/1985 (LBRL)", titulo: "Población, padrón y demarcación territorial (RPDT)", detalle: "LBRL arts. 15-18 · RPDT arts. 1-52: territorio (término municipal, alteraciones, denominación y capitalidad) · arts. 53-107: población y padrón municipal (formación, actualización, revisión, custodia, certificaciones, comunicaciones al INE, altas y bajas, nomenclatura de vías y control de precisión)." }
    ],
    claves: [
      "Son entidades locales territoriales el municipio, la provincia y la isla; también son entidades locales las comarcas, áreas metropolitanas y mancomunidades (art. 3 LBRL).",
      "La formación, mantenimiento, revisión y custodia del Padrón municipal corresponde al Ayuntamiento (art. 17.1 LBRL; art. 60 RPDT).",
      "El Padrón municipal es el registro administrativo donde constan los vecinos de un municipio; sus datos constituyen prueba de la residencia en el municipio y del domicilio habitual en el mismo (art. 16.1 LBRL; art. 53 RPDT).",
      "El término municipal es el territorio donde los Ayuntamientos ejercen sus competencias (art. 1 RPDT); su alteración puede ser por incorporación, fusión o segregación (art. 2 RPDT).",
      "Son vecinos las personas inscritas en el Padrón municipal (art. 15 LBRL; art. 55 RPDT) y tienen los derechos y deberes del art. 18 LBRL.",
      "La Comunidad de Madrid tiene competencia sobre la demarcación y alteración de términos municipales (art. 10 LAL-MAD), que se tramita conforme a los arts. 9-25 de la Ley 2/2003; el Ayuntamiento comunica al Instituto Nacional de Estadística las variaciones del Padrón (arts. 62-69 RPDT)."
    ]
  },
  {
    id: 21, bloque: 1, corto: "Organización municipal, competencias, concejales y ROF",
    titulo: "Organización municipal. Competencias. Funcionamiento de los órganos colegiados locales. Estatuto de los miembros de las Corporaciones Locales. El Reglamento de Organización y Funcionamiento de las Entidades Locales",
    leyes: "Ley 7/1985 (LBRL, arts. 19-28 y 73-78) · RD 2568/1986 (ROF, arts. 1-108, 111-197, 208 y 218-236) · Ley 2/2003 CAM (LAL-MAD, art. 8 y arts. 26-53) · RDLeg 781/1986 (TRRL, arts. 72-73)",
    resumen: "Órganos municipales, competencias, estatuto de los concejales, organización y funcionamiento (ROF) y régimen de la Comunidad de Madrid.",
    partes: [
      { id: "21a", estudiar: "de los artículos 19 al 28 de la Ley 7/1985 (LBRL), de los artículos 8 y 26 al 53 de la Ley 2/2003 de la Comunidad de Madrid (LAL-MAD) y de los artículos 1 al 108 del ROF", titulo: "Órganos municipales y competencias", detalle: "LBRL arts. 19-28: organización municipal, órganos necesarios y complementarios, competencias · LAL-MAD art. 8 (competencias) y arts. 26-53 (gobierno y administración municipal, reglas básicas de organización, Pleno, Alcalde, Tenientes, Comisión de Gobierno, grupos políticos, comisiones informativas, Concejo Abierto, regímenes especiales y comisiones gestoras) · ROF arts. 1-108: órganos municipales, organización y competencias." },
      { id: "21b", estudiar: "de los artículos 73 al 78 de la Ley 7/1985 (LBRL), de los artículos 72 y 73 del TRRL y de los artículos 111 al 197, 208 y 218 al 236 del ROF", titulo: "Órganos colegiados, estatuto de los concejales y ROF", detalle: "LBRL arts. 73-78: estatuto de los miembros de las corporaciones locales · TRRL arts. 72-73: asistencia a sesiones y límites de sanciones de los Presidentes · ROF arts. 111-197: funcionamiento de los órganos colegiados, sesiones, votaciones, actas, comisiones informativas y estatuto de los concejales · arts. 208 y 218-236: disposiciones generales y régimen de los concejales." }
    ],
    claves: [
      "El Alcalde, los Tenientes de Alcalde y el Pleno existen en todos los ayuntamientos; la Junta de Gobierno Local existe en los municipios con población superior a 5.000 habitantes y en los de menos si lo dispone su reglamento orgánico o lo acuerda el Pleno. En todos los municipios existen órganos de estudio, informe o consulta con representación de todos los grupos políticos y, en los municipios del título X (gran población), la Comisión Especial de Sugerencias y Reclamaciones (art. 20.1 LBRL).",
      "El Alcalde es el Presidente de la corporación y preside el Pleno, la Junta de Gobierno Local y los demás órganos municipales (art. 21.1.b LBRL); el Pleno tiene las atribuciones del art. 22 LBRL.",
      "Los concejales tienen derecho a obtener información de los servicios municipales y a participar en la vida municipal; su estatuto se contiene en los arts. 73-78 LBRL y en el ROF (arts. 218-236).",
      "La LAL-MAD (Ley 2/2003 de la Comunidad de Madrid) regula en su art. 8 las competencias municipales y en los arts. 26-53 la organización y el funcionamiento de los municipios de la Comunidad de Madrid.",
      "El ROF (RD 2568/1986) desarrolla la organización y el funcionamiento de las entidades locales: órganos necesarios y complementarios, sesiones, votaciones, actas y estatuto de los miembros de las corporaciones."
    ]
  },
  {
    id: 22, bloque: 1, corto: "Funcionamiento, actas, impugnación y Secretaría",
    titulo: "Régimen de funcionamiento. Actas y certificados de acuerdos. Impugnación de actos y acuerdos. La Secretaría municipal. Las funciones de Secretaría",
    leyes: "Ley 7/1985 (LBRL, arts. 46-48, 50-53, 63-68 y 92) · RD 2568/1986 (ROF, arts. 109-110, 198-207 y 209-217) · RD 128/2018 (arts. 2-3 y 7-10) · RDLeg 781/1986 (TRRL, arts. 46-54)",
    resumen: "Sesiones y funcionamiento de los órganos colegiados, actas y certificados, impugnación de actos y acuerdos, y la Secretaría municipal.",
    partes: [
      { id: "22a", estudiar: "de los artículos 46 al 48 y 50 al 53 de la Ley 7/1985 (LBRL), de los artículos 46 al 54 del TRRL y de los artículos 109, 110 y 198 al 207 del ROF", titulo: "Funcionamiento de los órganos colegiados: sesiones, actas y certificados", detalle: "LBRL arts. 46-48: funcionamiento de los órganos colegiados · arts. 50-53: información, documentación y participación de los miembros de las corporaciones · TRRL arts. 46-54: sesiones y acuerdos de las corporaciones locales · ROF arts. 109-110: actas de las sesiones · arts. 198-207: libros de actas y certificaciones de acuerdos." },
      { id: "22b", estudiar: "de los artículos 63 al 68 y 92 de la Ley 7/1985 (LBRL), de los artículos 209 al 217 del ROF y de los artículos 2, 3 y 7 al 10 del RD 128/2018", titulo: "Impugnación de acuerdos y Secretaría municipal", detalle: "LBRL arts. 63-68: conflicto en defensa de la autonomía local (63), revisión de oficio e impugnación de acuerdos (65-68) · ROF arts. 209-217: impugnación de actos y acuerdos (recurso, fin de la vía administrativa, requisito previo) e intervención del Estado y de las Comunidades Autónomas (214-217) · LBRL art. 92 y RD 128/2018 arts. 2-3 y 7-10: Secretaría, funciones públicas necesarias y habilitación nacional." }
    ],
    claves: [
      "Los órganos colegiados de las entidades locales funcionan en régimen de sesiones ordinarias de periodicidad preestablecida y extraordinarias, que pueden ser, además, urgentes (art. 46.1 LBRL). El Pleno celebra sesión ordinaria como mínimo cada mes en los municipios de más de 20.000 habitantes, cada dos meses entre 5.001 y 20.000 y cada tres en los de hasta 5.000 (art. 46.2.a LBRL).",
      "Los actos y acuerdos de las entidades locales pueden impugnarse ante la jurisdicción contencioso-administrativa y revisarse de oficio conforme a la Ley 39/2015 (arts. 65-68 LBRL); el ROF regula la impugnación de actos y acuerdos (arts. 209-217).",
      "La Secretaría ejerce la fe pública y el asesoramiento legal preceptivo (art. 92 LBRL); el RD 128/2018 regula las funciones públicas necesarias en todas las corporaciones locales (art. 2), la función pública de secretaría (art. 3) y la clasificación de las secretarías (arts. 7-10).",
      "El conflicto en defensa de la autonomía local (art. 63 LBRL) permite a las entidades locales que estimen que una ley estatal o autonómica lesiona su autonomía acudir al Tribunal Constitucional.",
      "El ROF (arts. 198-207) regula los libros de actas y las certificaciones de acuerdos: el Secretario certifica los acuerdos adoptados con el visto bueno del Presidente."
    ]
  },
  {
    id: 23, bloque: 1, corto: "Ordenanzas y reglamentos locales y ordenanzas fiscales",
    titulo: "Ordenanzas y reglamentos de las Entidades Locales. Las Ordenanzas Fiscales. Procedimiento de elaboración y aprobación",
    leyes: "Ley 7/1985 (LBRL, arts. 49, 70, 106 y 111) · RDLeg 781/1986 (TRRL, arts. 55-56) · RDLeg 2/2004 (TRLRHL, arts. 15-19) · Ley 39/2015 (LPACAP, arts. 128-133)",
    resumen: "Potestad reglamentaria local; elaboración, aprobación y publicación de ordenanzas y reglamentos; ordenanzas fiscales; participación ciudadana.",
    partes: [
      { id: "23a", estudiar: "de los artículos 49, 70, 106 y 111 de la Ley 7/1985 (LBRL), de los artículos 55 y 56 del TRRL, de los artículos 15 al 19 del TRLRHL y de los artículos 128 al 133 de la Ley 39/2015 (LPACAP)", titulo: "Ordenanzas y reglamentos locales y ordenanzas fiscales", detalle: "LBRL arts. 49 y 70: procedimiento de elaboración de ordenanzas y publicidad de las sesiones del Pleno · arts. 106 y 111: revocación de actos y publicación de las ordenanzas · TRRL arts. 55-56: potestad reglamentaria y modificación de ordenanzas · TRLRHL arts. 15-19: ordenanzas fiscales (contenido, elaboración, publicación, reclamaciones y recurso contencioso) · LPACAP arts. 128-133: potestad reglamentaria, buena regulación, evaluación, publicidad, planificación y participación ciudadana." }
    ],
    claves: [
      "En la esfera de su competencia, las entidades locales podrán aprobar ordenanzas y reglamentos, y los Alcaldes dictar bandos, sin que en ningún caso puedan contener preceptos opuestos a las leyes (art. 55 TRRL); su aprobación sigue el procedimiento del art. 49 LBRL (art. 56 TRRL).",
      "Las ordenanzas y reglamentos locales se aprueban inicialmente por el Pleno, se someten a información pública y audiencia a los interesados por un plazo mínimo de 30 días y, resueltas las reclamaciones y sugerencias, se aprueban definitivamente; si no se presentan reclamaciones o sugerencias, se entienden definitivamente adoptados (art. 49 LBRL).",
      "Las sesiones del Pleno son públicas; el debate y votación de algún asunto pueden ser secretos cuando afecten al derecho del art. 18.1 CE y lo acuerde la mayoría absoluta del número legal de miembros (art. 70.1 LBRL); los acuerdos se publican en el BOP y entran en vigor según el art. 70.2 LBRL.",
      "Ordenanzas fiscales (TRLRHL arts. 15-19): el acuerdo de imposición y ordenación se adopta por el Pleno y se somete a exposición pública por un plazo mínimo de 30 días (art. 17.1); los anuncios se publican en el BOP (y en un diario si el municipio tiene más de 10.000 habitantes) (art. 17.2); si no hay reclamaciones, no es necesario acuerdo plenario (art. 17.3); se publican en el BOP y entran en vigor conforme al art. 17.4; los municipios de más de 20.000 habitantes editan el texto íntegro en el primer cuatrimestre del ejercicio (art. 17.5).",
      "Contra las ordenanzas fiscales cabe recurso contencioso-administrativo (art. 19 TRLRHL); los interesados pueden reclamar contra los acuerdos provisionales de imposición y ordenación (art. 18 TRLRHL).",
      "La participación ciudadana en la elaboración de normas (art. 133 LPACAP): consulta pública previa sobre los problemas, la necesidad y oportunidad, los objetivos y las alternativas (art. 133.1) y, cuando la norma afecte a los derechos e intereses legítimos de las personas, publicación del texto en el portal web para recabar aportaciones (art. 133.2).",
      "La publicación de las ordenanzas y reglamentos se acuerda por el Pleno y se inserta en el BOP (arts. 70.2 y 111 LBRL), sin perjuicio de su publicación en el portal de transparencia."
    ]
  },
  {
    id: 24, bloque: 1, corto: "Los bienes de las Entidades locales",
    titulo: "Los bienes de las Entidades locales. El Reglamento de bienes. Concepto y clasificación. Patrimonio. Conservación, tutela y prerrogativas",
    leyes: "RD 1372/1986 (RBEL, arts. 1-73 y 120-135) · Ley 7/1985 (LBRL, arts. 79-83) · RDLeg 781/1986 (TRRL, arts. 74-87) · Ley 2/2003 CAM (LAL-MAD, arts. 88-89 y 93-95) · Ley 33/2003 (LPAAP, arts. 3-8, 28-29, 32 y 36-64)",
    resumen: "Concepto y clasificación de los bienes locales, patrimonio, conservación, tutela, prerrogativas, enajenación y expropiación.",
    partes: [
      { id: "24a", estudiar: "de los artículos 79 al 83 de la Ley 7/1985 (LBRL), de los artículos 74 al 87 del TRRL, de los artículos 3 al 8, 28, 29, 32 y 36 al 64 de la Ley 33/2003 (LPAAP) y de los artículos 88-89 y 93-95 de la Ley 2/2003 (LAL-MAD)", titulo: "Clasificación y régimen de los bienes locales", detalle: "LBRL arts. 79-83: patrimonio de las entidades locales, clasificación de los bienes, alteración de la calificación y prerrogativas · TRRL arts. 74-87: bienes locales · LPAAP arts. 3-8 (concepto y clasificación: dominio público y patrimoniales), 28-29, 32 y 36-64: régimen de los bienes y derechos de las Administraciones Públicas · LAL-MAD arts. 88-89 (clases y régimen jurídico; capacidad) y 93-95 (bienes comunales: concepto, régimen y desclasificación)." },
      { id: "24b", estudiar: "de los artículos 1 al 73 y 120 al 135 del RD 1372/1986 (RBEL)", titulo: "Prerrogativas, tutela y enajenación de bienes", detalle: "RBEL arts. 1-73: clasificación (dominio público y patrimoniales), afectación y desafectación, utilización y aprovechamiento, prerrogativas (investigación, deslinde, recuperación posesoria, desahucio administrativo) · arts. 60-68: deslinde y amojonamiento · arts. 70-71: recuperación de la posesión · arts. 120-135: expropiación, desahucio y arrendamientos." }
    ],
    claves: [
      "El patrimonio de las entidades locales está constituido por el conjunto de bienes, derechos y acciones que les pertenezcan; los bienes son de dominio público o patrimoniales (art. 79 LBRL).",
      "El RBEL clasifica los bienes de las entidades locales en bienes de dominio público (arts. 3-5: uso público, servicio público y comunales) y bienes patrimoniales o de propios (art. 6); los bienes de dominio público son inalienables, inembargables, imprescriptibles y no están sujetos a tributo alguno (art. 5 RBEL; art. 80 LBRL).",
      "Los bienes patrimoniales se rigen por su legislación específica y, en su defecto, por las normas de Derecho privado (art. 80.2 LBRL).",
      "La alteración de la calificación jurídica de los bienes requiere expediente que acredite su oportunidad y legalidad; se produce automáticamente, entre otros supuestos, por la aprobación definitiva de los planes de ordenación urbana y por la adscripción de bienes patrimoniales por más de 25 años a un uso o servicio público (art. 81 LBRL).",
      "Las entidades locales gozan, respecto de sus bienes, de las prerrogativas de recuperar por sí mismas su posesión en cualquier momento cuando se trate de bienes de dominio público (y en el plazo de un año los patrimoniales) y de deslinde (art. 82 LBRL).",
      "Recuperación posesoria (arts. 70-71 RBEL): la entidad local puede recobrar por sí la tenencia de los bienes de dominio público, con acuerdo previo de la Corporación y conforme al procedimiento establecido; la investigación de los bienes se regula en el art. 55 RBEL y el deslinde y amojonamiento en los arts. 60-68 RBEL.",
      "En la Comunidad de Madrid, la LAL-MAD regula las clases y el régimen jurídico de los bienes de las entidades locales (art. 88), su capacidad (art. 89) y los bienes comunales (arts. 93-95)."
    ]
  },
  {
    id: 25, bloque: 1, corto: "El TREBEP y la función pública local",
    titulo: "Texto Refundido del Estatuto Básico del Empleado Público. Función pública local. Su organización. Adquisición y pérdida de la condición de funcionario. Derechos, deberes e incompatibilidades de los funcionarios. Situaciones administrativas. El Personal laboral de la Administración Pública",
    leyes: "RDLeg 5/2015 (TREBEP, arts. 1-100) · Ley 7/1985 (LBRL, arts. 89-104) · RDLeg 781/1986 (TRRL, arts. 126-177) · Ley 53/1984 (LIncompat, arts. 1-20) · Ley 2/2003 CAM (LAL-MAD, arts. 104-111)",
    resumen: "Empleados públicos, acceso, carrera, derechos y deberes, situaciones administrativas, régimen disciplinario, incompatibilidades y función pública local.",
    partes: [
      { id: "25a", estudiar: "de los artículos 8 al 18, 47 al 71 y 85 al 100 del TREBEP (RDLeg 5/2015)", titulo: "Clases de empleados públicos, acceso, carrera, situaciones y régimen disciplinario", detalle: "TREBEP arts. 8-18: clases de empleados públicos y acceso al empleo público · arts. 47-71: carrera profesional, evaluación del desempeño, derechos y deberes · arts. 85-100: situaciones administrativas (servicio activo, servicios especiales, servicio en otras AAPP, excedencia, suspensión de funciones, reingreso), personal laboral y régimen disciplinario." },
      { id: "25b", estudiar: "de los artículos 1 al 7 y 19 al 46 del TREBEP, de los artículos 89 al 104 de la Ley 7/1985 (LBRL), de los artículos 126 al 177 del TRRL, de los artículos 1 al 20 de la Ley 53/1984 (LIncompat) y de los artículos 104 al 111 de la Ley 2/2003 (LAL-MAD)", titulo: "Función pública local, adquisición y pérdida de la condición de funcionario e incompatibilidades", detalle: "TREBEP arts. 1-7 (objeto y ámbito), 19-46 (adquisición y pérdida de la condición de funcionario, órganos de selección, carrera) · LBRL arts. 89-104: personal al servicio de las entidades locales · TRRL arts. 126-177: función pública local · LIncompat arts. 1-20: incompatibilidades del personal al servicio de las Administraciones Públicas · LAL-MAD arts. 104-111: función pública de la Comunidad de Madrid." }
    ],
    claves: [
      "Son empleados públicos los funcionarios de carrera, funcionarios interinos, personal laboral y personal eventual (art. 8 TREBEP).",
      "El acceso al empleo público se realiza de acuerdo con los principios de igualdad, mérito y capacidad, mediante convocatoria pública (arts. 55 y 61 TREBEP).",
      "Las faltas disciplinarias se clasifican en muy graves, graves y leves (art. 95 TREBEP); las sanciones (art. 96) incluyen el apercibimiento, el traslado forzoso, la suspensión de funciones, la reducción de retribuciones y la separación del servicio.",
      "Situaciones administrativas de los funcionarios de carrera (art. 85 TREBEP): servicio activo, servicios especiales, servicio en otras Administraciones Públicas, excedencia, suspensión de funciones y reingreso al servicio activo.",
      "Incompatibilidades (Ley 53/1984): el personal al servicio de las Administraciones Públicas no podrá compatibilizar un segundo puesto o actividad con el primero (art. 1); la compatibilidad para actividades privadas exige el previo reconocimiento (arts. 13-14).",
      "La función pública local se rige por la LBRL (arts. 89-104) y el TRRL (arts. 126-177), además de la legislación de las Comunidades Autónomas (LAL-MAD arts. 104-111) y del TREBEP como legislación básica."
    ]
  },
  {
    id: 26, bloque: 1, corto: "Haciendas locales: ingresos, Tesorería y recaudación",
    titulo: "Ley Reguladora de Haciendas Locales. Ingresos de las Entidades Locales: Conceptos generales. La Tesorería municipal. Las funciones de la Tesorería. Reglamento General de Recaudación: Conceptos generales. Formas de extinción de la deuda tributaria: Conceptos generales. El procedimiento de apremio: Conceptos generales",
    leyes: "RDLeg 2/2004 (TRLRHL, arts. 1-14, 20-161, 194-212 y 223) · RD 939/2005 (RGR, arts. 1-129) · Ley 58/2003 (LGT, arts. 58-76 y 160-173) · RD 128/2018 (arts. 5 y 14)",
    resumen: "Recursos de las Haciendas locales, tributos, Tesorería municipal, extinción de la deuda tributaria y procedimiento de apremio.",
    partes: [
      { id: "26a", estudiar: "de los artículos 1 al 14, 20 al 161 y 223 del TRLRHL (RDLeg 2/2004) y de los artículos 58 al 76 de la Ley 58/2003 (LGT)", titulo: "Recursos de las Haciendas locales, tributos y extinción de la deuda tributaria", detalle: "TRLRHL arts. 1-14: ámbito de aplicación, ingresos de derecho privado y público, beneficios fiscales y gestión · arts. 20-161: tasas, contribuciones especiales, impuestos obligatorios (IBI, IAE, IVTM, ICIO, plusvalía) y participación en tributos del Estado · art. 223 · LGT arts. 58-76: la deuda tributaria y su extinción (pago, plazos, imputación, compensación, aplazamiento, prescripción y condonación)." },
      { id: "26b", estudiar: "de los artículos 194 al 212 del TRLRHL, de los artículos 1 al 129 del RD 939/2005 (RGR), de los artículos 160 al 173 de la LGT y de los artículos 5 y 14 del RD 128/2018", titulo: "Tesorería, recaudación y apremio", detalle: "TRLRHL arts. 194-212: Tesorería de las entidades locales (funciones, cuentas, ordenación de pagos y recaudación) · RGR arts. 1-129: recaudación, ingreso en período voluntario y ejecutivo, providencia de apremio y recargos · LGT arts. 160-173: recaudación, período ejecutivo, facultades y procedimiento de apremio · RD 128/2018 arts. 5 y 14: funciones de tesorería y recaudación." }
    ],
    claves: [
      "Los tributos propios obligatorios de las entidades locales son el Impuesto sobre Bienes Inmuebles (IBI), el Impuesto sobre Actividades Económicas (IAE), el Impuesto sobre Vehículos de Tracción Mecánica (IVTM) y el Impuesto sobre Construcciones, Instalaciones y Obras (ICIO); las tasas y las contribuciones especiales son ingresos de derecho público (TRLRHL arts. 20-161).",
      "El Impuesto sobre el Incremento de Valor de los Terrenos de Naturaleza Urbana (plusvalía municipal) es un tributo potestativo (art. 104 TRLRHL).",
      "La Tesorería tiene a su cargo la recaudación, custodia y distribución de los caudales públicos (art. 194 TRLRHL); sus funciones se regulan en los arts. 194-212 TRLRHL y en el RD 128/2018 (art. 5).",
      "El período voluntario de pago de las deudas tributarias resultantes de liquidaciones practicadas por la Administración se fija en el art. 62.2 LGT: si la notificación se realiza entre los días 1 y 15 del mes, hasta el día 20 del mes posterior; si es entre los días 16 y el último, hasta el día 5 del segundo mes posterior.",
      "Las deudas tributarias se extinguen por pago, prescripción, compensación o condonación y por los demás medios previstos en las leyes (art. 59 LGT); el art. 76 LGT regula la baja provisional por insolvencia y el art. 66 LGT la prescripción (4 años).",
      "El procedimiento de apremio (arts. 160-173 LGT) se inicia mediante providencia de apremio cuando la deuda no se paga en período voluntario; la providencia tiene la misma fuerza ejecutiva que la sentencia judicial y devenga los recargos del período ejecutivo."
    ]
  },
  {
    id: 27, bloque: 1, corto: "El presupuesto de las Entidades Locales",
    titulo: "Presupuestos de las Entidades Locales. Principios Generales. Su elaboración, tramitación y aprobación. La clasificación funcional y económica de los gastos. La ejecución del estado de gastos del presupuesto. Ejecución del estado de ingresos del presupuesto. Liquidación y cierre del Presupuesto",
    leyes: "RDLeg 2/2004 (TRLRHL, arts. 162-193) · RD 500/1990 (arts. 1-118) · Orden EHA/3565/2008 (arts. 1-9 y 11-94)",
    resumen: "Elaboración, aprobación, estructura, ejecución, modificaciones, liquidación y cierre del presupuesto.",
    partes: [
      { id: "27a", estudiar: "de los artículos 162 al 178 del TRLRHL (RDLeg 2/2004) y de los artículos 1 al 118 del RD 500/1990", titulo: "Elaboración, aprobación y estructura del presupuesto", detalle: "TRLRHL arts. 162-178: definición, ámbito temporal, contenido, estructura, elaboración y aprobación inicial, información pública, reclamaciones y entrada en vigor · RD 500/1990 arts. 1-118: elaboración y aprobación de los presupuestos, estructura y documentación complementaria." },
      { id: "27b", estudiar: "de los artículos 162 al 193 del TRLRHL (RDLeg 2/2004) y de los artículos 1 al 9 y 11 al 94 de la Orden EHA/3565/2008", titulo: "Ejecución, modificaciones, liquidación y cierre", detalle: "TRLRHL arts. 162-193: créditos iniciales y modificaciones (generaciones, transferencias, suplementos, ampliaciones e incorporaciones de remanentes), fases del gasto, ejecución de ingresos, liquidación y cierre · Orden EHA/3565/2008: estructura de los estados de gastos e ingresos y clasificación económica y funcional." }
    ],
    claves: [
      "Las entidades locales elaboran y aprueban su presupuesto antes del 31 de diciembre del ejercicio anterior (art. 169.2 TRLRHL); el presupuesto se presenta equilibrado en ingresos y gastos.",
      "El presupuesto se somete a información pública por un plazo de 15 días (art. 169.1 TRLRHL); las reclamaciones se resuelven por el Pleno (art. 170 TRLRHL) y contra la aprobación definitiva cabe recurso contencioso-administrativo (art. 171 TRLRHL).",
      "La liquidación del presupuesto se aprueba antes del 1 de marzo del ejercicio siguiente por el Presidente de la Corporación, previo informe de Intervención (art. 191.3 TRLRHL).",
      "Son modificaciones de créditos: la generación de créditos, las transferencias de créditos, los suplementos de crédito, las ampliaciones de crédito y las incorporaciones de remanentes (TRLRHL arts. 177-182).",
      "El presupuesto general de las entidades locales comprende el presupuesto de la propia entidad, los de sus organismos autónomos y los de las sociedades mercantiles de capital íntegramente local (art. 164 TRLRHL).",
      "La estructura de los presupuestos de las entidades locales se establece en la Orden EHA/3565/2008 (clasificación económica y funcional de los gastos y clasificación económica de los ingresos)."
    ]
  },
  {
    id: 28, bloque: 1, corto: "El control interno de las Entidades Locales",
    titulo: "El Control Interno. Principios y disposiciones generales del control interno. La función interventora. La función del control financiero",
    leyes: "RDLeg 2/2004 (TRLRHL, arts. 213-222) · RD 424/2017 (RCI, arts. 1-36)",
    resumen: "Función interventora, control financiero, control permanente y auditoría pública; la Intervención local.",
    partes: [
      { id: "28a", estudiar: "de los artículos 213 al 222 del TRLRHL y de los artículos 1 al 36 del RD 424/2017 (RCI)", titulo: "La función interventora y el control financiero", detalle: "TRLRHL arts. 213-222: control interno (213), ámbito y modalidades de la función interventora (214), reparos y efectos (215-216), discrepancias (217), informe al Pleno (218) y control financiero · RD 424/2017 arts. 1-36: objeto y ámbito, formas de ejercicio, principios y deberes, función interventora (fases, fiscalización previa, reparos, discrepancias y omisión), control financiero (control permanente y auditoría pública) e informes." }
    ],
    claves: [
      "El control interno de la gestión económica y financiera de las entidades locales se ejerce por el órgano interventor mediante la función interventora y el control financiero (art. 213 TRLRHL); el control financiero se ejerce mediante el control permanente y la auditoría pública (art. 29 RD 424/2017).",
      "La función interventora (art. 214 TRLRHL; arts. 7-14 RD 424/2017) tiene por objeto controlar que las actuaciones de la entidad se ajustan a la normativa y fiscalizar todos los actos que den lugar al reconocimiento de derechos y obligaciones de contenido económico.",
      "Las discrepancias con los reparos de la Intervención se resuelven por el Presidente de la Corporación, salvo los supuestos de insuficiencia o inadecuación de crédito y otros supuestos en que resuelve el Pleno (art. 217 TRLRHL; art. 15 RD 424/2017).",
      "La Intervención eleva al Pleno un informe resumen de los resultados del control interno (art. 218 TRLRHL; arts. 35-36 RD 424/2017).",
      "RD 424/2017: la función interventora comprende la fiscalización previa de los actos que reconozcan derechos o obligaciones de contenido económico, la intervención del reconocimiento del gasto, la comprobación material de la inversión y la intervención formal y material del pago (arts. 7-28); la omisión de la función interventora se regula en el art. 28.",
      "El RD 424/2017 regula las formas de control financiero (arts. 29-36): control permanente, auditoría pública y control de las cuentas justificativas, con los principios y deberes de los arts. 4-5 y las facultades del art. 6."
    ]
  },
  {
    id: 29, bloque: 1, corto: "Urbanismo y Administración local: el planeamiento",
    titulo: "Urbanismo y administración Local. Planeamiento General - nociones generales. Planeamiento de desarrollo - nociones generales",
    leyes: "Ley 9/2001 del Suelo de la Comunidad de Madrid (LSuelo-MAD, arts. 1-8, 33-34 y 41-55) · RDLeg 7/2015 (TRLSRU, arts. 1-4)",
    resumen: "Régimen del suelo, planeamiento general (Planes Generales y Planes de Sectorización) y planeamiento de desarrollo (Planes Parciales, Planes Especiales, Estudios de Detalle y Catálogos).",
    partes: [
      { id: "29a", estudiar: "de los artículos 1 al 8 y 33 al 34 de la Ley 9/2001 del Suelo de la Comunidad de Madrid y de los artículos 1 al 4 del TRLSRU (RDLeg 7/2015)", titulo: "Régimen del suelo y ordenación urbanística", detalle: "LSuelo-MAD arts. 1-8: objeto, objeto/contenido/naturaleza de la ordenación urbanística, principios rectores, actividad de garantía, planeamiento, ejecución, intervención y Administración pública · arts. 33-34: potestad de planeamiento y ordenación urbanística municipal e instrumentos · TRLSRU arts. 1-4: objeto, definiciones, principio de desarrollo territorial y urbano sostenible y ordenación del territorio y urbanística." },
      { id: "29b", estudiar: "de los artículos 41 al 55 de la Ley 9/2001 del Suelo de la Comunidad de Madrid", titulo: "Planeamiento general y de desarrollo", detalle: "LSuelo-MAD arts. 41-46: instrumentos de planeamiento general (Planes Generales y Planes de Sectorización) · arts. 47-49: Planes Parciales · arts. 50-52: Planes Especiales · arts. 53-54: Estudios de Detalle · art. 55: Catálogos de Bienes y Espacios Protegidos." }
    ],
    claves: [
      "La Ley 9/2001, del Suelo de la Comunidad de Madrid, tiene por objeto la ordenación urbanística del suelo en la Comunidad de Madrid (art. 1 LSuelo-MAD).",
      "Los instrumentos de planeamiento urbanístico se clasifican, según su función y alcance, en dos grupos de Planes de Ordenación Urbanística (art. 34.2 LSuelo-MAD): de planeamiento general, que comprende los Planes Generales y los Planes de Sectorización (arts. 41-46); y de planeamiento de desarrollo, que comprende los Planes Parciales (arts. 47-49), los Planes Especiales (arts. 50-52), los Estudios de Detalle (arts. 53-54) y los Catálogos de Bienes y Espacios Protegidos (art. 55).",
      "Los Planes Generales son los instrumentos básicos para formular las políticas urbanísticas municipales de conformidad con el planeamiento territorial y abarcan términos municipales completos (art. 41 LSuelo-MAD).",
      "La potestad de planeamiento se ejerce conforme al art. 33 LSuelo-MAD y a la ordenación urbanística municipal del art. 34.",
      "El TRLSRU (RDLeg 7/2015, arts. 1-4) establece las bases del régimen del suelo y de la ordenación territorial y urbanística, con el principio de desarrollo territorial y urbano sostenible (art. 3)."
    ]
  },
  {
    id: 30, bloque: 1, corto: "Licencias urbanísticas, declaraciones responsables y disciplina",
    titulo: "Licencias urbanísticas. Declaraciones responsables. Protección de la legalidad urbanística. La infracción urbanística. Nociones generales",
    leyes: "Ley 9/2001 del Suelo de la Comunidad de Madrid (arts. 151-161, 193-212 y 231-237) · RDLeg 7/2015 (TRLSRU, art. 11) · Ley 39/2015 (LPACAP, art. 69)",
    resumen: "Actos de intervención: licencias y declaraciones responsables; protección de la legalidad urbanística, infracciones y sanciones.",
    partes: [
      { id: "30a", estudiar: "de los artículos 151 al 161 de la Ley 9/2001 del Suelo de la Comunidad de Madrid y del artículo 69 de la Ley 39/2015 (LPACAP)", titulo: "Licencias urbanísticas y declaraciones responsables", detalle: "LSuelo-MAD arts. 151-161: títulos habilitantes (151), actos sometidos a licencia (152), régimen y alcance (153), procedimiento (154), actos sometidos a declaración responsable (155), contenido (156), régimen y efectos (157), plazos y caducidad (158), control posterior (159), actos no sujetos a título habilitante (160) y revocación de títulos (161) · LPACAP art. 69: declaración responsable y comunicación." },
      { id: "30b", estudiar: "de los artículos 193 al 212 y 231 al 237 de la Ley 9/2001 del Suelo de la Comunidad de Madrid y del artículo 11 del TRLSRU (RDLeg 7/2015)", titulo: "Disciplina urbanística, infracciones y sanciones", detalle: "LSuelo-MAD arts. 193-212: suspensión de actos, legalización, restablecimiento de la legalidad, revisión de licencias e infracciones urbanísticas (concepto, consecuencias, clases, responsables, circunstancias modificativas, cuantía y graduación) · arts. 231-237: competencia, procedimiento sancionador, destino de las multas, anulación de actos habilitantes y prescripción · TRLSRU art. 11: régimen urbanístico del derecho de propiedad del suelo." }
    ],
    claves: [
      "La Ley 9/2001 del Suelo de la Comunidad de Madrid regula en su art. 151 los títulos habilitantes de las obras y usos del suelo: licencias urbanísticas, declaraciones responsables y comunicaciones previas.",
      "Están sujetos a licencia urbanística los actos del art. 152 LSuelo-MAD (obras de edificación, demoliciones, instalaciones, actividades y movimientos de tierras, entre otros); el procedimiento y los plazos se regulan en los arts. 153-154 y 158.",
      "La declaración responsable (arts. 155-157 LSuelo-MAD y art. 69 LPACAP) permite realizar la actividad u obra declarada desde su presentación, sin perjuicio de las potestades de comprobación posterior del Ayuntamiento (art. 159).",
      "La disciplina urbanística (arts. 193-212 LSuelo-MAD): el Ayuntamiento puede suspender las obras o usos en curso (art. 193), legalizar los actos en curso (art. 194), restablecer la legalidad (art. 198), revisar las licencias (art. 199) e imponer las sanciones previstas en los arts. 201-212.",
      "Las infracciones urbanísticas se clasifican en muy graves, graves y leves (art. 204 LSuelo-MAD); las sanciones y su cuantía se gradúan conforme a los arts. 205-212.",
      "El procedimiento sancionador urbanístico: competencia para incoar e instruir (art. 231), competencia para resolver (art. 232), procedimiento (art. 233), destino de las multas (art. 234) y prescripción de infracciones y sanciones (arts. 236-237).",
      "TRLSRU art. 11: regula el régimen urbanístico del derecho de propiedad del suelo (facultades, deberes y límites de la propiedad del suelo)."
    ]
  },
  // ============ BLOQUE II ============
  {
    id: 31, bloque: 2, corto: "Informática básica",
    titulo: "Informática básica: conceptos fundamentales sobre el hardware y el software. Sistemas de almacenamiento de datos. Sistemas operativos. Nociones básicas de seguridad informática",
    leyes: "Informática básica · Hardware · Software · Almacenamiento · Sistemas operativos · Seguridad informática",
    resumen: "Conceptos de hardware y software, sistemas de almacenamiento, sistemas operativos y nociones básicas de seguridad informática.",
    partes: [
      { id: "31a", estudiar: "informática básica: hardware, software, sistemas de almacenamiento de datos, sistemas operativos y nociones básicas de seguridad informática", titulo: "Informática básica: hardware, software, almacenamiento, sistemas operativos y seguridad", detalle: "Conceptos fundamentales de hardware y software · CPU, memoria RAM y ROM, periféricos · sistemas de almacenamiento de datos (disco duro, SSD, memorias USB, CD/DVD, nube) · sistemas operativos: funciones y tipos · nociones básicas de seguridad informática: virus, antivirus, cortafuegos, copias de seguridad y contraseñas." }
    ],
    claves: [
      "Hardware: componentes físicos del ordenador (CPU, memoria, placa base, periféricos). Software: programas y sistema operativo.",
      "La memoria RAM es volátil: pierde su contenido al apagar el ordenador; la ROM es de solo lectura.",
      "Periféricos de entrada: teclado, ratón, escáner; de salida: monitor, impresora, altavoces; de entrada/salida: pantalla táctil, módem.",
      "Un sistema operativo es el programa que gestiona el hardware y ofrece servicios a las aplicaciones (Windows, Linux, macOS); funciones básicas: gestión de procesos, memoria, archivos y dispositivos.",
      "Seguridad informática básica: antivirus actualizado, contraseñas robustas, copias de seguridad periódicas, cortafuegos y precaución con el correo y las descargas."
    ]
  },
  {
    id: 32, bloque: 2, corto: "El entorno Windows",
    titulo: "Introducción al sistema operativo: el entorno Windows. Fundamentos. Trabajo en el entorno gráfico de Windows: ventanas, iconos, menús contextuales, cuadros de diálogo. El escritorio y sus elementos. El menú inicio. Cortana",
    leyes: "Sistema operativo · Entorno Windows · Escritorio · Ventanas e iconos · Menú Inicio · Cortana",
    resumen: "Fundamentos de Windows, entorno gráfico (ventanas, iconos, menús contextuales y cuadros de diálogo), escritorio, menú Inicio y Cortana.",
    partes: [
      { id: "32a", estudiar: "el entorno Windows: fundamentos, trabajo en el entorno gráfico (ventanas, iconos, menús contextuales, cuadros de diálogo), el escritorio y sus elementos, el menú Inicio y Cortana", titulo: "El entorno Windows: fundamentos, escritorio, ventanas e iconos", detalle: "Introducción al sistema operativo · fundamentos de Windows · entorno gráfico: ventanas, iconos, menús contextuales y cuadros de diálogo · escritorio y sus elementos · barra de tareas · menú Inicio · Cortana · apagado y reinicio · personalización básica." }
    ],
    claves: [
      "El escritorio es la pantalla principal de trabajo; la barra de tareas muestra el botón Inicio, los programas abiertos y el área de notificación.",
      "Atajos de teclado: Ctrl+C copiar, Ctrl+V pegar, Ctrl+X cortar, Ctrl+Z deshacer, Alt+Tab cambiar de ventana, Ctrl+Shift+Esc abrir el Administrador de tareas.",
      "El menú Inicio permite abrir aplicaciones, acceder a la configuración y apagar o reiniciar el equipo; Cortana es el asistente virtual integrado en Windows.",
      "En el entorno gráfico de Windows: los iconos representan programas, archivos o carpetas; los menús contextuales (clic derecho) muestran las acciones disponibles sobre un objeto; los cuadros de diálogo solicitan información o confirmación."
    ]
  },
  {
    id: 33, bloque: 2, corto: "El explorador de Windows",
    titulo: "El explorador de Windows. Gestión de carpetas y archivos. Operaciones de búsqueda. Herramientas “Este equipo” y “Acceso rápido”. Accesorios. Herramientas del sistema",
    leyes: "Explorador de Windows · Gestión de carpetas y archivos · Búsqueda · Este equipo · Acceso rápido · Accesorios · Herramientas del sistema",
    resumen: "Organización de carpetas y archivos, búsqueda, herramientas «Este equipo» y «Acceso rápido», accesorios y herramientas del sistema.",
    partes: [
      { id: "33a", estudiar: "el explorador de Windows: gestión de carpetas y archivos, operaciones de búsqueda, las herramientas «Este equipo» y «Acceso rápido», los accesorios y las herramientas del sistema", titulo: "El explorador de Windows: carpetas, archivos, búsqueda y herramientas", detalle: "El explorador de Windows · gestión de carpetas y archivos (crear, copiar, mover, renombrar, eliminar, recuperar de la papelera) · operaciones de búsqueda y filtros · herramientas «Este equipo» y «Acceso rápido» · accesorios (Bloc de notas, Calculadora, Recortes, Paint...) · herramientas del sistema (Liberador de espacio, Optimizar unidades, Restaurar sistema, Administrador de tareas)." }
    ],
    claves: [
      "El Explorador de archivos (Windows+E) permite navegar por carpetas y unidades, copiar, mover, eliminar y renombrar archivos.",
      "La papelera de reciclaje almacena temporalmente los archivos eliminados y permite restaurarlos; los archivos eliminados con Shift+Supr se borran definitivamente.",
      "Las extensiones identifican el tipo de archivo: .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .pdf, .txt, .jpg, .zip.",
      "La ventana del Explorador incluye en el panel de navegación «Acceso rápido» (acceso a carpetas frecuentes) y «Este equipo» (unidades y carpetas del equipo).",
      "Los accesorios de Windows incluyen el Bloc de notas, la Calculadora, Recortes y Paint; las herramientas del sistema incluyen el Liberador de espacio, la Optimización de unidades, la Restauración del sistema y el Administrador de tareas."
    ]
  },
  {
    id: 34, bloque: 2, corto: "Procesadores de texto: Word 2021",
    titulo: "Procesadores de texto: Word 2021. Principales funciones y utilidades. Creación y estructuración del documento. Gestión, grabación, recuperación e impresión de ficheros. Personalización del entorno de trabajo",
    leyes: "Word 2021 · Creación y estructuración del documento · Gestión e impresión de ficheros · Personalización",
    resumen: "Edición y formato de documentos, estructuración, gestión e impresión de ficheros, revisión, combinación de correspondencia y personalización.",
    partes: [
      { id: "34a", estudiar: "Word 2021: principales funciones y utilidades, creación y estructuración del documento y personalización del entorno de trabajo", titulo: "Word 2021: funciones, creación y estructuración del documento, personalización", detalle: "Interfaz y cinta de opciones · personalización del entorno de trabajo · creación y estructuración del documento (secciones, estilos, listas, tablas, imágenes, encabezados y pies) · gestión, grabación, recuperación e impresión de ficheros." },
      { id: "34b", estudiar: "Word 2021: gestión, grabación, recuperación e impresión de ficheros, revisión y combinación de correspondencia", titulo: "Word 2021: ficheros, impresión, revisión y correspondencia", detalle: "Gestión, grabación y recuperación de ficheros (guardar, guardar como, autoguardado, recuperar) · configuración de página e impresión · revisión ortográfica y gramatical, control de cambios y comentarios · buscar y reemplazar · combinación de correspondencia." }
    ],
    claves: [
      "La combinación de correspondencia une un documento principal con un origen de datos (tabla de Excel, lista de Access...) para generar cartas, etiquetas o sobres personalizados.",
      "Los estilos permiten aplicar formato de forma uniforme y generar índices y tablas de contenido automáticos.",
      "Vista de impresión: Ctrl+P; guardar: Ctrl+G; buscar: Ctrl+B; reemplazar: Ctrl+H.",
      "La personalización del entorno de trabajo de Word incluye la cinta de opciones, la barra de acceso rápido, la vista y la configuración de página."
    ]
  },
  {
    id: 35, bloque: 2, corto: "Hojas de cálculo: Excel 2021",
    titulo: "Hojas de cálculo: Excel 2021. Principales funciones y utilidades. Libros, hojas y celdas. Configuración. Introducción y edición de datos. Fórmulas y funciones. Gráficos. Gestión de datos. Personalización del entorno de trabajo",
    leyes: "Excel 2021 · Libros, hojas y celdas · Fórmulas y funciones · Gráficos · Gestión de datos · Personalización",
    resumen: "Celdas y rangos, referencias, fórmulas y funciones, formato, ordenar y filtrar, gráficos, gestión de datos y personalización.",
    partes: [
      { id: "35a", estudiar: "Excel 2021: libros, hojas y celdas, configuración, introducción y edición de datos, fórmulas y funciones", titulo: "Excel 2021: libros, hojas y celdas, datos, fórmulas y funciones", detalle: "Libros, hojas y celdas · configuración de filas, columnas y celdas · introducción y edición de datos · referencias relativas, absolutas y mixtas · fórmulas y funciones básicas: SUMA, PROMEDIO, MAX, MIN, CONTAR, SI, BUSCARV · errores." },
      { id: "35b", estudiar: "Excel 2021: gráficos, gestión de datos, tablas y personalización del entorno de trabajo", titulo: "Excel 2021: gráficos, gestión de datos y personalización", detalle: "Formato de celdas y formatos condicionales · ordenar y filtrar · tablas · gestión de datos · gráficos · tablas dinámicas (introducción) · inmovilizar paneles · impresión y configuración de página · personalización del entorno de trabajo." }
    ],
    claves: [
      "Toda fórmula comienza por el signo =; las referencias absolutas se escriben con $ (por ejemplo, $A$1) para que no cambien al copiar.",
      "Funciones: =SUMA(A1:A10), =PROMEDIO(rango), =CONTAR.SI(rango;criterio), =SI(condición;valor_si_verdadero;valor_si_falso), =BUSCARV(valor;rango;columna;ordenado).",
      "Ctrl+Inicio lleva a la celda A1; F2 edita la celda; Ctrl+Mayús+L activa o desactiva los filtros.",
      "Los gráficos representan visualmente los datos de una hoja (columnas, líneas, sectores, barras...); la gestión de datos incluye ordenar, filtrar y usar tablas."
    ]
  },
  {
    id: 36, bloque: 2, corto: "Bases de datos: Access 2019",
    titulo: "Bases de datos: Access 2019. Principales funciones y utilidades. Tablas. Consultas. Formularios. Informes. Relaciones. Importación, vinculación y exportación de datos",
    leyes: "Access 2019 · Tablas · Consultas · Formularios · Informes · Relaciones · Importación, vinculación y exportación",
    resumen: "Concepto de base de datos relacional, objetos de Access, tipos de datos, claves, relaciones, consultas e importación, vinculación y exportación.",
    partes: [
      { id: "36a", estudiar: "Access 2019: principales funciones y utilidades, tablas, consultas, formularios, informes, relaciones e importación, vinculación y exportación de datos", titulo: "Access 2019: tablas, consultas, formularios, informes y relaciones", detalle: "Concepto de base de datos relacional · objetos: tablas, consultas, formularios e informes · tipos de datos · clave principal y claves externas · relaciones · consultas de selección · formularios e informes · importación, vinculación y exportación de datos." }
    ],
    claves: [
      "Objetos de una base de datos de Access: tablas (almacenan los datos), consultas (preguntan y filtran), formularios (introducen y muestran datos) e informes (presentan los datos para imprimir).",
      "La clave principal es un campo que identifica de forma única cada registro de una tabla; no admite valores repetidos ni nulos.",
      "Una consulta de selección recupera datos de una o varias tablas según unos criterios (por ejemplo, una consulta de parámetros).",
      "Las relaciones vinculan tablas por campos comunes (clave principal y clave externa) y permiten mantener la integridad referencial.",
      "Access permite importar datos de otras fuentes (Excel, texto...), vincular tablas externas y exportar datos a otros formatos."
    ]
  },
  {
    id: 37, bloque: 2, corto: "Correo electrónico: Outlook 2021",
    titulo: "Correo electrónico: Outlook 2021. Conceptos elementales y funcionamiento. El entorno de trabajo. Enviar, recibir, responder y reenviar mensajes. Creación de mensajes. Reglas de mensaje. Libreta de direcciones",
    leyes: "Outlook 2021 · Correo electrónico · Mensajes · Reglas de mensaje · Libreta de direcciones",
    resumen: "Gestión del correo, entorno de trabajo, envío y recepción de mensajes, reglas de mensaje, libreta de direcciones, calendario y tareas.",
    partes: [
      { id: "37a", estudiar: "Outlook 2021: conceptos elementales y funcionamiento, el entorno de trabajo, enviar, recibir, responder y reenviar mensajes, creación de mensajes, reglas de mensaje y libreta de direcciones", titulo: "Outlook 2021: correo electrónico, mensajes, reglas y libreta de direcciones", detalle: "Conceptos elementales y funcionamiento · entorno de trabajo · enviar, recibir, responder y reenviar mensajes · creación de mensajes (CC, CCO, adjuntos) · reglas de mensaje · libreta de direcciones · carpetas y búsqueda · calendario y tareas." }
    ],
    claves: [
      "CC (con copia) envía una copia visible a otros destinatarios; CCO (con copia oculta) los envía sin que lo vean los demás destinatarios.",
      "Las carpetas permiten clasificar los correos; las reglas de mensaje permiten mover, eliminar o marcar automáticamente los mensajes que cumplan condiciones.",
      "En Outlook, la vista Calendario permite crear citas y reuniones; los contactos se guardan en la libreta de direcciones.",
      "Enviar, recibir, responder y reenviar: responder contesta al remitente; responder a todos incluye al resto de destinatarios; reenviar envía el mensaje recibido a otros destinatarios."
    ]
  },
  {
    id: 38, bloque: 2, corto: "La Red Internet",
    titulo: "La Red Internet: origen, evolución y estado actual. Conceptos elementales sobre protocolos y servicios en Internet. Funcionalidades básicas de los navegadores web",
    leyes: "Internet · Protocolos · Servicios · Navegadores web",
    resumen: "Origen y evolución de Internet, protocolos, servicios, navegadores web, búsquedas y seguridad.",
    partes: [
      { id: "38a", estudiar: "la Red Internet: origen, evolución y estado actual, protocolos y servicios en Internet y funcionalidades básicas de los navegadores web", titulo: "La Red Internet: origen, protocolos, servicios y navegadores", detalle: "Origen, evolución y estado actual de Internet · protocolos TCP/IP, HTTP/HTTPS, FTP, SMTP/POP/IMAP · direcciones IP y DNS · servicios de Internet (web, correo, transferencia de archivos, mensajería) · funcionalidades básicas de los navegadores web · buscadores · seguridad y firma electrónica." }
    ],
    claves: [
      "Internet es una red mundial de redes interconectadas que utiliza la familia de protocolos TCP/IP.",
      "HTTP/HTTPS es el protocolo de la web; HTTPS incorpora cifrado. FTP se usa para transferir archivos; SMTP para enviar correo y POP3/IMAP para recibirlo.",
      "El DNS traduce los nombres de dominio (por ejemplo, guadarrama.es) en direcciones IP; el navegador es el programa que interpreta las páginas web (HTML).",
      "Funcionalidades básicas de los navegadores web: navegación por pestañas, marcadores o favoritos, historial, descargas, búsqueda y configuración de privacidad y seguridad."
    ]
  }
];

// Enlaces al temario de vence.es
TEMAS.forEach(t => { t.enlaceVence = VENCE_BASE + t.id; });

// Festivos para acceso rápido desde plan.js
const FESTIVOS = new Set(CONVOCATORIA.festivos);
