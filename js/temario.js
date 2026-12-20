// Temario oficial · 38 temas (Bloque I: 1-30 jurídico · Bloque II: 31-38 informática y ofimática)
// Estructura por partes = dosis de estudio. Cada parte es una sesión de estudio con su mini test.
// Tema 1: el usuario ya estudió los arts. 1-63 (partes 1a y 1b marcadas como hechas).
// El art. 64 (refrendo) se repasa en la parte 1c, que es la sesión de hoy (20/12/2026).
const VENCE_BASE = "https://www.vence.es/auxiliar-administrativo-ayuntamiento-de-guadarrama/temario/tema-";

const TEMAS = [
  // ============ BLOQUE I ============
  {
    id: 1, bloque: 1, corto: "La Constitución Española de 1978",
    titulo: "La Constitución de 1978: principios generales, derechos y deberes fundamentales, la Corona y las Cortes Generales",
    leyes: "Constitución Española (arts. 1-96)",
    resumen: "Título Preliminar, Título I (derechos y deberes), Título II (la Corona) y Título III (las Cortes Generales).",
    partes: [
      { id: "1a", estudiar: "del artículo 1 al 55 de la Constitución Española", titulo: "Título Preliminar y derechos fundamentales (arts. 1-55)", detalle: "Título Preliminar (arts. 1-9) · Título I: de los españoles y extranjeros, derechos y libertades, principios rectores y garantías (arts. 10-55).", hecha: true },
      { id: "1b", estudiar: "del artículo 56 al 63 de la Constitución Española", titulo: "La Corona (I): arts. 56-63", detalle: "El Rey como Jefe del Estado (art. 56), sucesión y regencia (57-59), tutela (60), proclamación y juramento (61) y funciones (62-63).", hecha: true },
      { id: "1c", estudiar: "del artículo 64 al 96 de la Constitución Española", titulo: "La Corona (fin) y las Cortes Generales (art. 64 y arts. 65-96)", detalle: "El refrendo (art. 64) · Casa Real (65) · Cortes Generales: Congreso y Senado (66-80) · leyes y normas (81-86) · tratados (87-96).", hecha: false }
    ],
    claves: [
      "El Rey no es responsable (art. 56.3). Art. 64: los actos del Rey serán refrendados por el Presidente del Gobierno y, en su caso, por los Ministros competentes; la propuesta de disolución y convocatoria de elecciones y el nombramiento del Presidente del Gobierno se refrendan por el Presidente del Congreso.",
      "Cortes Generales: representan al pueblo, ejercen la potestad legislativa, aprueban los presupuestos y controlan al Gobierno (art. 66).",
      "Congreso de los Diputados: entre 300 y 400 diputados, elegidos por sufragio universal, libre, igual, directo y secreto (art. 68.1). Senado: cuatro senadores por provincia peninsular (art. 69.2).",
      "Decreto-ley (art. 86): el Gobierno solo puede dictarlo en caso de urgente necesidad y debe someterse a convalidación o derogación del Congreso en el plazo de 30 días.",
      "Repaso de la parte A: valores superiores: libertad, justicia, igualdad y pluralismo político (art. 1.1). Forma política: Monarquía parlamentaria.",
      "Repaso de la parte A: los derechos de la Sección 1.ª del Capítulo II (arts. 15-29) + art. 14 tienen tutela preferente y sumaria y recurso de amparo (art. 53)."
    ]
  },
  {
    id: 2, bloque: 1, corto: "El Poder Ejecutivo: Gobierno y Administración",
    titulo: "El Poder Ejecutivo: el Gobierno y la Administración",
    leyes: "CE arts. 97-107 · Ley 50/1997 del Gobierno · Ley 40/2015",
    resumen: "Composición, funciones y nombramiento del Gobierno; la Administración General del Estado.",
    partes: [
      { id: "2a", estudiar: "de los artículos 97 al 102 de la Constitución Española y del 1 al 17 de la Ley 50/1997", titulo: "El Gobierno: composición, funciones y nombramiento", detalle: "CE arts. 97-102 · Ley 50/1997: Presidente, Vicepresidentes, Ministros y demás miembros · funciones · nombramiento y cese · Ley 50/1997 (arts. 1-17)." },
      { id: "2b", estudiar: "de los artículos 103 al 107 de la Constitución Española y del 55 al 74 de la Ley 40/2015", titulo: "La Administración General del Estado", detalle: "CE arts. 103-107 · Ley 40/2015 (arts. 55-74): órganos centrales y periféricos · organización territorial · Ministros y Secretarios de Estado." }
    ],
    claves: [
      "El Gobierno se compone del Presidente, de los Vicepresidentes en su caso, de los Ministros y de los demás miembros que establezca la ley (art. 98.1 CE).",
      "El Presidente del Gobierno es nombrado por el Rey, previa propuesta del Congreso y con el refrendo del Presidente del Congreso (art. 99 CE).",
      "El Gobierno dirige la política interior y exterior, la Administración civil y militar y la defensa del Estado (art. 97 CE)."
    ]
  },
  {
    id: 3, bloque: 1, corto: "Poder Judicial, Tribunal Constitucional y Defensor del Pueblo",
    titulo: "El Poder Judicial, el Tribunal Constitucional y el Defensor del Pueblo",
    leyes: "CE arts. 54, 117-127 y 159-165 · LOPJ 6/1985 · LOTC 2/1979 · LO 3/1981",
    resumen: "Organización y garantías de la Justicia, el máximo intérprete de la Constitución y el alto comisionado de las Cortes.",
    partes: [
      { id: "3a", estudiar: "de los artículos 117 al 127 de la Constitución Española y de la LOPJ 6/1985 (órganos jurisdiccionales, CGPJ y estatuto de los jueces)", titulo: "El Poder Judicial: organización y estatuto de los jueces", detalle: "CE Título VI (arts. 117-127) · LOPJ 6/1985: órganos jurisdiccionales · Consejo General del Poder Judicial · jueces y magistrados: independencia, inamovilidad, responsabilidad y sometimiento a la ley." },
      { id: "3b", estudiar: "de los artículos 159 al 165 y del artículo 54 de la Constitución Española, con la LOTC 2/1979 y la LO 3/1981", titulo: "El Tribunal Constitucional y el Defensor del Pueblo", detalle: "CE Título IX (arts. 159-165) · LOTC 2/1979: composición (12 magistrados), funciones y competencias · CE art. 54 y LO 3/1981: el Defensor del Pueblo." }
    ],
    claves: [
      "La justicia emana del pueblo y se administra en nombre del Rey por Jueces y Magistrados independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley (art. 117.1 CE).",
      "El Tribunal Constitucional se compone de 12 miembros nombrados por el Rey: 4 por el Congreso, 4 por el Senado, 2 por el Gobierno y 2 por el CGPJ; por un período de 9 años (art. 159 CE).",
      "El Defensor del Pueblo es alto comisionado de las Cortes Generales, designado por mayoría de 3/5 de cada Cámara, para la defensa de los derechos del Título I (art. 54 CE)."
    ]
  },
  {
    id: 4, bloque: 1, corto: "Organización territorial y Estatuto de la Comunidad de Madrid",
    titulo: "La organización territorial del Estado y el Estatuto de Autonomía de la Comunidad de Madrid",
    leyes: "CE Título VIII (arts. 137-158) · LO 3/1983 (Estatuto CAM)",
    resumen: "El Estado de las Autonomías y las instituciones de la Comunidad de Madrid.",
    partes: [
      { id: "4a", estudiar: "de los artículos 137 al 158 de la Constitución Española", titulo: "El Estado de las Autonomías: principios y competencias", detalle: "CE arts. 137-158: organización territorial · principios de unidad, autonomía y solidaridad · distribución de competencias (arts. 148-150) · Administración local (137-140)." },
      { id: "4b", estudiar: "de la LO 3/1983 (Estatuto de Autonomía de la Comunidad de Madrid)", titulo: "El Estatuto de Autonomía de la Comunidad de Madrid", detalle: "LO 3/1983: territorio, competencias y organización · Asamblea (70-76 diputados) · Consejo de Gobierno · Presidente de la Comunidad · reforma del Estatuto." }
    ],
    claves: [
      "El Estado se organiza territorialmente en municipios, provincias y Comunidades Autónomas (art. 137 CE).",
      "La Asamblea de Madrid se compone de 70 diputados en la actualidad (art. 10 del Estatuto de Autonomía); se eligen por sufragio universal, libre, directo y secreto.",
      "Las competencias exclusivas, compartidas y ejecutivas de la Comunidad de Madrid se recogen en el art. 26 del Estatuto."
    ]
  },
  {
    id: 5, bloque: 1, corto: "Principios de actuación y funcionamiento del sector público",
    titulo: "Principios de actuación y funcionamiento del sector público",
    leyes: "Ley 40/2015 (arts. 3-27) · CE arts. 103 y 9.3",
    resumen: "Principios generales, órganos administrativos, competencia y relaciones entre Administraciones.",
    partes: [
      { id: "5a", estudiar: "de los artículos 3 al 22 de la Ley 40/2015 (LRJSP)", titulo: "Principios generales y órganos administrativos", detalle: "Ley 40/2015 arts. 3-22: principios generales · los órganos de las Administraciones Públicas · competencia · órganos colegiados." },
      { id: "5b", estudiar: "de los artículos 8 al 23 y del 140 al 158 de la Ley 40/2015 (LRJSP)", titulo: "Competencia, abstención y recusación; relaciones interadministrativas", detalle: "Ley 40/2015 arts. 8-23: delegación, avocación, suplencia, abstención y recusación · arts. 140-158: relaciones entre Administraciones Públicas y órganos de cooperación." }
    ],
    claves: [
      "Principios de la actuación administrativa: servicio efectivo a los ciudadanos, objetividad, transparencia, eficacia, jerarquía, descentralización, desconcentración, coordinación y sometimiento a la ley (art. 3 LRJSP).",
      "La competencia es la atribución de potestades a un órgano, y es irrenunciable (art. 8 LRJSP). Se ejerce por delegación o avocación con los límites legales.",
      "La abstención y la recusación se regulan en los arts. 22 y 23 LRJSP; si el recusado niega la causa, resuelve el superior en el plazo de 5 días (art. 22.2.c LRJSP)."
    ]
  },
  {
    id: 6, bloque: 1, corto: "Las fuentes del derecho público: ley y reglamento",
    titulo: "Las fuentes del derecho público: la ley y el reglamento",
    leyes: "CE arts. 81-86, 97 y 129 · Código Civil (arts. 1-2) · Ley 50/1997 y Ley 39/2015",
    resumen: "Jerarquía normativa, leyes orgánicas y ordinarias, normas con rango de ley, el reglamento y la potestad reglamentaria.",
    partes: [
      { id: "6a", estudiar: "de los artículos 81 al 86 de la Constitución Española", titulo: "La Constitución, la ley y las normas con rango de ley", detalle: "CE arts. 81-86: leyes orgánicas (mayoría absoluta del Congreso) · leyes ordinarias · Decretos-leyes (30 días al Congreso) · Decretos legislativos: leyes de bases y textos refundidos." },
      { id: "6b", estudiar: "del artículo 97 de la Constitución Española y del artículo 128 de la Ley 40/2015 (LRJSP)", titulo: "El reglamento y otras fuentes", detalle: "CE art. 97 (potestad reglamentaria del Gobierno) · jerarquía: Reales Decretos, órdenes ministeriales, disposiciones locales (art. 128 LRJSP) · límites de la potestad reglamentaria · otras fuentes." }
    ],
    claves: [
      "Ley orgánica: las relativas al desarrollo de los derechos fundamentales y libertades públicas, los Estatutos de Autonomía, el régimen electoral general y las demás previstas en la Constitución (art. 81 CE).",
      "Decreto-ley: disposiciones provisionales dictadas por el Gobierno en caso de extraordinaria y urgente necesidad; deben ser convalidadas o derogadas por el Congreso en 30 días (art. 86 CE).",
      "La potestad reglamentaria corresponde al Gobierno (art. 97 CE) y a los demás órganos que la tienen atribuida; el reglamento es jerárquicamente inferior a la ley y no puede contradecirla."
    ]
  },
  {
    id: 7, bloque: 1, corto: "El administrado: interesados, identificación y firma",
    titulo: "El administrado: interesados, identificación y firma, colaboración y audiencia",
    leyes: "Ley 39/2015 (arts. 3-12, 18, 68, 82)",
    resumen: "Capacidad de obrar, interesados, representación, identificación, firma y derechos del administrado.",
    partes: [
      { id: "7a", estudiar: "de los artículos 3 al 7 de la Ley 39/2015 (LPAC)", titulo: "Capacidad de obrar, interesados y representación", detalle: "Ley 39/2015 arts. 3-7: capacidad de obrar · conceptos de interesado · representación · pluralidad de interesados · personas jurídicas y entes sin personalidad." },
      { id: "7b", estudiar: "de los artículos 9 al 12, 18, 68 y 82 de la Ley 39/2015 (LPAC)", titulo: "Identificación, firma, colaboración y audiencia", detalle: "Ley 39/2015 arts. 9-12, 18, 68 y 82: sistemas de identificación y firma · certificados · deber de colaboración y documentos que no se aportan · comparecencia y audiencia (10-15 días)." }
    ],
    claves: [
      "Tienen capacidad de obrar ante las Administraciones Públicas las personas físicas y jurídicas; también los menores de edad para el ejercicio de los derechos que la ley les reconozca (art. 3 Ley 39/2015).",
      "El trámite de audiencia al interesado se confiere por un plazo no inferior a 10 días ni superior a 15 (art. 82.2 Ley 39/2015).",
      "Los interesados no están obligados a aportar documentos que ya obren en poder de la Administración; el órgano puede recabarlos salvo oposición del interesado (art. 28.2 Ley 39/2015)."
    ]
  },
  {
    id: 8, bloque: 1, corto: "Actuación de las AAPP: términos, plazos y órganos",
    titulo: "La actividad de las Administraciones Públicas, términos y plazos y los órganos administrativos",
    leyes: "Ley 39/2015 (arts. 13-33, 68) · Ley 40/2015 (arts. 5-27)",
    resumen: "Derechos de los ciudadanos, normas de actuación, cómputo de plazos, órganos, competencia, abstención y recusación.",
    partes: [
      { id: "8a", estudiar: "de los artículos 13 al 33 de la Ley 39/2015 (LPAC)", titulo: "Normas de actuación, términos y plazos", detalle: "Ley 39/2015 arts. 13-33: derechos de los ciudadanos · actuación administrativa · términos y plazos: cómputo, días hábiles, plazos en meses y años, silencio, ampliación y tramitación de urgencia." },
      { id: "8b", estudiar: "de los artículos 5 al 27 de la Ley 40/2015 (LRJSP)", titulo: "Órganos administrativos, competencia, abstención y recusación", detalle: "Ley 40/2015 arts. 5-27: órganos · competencia · delegación, avocación, suplencia, sustitución y delegación de firma · órganos colegiados · abstención y recusación · conflicto de intereses." }
    ],
    claves: [
      "Los plazos en días son hábiles y se excluyen del cómputo los domingos y los festivos (art. 30.2 Ley 39/2015). Si el plazo se fija en meses o años, se cuenta de fecha a fecha y vence el mismo día del mes o año de vencimiento.",
      "El silencio administrativo: en los procedimientos de oficio, el sentido es desestimatorio salvo excepción; en los iniciados a solicitud del interesado, se estima salvo excepción (art. 24 Ley 39/2015).",
      "La tramitación de urgencia (art. 33 Ley 39/2015) reduce a la mitad los plazos del procedimiento ordinario, salvo los relativos a la presentación de solicitudes y recursos."
    ]
  },
  {
    id: 9, bloque: 1, corto: "El acto administrativo: requisitos, elementos y eficacia",
    titulo: "El acto administrativo: requisitos, elementos y eficacia",
    leyes: "Ley 39/2015 (arts. 34-52)",
    resumen: "Concepto, elementos, presunción de validez, eficacia, notificación y publicación de los actos.",
    partes: [
      { id: "9a", estudiar: "de los artículos 34 al 40 de la Ley 39/2015 (LPAC)", titulo: "Requisitos, elementos y valoración de los actos", detalle: "Ley 39/2015 arts. 34-40: concepto y clases · elementos subjetivo, objetivo, formal y teleológico · motivación · declaración de lesividad." },
      { id: "9b", estudiar: "de los artículos 41 al 46 de la Ley 39/2015 (LPAC)", titulo: "Eficacia, notificación y publicación", detalle: "Ley 39/2015 arts. 41-46: eficacia del acto · notificación: práctica y requisitos · notificación por medios electrónicos · notificación infructuosa · publicación." }
    ],
    claves: [
      "Los actos administrativos se presumen válidos y producen efectos desde la fecha en que se dicten, salvo que en ellos se disponga otra cosa (art. 39.1 Ley 39/2015).",
      "La eficacia quedará suspendida cuando se dicte resolución de suspensión o cuando se interponga recurso extraordinario de revisión (art. 39.2 Ley 39/2015).",
      "Toda notificación deberá ser cursada en el plazo de 10 días a partir de la fecha en que el acto haya sido dictado (art. 40.2 Ley 39/2015)."
    ]
  },
  {
    id: 10, bloque: 1, corto: "Administración electrónica, registro y documento electrónico",
    titulo: "La Administración electrónica, el registro y el documento electrónico",
    leyes: "Ley 39/2015 (arts. 16, 26-32, 41, 43) · Ley 40/2015 (arts. 38-46) · RD 203/2021",
    resumen: "Registros electrónicos, documento y expediente electrónico, copias auténticas y archivo.",
    partes: [
      { id: "10a", estudiar: "de los artículos 16 y 26 al 32 de la Ley 39/2015 (LPAC)", titulo: "Sede electrónica, registros y documento electrónico", detalle: "Ley 39/2015 arts. 16, 26-32: registro general y registros electrónicos · documentos electrónicos y copias auténticas · expediente electrónico · archivo." },
      { id: "10b", estudiar: "de los artículos 41 al 43 y 53 al 54 de la Ley 39/2015, del 38 al 46 de la Ley 40/2015 y del RD 203/2021", titulo: "Tramitación electrónica y actuaciones automatizadas", detalle: "Ley 39/2015 arts. 41, 42, 43 y 53-54 · Ley 40/2015 arts. 38-46: actuación administrativa automatizada · sistemas de identificación y firma · sede y portal electrónico · RD 203/2021." }
    ],
    claves: [
      "Los documentos presentados de manera presencial ante las Administraciones Públicas deberán ser digitalizados y los originales devueltos al interesado (art. 16.2 Ley 39/2015).",
      "El registro electrónico permitirá la presentación de documentos todos los días del año durante las 24 horas (art. 31.2 Ley 39/2015); a los solos efectos de cómputo de plazos, se considera inhábil...",
      "La copia auténtica tiene la misma validez y eficacia que el documento original (art. 27 Ley 39/2015); las copias auténticas electrónicas son válidas también en soporte papel."
    ]
  },
  {
    id: 11, bloque: 1, corto: "Fases del procedimiento y silencio administrativo",
    titulo: "Las fases del procedimiento administrativo y el silencio administrativo",
    leyes: "Ley 39/2015 (arts. 21-25, 53-95)",
    resumen: "Iniciación, ordenación, instrucción, finalización y ejecución; obligación de resolver y silencio.",
    partes: [
      { id: "11a", estudiar: "de los artículos 53 al 83 de la Ley 39/2015 (LPAC)", titulo: "Iniciación, ordenación e instrucción del procedimiento", detalle: "Ley 39/2015 arts. 53-83: iniciación (de oficio y a solicitud) · ordenación · instrucción: alegaciones, prueba, vista del expediente, audiencia e informe." },
      { id: "11b", estudiar: "de los artículos 21 al 25 y del 84 al 95 de la Ley 39/2015 (LPAC)", titulo: "Finalización, ejecución y silencio administrativo", detalle: "Ley 39/2015 arts. 21-25 y 84-95: obligación de resolver y plazos · silencio · terminación: resolución, desistimiento, renuncia, caducidad · ejecución y suspensión." }
    ],
    claves: [
      "El plazo máximo para resolver y notificar es el que fije la norma concreta; si no lo fija, será de 3 meses en los procedimientos iniciados de oficio y de 3 meses en los iniciados a solicitud del interesado (art. 21.3 Ley 39/2015).",
      "Pasado el plazo sin resolución expresa, en los procedimientos iniciados a solicitud del interesado se entiende estimada la solicitud, salvo las excepciones del art. 24.1 (entre otras, materias tributarias o de dominio público).",
      "El silencio es desestimatorio en los procedimientos de oficio y en los recursos de alzada (art. 24.1 y art. 122.2 Ley 39/2015)."
    ]
  },
  {
    id: 12, bloque: 1, corto: "Invalidez del acto, revisión de oficio y recursos",
    titulo: "Invalidez del acto, revisión de oficio y recursos administrativos",
    leyes: "Ley 39/2015 (arts. 47-52, 106-126) · Ley 29/1998 (jurisdiccional)",
    resumen: "Actos nulos y anulables, convalidación, revisión de oficio, recursos y límites de la revisión.",
    partes: [
      { id: "12a", estudiar: "de los artículos 47 al 52 de la Ley 39/2015 (LPAC)", titulo: "Nulidad, anulabilidad, convalidación y conservación", detalle: "Ley 39/2015 arts. 47-52: actos nulos de pleno derecho · actos anulables · convalidación · conservación de actos y trámites · conversión · límites de la revisión." },
      { id: "12b", estudiar: "de los artículos 106 al 126 de la Ley 39/2015 (LPAC)", titulo: "Revisión de oficio y recursos administrativos", detalle: "Ley 39/2015 arts. 106-126: revisión de oficio · declaración de lesividad · suspensión · recursos: alzada, potestativo de reposición y extraordinario de revisión · plazos y efectos." }
    ],
    claves: [
      "Son nulos de pleno derecho los actos que lesionan derechos y libertades susceptibles de amparo constitucional, los dictados por órgano manifiestamente incompetente y los que tengan contenido imposible, entre otros (art. 47.1 Ley 39/2015).",
      "El recurso de alzada se interpone ante el órgano superior en el plazo de 1 mes si el acto es expreso, o en cualquier momento si es presunto (art. 122 Ley 39/2015). Su resolución pone fin a la vía administrativa.",
      "El recurso extraordinario de revisión se interpone en el plazo de 4 años cuando se basen en error de hecho manifiesto o contradicción con documentos, y en 3 meses por las demás causas (art. 125.2 Ley 39/2015)."
    ]
  },
  {
    id: 13, bloque: 1, corto: "La potestad sancionadora: principios",
    titulo: "La potestad sancionadora: principios",
    leyes: "Ley 40/2015 (arts. 25-31) · CE art. 25 · Ley 39/2015 (arts. 63-64)",
    resumen: "Principios de legalidad, irretroactividad, tipicidad, proporcionalidad, prescripción y procedimiento sancionador.",
    partes: [
      { id: "13a", estudiar: "del artículo 25 de la Constitución Española, de los artículos 25 al 31 de la Ley 40/2015 y de los artículos 63 al 64 de la Ley 39/2015", titulo: "Principios de la potestad sancionadora y procedimiento", detalle: "CE art. 25 · Ley 40/2015 arts. 25-31: legalidad, irretroactividad, tipicidad, responsabilidad, proporcionalidad, prescripción, non bis in idem · Ley 39/2015 arts. 63-64: procedimiento sancionador." }
    ],
    claves: [
      "La potestad sancionadora se ejercerá cuando haya sido expresamente reconocida por una norma con rango de ley, con aplicación del procedimiento previsto para su ejercicio (art. 25.1 LRJSP).",
      "Principios: legalidad, irretroactividad, tipicidad, responsabilidad y proporcionalidad (arts. 25-29 LRJSP); «non bis in idem» (art. 31 LRJSP).",
      "La Administración civil no podrá imponer sanciones que, directa o subsidiariamente, impliquen privación de libertad (art. 25.3 CE)."
    ]
  },
  {
    id: 14, bloque: 1, corto: "La responsabilidad patrimonial de la Administración",
    titulo: "La responsabilidad patrimonial de la Administración",
    leyes: "CE art. 106.2 · Ley 40/2015 (arts. 32-37) · Ley 39/2015 (arts. 65, 67, 91-92)",
    resumen: "Requisitos de la responsabilidad, indemnización y procedimiento de reclamación.",
    partes: [
      { id: "14a", estudiar: "del artículo 106.2 de la Constitución Española y de los artículos 32 al 37 de la Ley 40/2015", titulo: "Régimen de la responsabilidad patrimonial", detalle: "CE art. 106.2 · Ley 40/2015 arts. 32-37: lesión antijurídica, funcionamiento de los servicios públicos, relación de causalidad · fuerza mayor · daños y perjuicios indemnizables · responsabilidad de las autoridades y personal." },
      { id: "14b", estudiar: "de los artículos 67 y del 91 al 92 de la Ley 39/2015 (LPAC)", titulo: "Procedimiento de responsabilidad patrimonial", detalle: "Ley 39/2015 arts. 67, 91-92: iniciación de oficio o a reclamación del interesado · instrucción · informes preceptivos · resolución y plazos · interrupción de la prescripción." }
    ],
    claves: [
      "Los particulares tendrán derecho a ser indemnizados por las Administraciones Públicas de toda lesión que sufran en sus bienes y derechos como consecuencia del funcionamiento normal o anormal de los servicios públicos (art. 32.1 LRJSP).",
      "El daño debe ser efectivo, evaluable económicamente e individualizado con relación a una persona o grupo de personas, y antijurídico (art. 32.2 LRJSP).",
      "El plazo para reclamar la responsabilidad patrimonial es de 1 año desde que se produjo el hecho o se manifestó el efecto lesivo (art. 67 Ley 39/2015)."
    ]
  },
  {
    id: 15, bloque: 1, corto: "Formas de actividad: policía, fomento y subvenciones",
    titulo: "Formas de la actividad administrativa: policía, fomento y subvenciones",
    leyes: "Ley 38/2003 General de Subvenciones · Ley 40/2015",
    resumen: "La actividad de limitación, de fomento y el régimen jurídico de las subvenciones públicas.",
    partes: [
      { id: "15a", estudiar: "de los artículos 25 al 31 de la Ley 40/2015 y las técnicas de fomento, subvenciones y servicio público", titulo: "Policía, fomento y servicio público", detalle: "Ley 40/2015 arts. 25-31 (actividad de limitación y sancionadora) · técnicas de fomento · subvenciones y ayudas · servicio público." },
      { id: "15b", estudiar: "de los artículos 2 al 8 y del 22 al 28 de la Ley 38/2003 (General de Subvenciones)", titulo: "Las subvenciones públicas (Ley 38/2003)", detalle: "Ley 38/2003: concepto y requisitos (arts. 2-8) · procedimiento de concesión: concurrencia competitiva y concesión directa (arts. 22-28) · justificación y reintegro · control." }
    ],
    claves: [
      "La subvención es toda disposición dineraria realizada por una Administración Pública a favor de personas o entidades públicas o privadas, sin contraprestación directa (art. 2.1 Ley 38/2003).",
      "El procedimiento ordinario de concesión es el de concurrencia competitiva, mediante convocatoria pública y aplicación de criterios de valoración (art. 22 Ley 38/2003).",
      "La actividad de policía o limitación se ejerce mediante licencias, autorizaciones, declaraciones responsables, órdenes y sanciones."
    ]
  },
  {
    id: 16, bloque: 1, corto: "La Ley de Transparencia: publicidad activa y acceso",
    titulo: "La Ley de Transparencia: publicidad activa y derecho de acceso",
    leyes: "Ley 19/2013 (arts. 1-24) · Ley 10/2019 de Transparencia de la Comunidad de Madrid",
    resumen: "Publicidad activa, derecho de acceso a la información pública y buen gobierno.",
    partes: [
      { id: "16a", estudiar: "de los artículos 5 al 32 de la Ley 19/2013 (Transparencia)", titulo: "Publicidad activa, derecho de acceso y buen gobierno", detalle: "Ley 19/2013: publicidad activa (arts. 5-11) · derecho de acceso a la información pública (arts. 12-24) · buen gobierno (arts. 25-32) · Consejo de Transparencia y Buen Gobierno." }
    ],
    claves: [
      "Son sujetos obligados al cumplimiento de la Ley 19/2013 las Administraciones Públicas, las entidades locales y las corporaciones de derecho público, entre otros (art. 2).",
      "La solicitud de acceso no requerirá motivación y podrá presentarse por cualquier medio (art. 17.2 Ley 19/2013); el plazo máximo para resolver es de 1 mes (art. 20.1).",
      "Se inadmiten a trámite las solicitudes que se refieran a información en curso de elaboración o publicación general, entre otras causas (art. 18)."
    ]
  },
  {
    id: 17, bloque: 1, corto: "El servicio público y sus modos de gestión local",
    titulo: "El servicio público y sus modos de gestión en la esfera local",
    leyes: "Ley 7/1985 (arts. 85-85 bis) · TRLRHL · LCSP",
    resumen: "Formas de gestión de los servicios públicos locales: directa, indirecta y medios propios.",
    partes: [
      { id: "17a", estudiar: "de los artículos 85 al 85 bis de la Ley 7/1985 (LRBRL)", titulo: "El servicio público y sus modos de gestión local", detalle: "Ley 7/1985 arts. 85 y 85 bis: gestión directa (organismo autónomo, entidad pública empresarial, sociedad mercantil, fundación) · gestión indirecta (concesión, concierto) · medios propios (encomienda de gestión, encargo a medio propio)." }
    ],
    claves: [
      "Los servicios públicos locales pueden gestionarse de forma directa o indirecta (art. 85 Ley 7/1985); la gestión indirecta se realizará preferentemente mediante concesión, con los límites de la LCSP.",
      "La gestión directa puede adoptar la forma de organismo autónomo local, entidad pública empresarial local, sociedad mercantil local o fundación del sector público local (art. 85 bis Ley 7/1985).",
      "La encomienda de gestión no supone cesión de titularidad de la competencia ni de los elementos sustantivos de su ejercicio (art. 11 Ley 40/2015)."
    ]
  },
  {
    id: 18, bloque: 1, corto: "La Ley de Contratos del Sector Público",
    titulo: "La Ley de Contratos del Sector Público",
    leyes: "Ley 9/2017 (LCSP): arts. 1-36, 99-158, 318-322",
    resumen: "Ámbito, clases de contratos, preparación, adjudicación y contratos menores.",
    partes: [
      { id: "18a", estudiar: "de los artículos 1 al 36 de la Ley 9/2017 (LCSP)", titulo: "Ámbito, clases de contratos y partes del contrato", detalle: "LCSP arts. 1-36: ámbito subjetivo y objetivo · contratos de obras, concesión de obras, concesión de servicios, suministro y servicios · contratos privados · partes y objeto." },
      { id: "18b", estudiar: "de los artículos 99 al 158 de la Ley 9/2017 (LCSP)", titulo: "Preparación, adjudicación y contratos menores", detalle: "LCSP arts. 99-158: expediente de contratación · pliegos (cláusulas administrativas y prescripciones técnicas) · procedimientos de adjudicación · contratos menores (art. 118) · mesa de contratación (arts. 326-327)." }
    ],
    claves: [
      "La LCSP se aplica a las Administraciones Públicas, las entidades locales y, entre otros, a las sociedades mercantiles de capital íntegramente público (art. 3).",
      "El contrato menor de obras: importe inferior a 40.000 € (IVA excluido); contratos menores de servicios y suministro: inferior a 15.000 € (art. 118 LCSP).",
      "Son contratos privados los que celebren las entidades del sector público cuyo objeto no sea típico (obras, suministro, servicios...), como los de seguros o arrendamiento de inmuebles (art. 25 LCSP)."
    ]
  },
  {
    id: 19, bloque: 1, corto: "Protección de datos personales (LOPDGDD)",
    titulo: "La Ley Orgánica de Protección de Datos Personales y garantía de los derechos digitales",
    leyes: "LO 3/2018 (LOPDGDD) · Reglamento (UE) 2016/679 (RGPD)",
    resumen: "Principios, derechos de los afectados, seguridad y derechos digitales.",
    partes: [
      { id: "19a", estudiar: "de los artículos 1 al 33 de la LO 3/2018 (LOPDGDD) y del RGPD (UE) 2016/679", titulo: "Protección de datos: principios, derechos y garantías", detalle: "RGPD · LO 3/2018 arts. 1-33: principios de protección de datos · derechos del afectado (acceso, rectificación, supresión, oposición...) · responsable y encargado del tratamiento · seguridad · Agencia Española de Protección de Datos." }
    ],
    claves: [
      "La LO 3/2018 adapta al ordenamiento español el Reglamento (UE) 2016/679 y garantiza los derechos digitales conforme al art. 18.4 CE (art. 1 LOPDGDD).",
      "Las actuaciones del responsable para atender las solicitudes de ejercicio de los derechos son gratuitas (art. 13 LOPDGDD), sin perjuicio de los supuestos excepcionales.",
      "Los derechos de los afectados son, entre otros: acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad (arts. 15-22 RGPD)."
    ]
  },
  {
    id: 20, bloque: 1, corto: "Régimen local, el municipio y el RPDT",
    titulo: "El régimen local español, el municipio y el Reglamento de Población y Demarcación Territorial",
    leyes: "Ley 7/1985 (arts. 1-18, 70 bis) · RD 1690/1986 (RPDT) · ROF",
    resumen: "Entidades locales, el municipio, el término municipal, la población y el padrón.",
    partes: [
      { id: "20a", estudiar: "de los artículos 1 al 18 y del 25 al 28 de la Ley 7/1985 (LRBRL)", titulo: "Entidades locales y el municipio", detalle: "Ley 7/1985 arts. 1-18: entidades locales · el municipio: elementos, término municipal, creación y alteración · competencias municipales (arts. 25-28) · organización complementaria." },
      { id: "20b", estudiar: "de los artículos 15 al 18 de la Ley 7/1985 y del RD 1690/1986 (RPDT)", titulo: "Población, padrón y demarcación territorial", detalle: "Ley 7/1985 arts. 15-18 · RPDT (RD 1690/1986): población de derecho y de hecho · padrón municipal: formación, mantenimiento y revisión · denominación y capitalidad · demarcación." }
    ],
    claves: [
      "Son entidades locales territoriales el municipio, la provincia y la isla; también gozan de la condición de entidades locales las comarcas, áreas metropolitanas y mancomunidades (art. 3 Ley 7/1985).",
      "La formación, mantenimiento, revisión y custodia del Padrón municipal corresponde al Ayuntamiento (art. 17.1 Ley 7/1985).",
      "Las competencias propias de los municipios se ejercen en régimen de autonomía y bajo la propia responsabilidad, atendiendo siempre a la debida coordinación (art. 25.1 Ley 7/1985)."
    ]
  },
  {
    id: 21, bloque: 1, corto: "Organización municipal, competencias, concejales y ROF",
    titulo: "Organización municipal, competencias, estatuto de los concejales y el ROF",
    leyes: "Ley 7/1985 (arts. 20-31, 73-77) · RD 2568/1986 (ROF)",
    resumen: "Órganos municipales, competencias, órganos colegiados, estatuto de los concejales y ROF.",
    partes: [
      { id: "21a", estudiar: "de los artículos 20 al 31 de la Ley 7/1985 (LRBRL) y del ROF", titulo: "Órganos municipales y competencias", detalle: "Ley 7/1985 arts. 20-31 · ROF: órganos necesarios (Alcalde, Tenientes de Alcalde, Junta de Gobierno Local, Pleno, Comisiones Informativas...) · atribuciones de cada uno · municipios de régimen común y de gran población." },
      { id: "21b", estudiar: "de los artículos 73 al 77 de la Ley 7/1985 (LRBRL) y del ROF", titulo: "Órganos colegiados, estatuto de los concejales y ROF", detalle: "Ley 7/1985 arts. 73-77 · ROF: estatuto de los miembros de las corporaciones locales · derechos y deberes · retribuciones · causa de incompatibilidad · grupos políticos · el Reglamento Orgánico." }
    ],
    claves: [
      "El Alcalde, los Tenientes de Alcalde y el Pleno existen en todos los ayuntamientos; la Junta de Gobierno Local existe en los municipios con población superior a 5.000 habitantes y en los de menos si lo dispone su reglamento orgánico o lo acuerda el Pleno (art. 20.1 Ley 7/1985).",
      "El Alcalde es el Presidente de la corporación y preside el Pleno y la Junta de Gobierno Local (arts. 21 y 22 Ley 7/1985).",
      "Los concejales tienen derecho a obtener información de los servicios municipales y a participar en la vida municipal; su estatuto se contiene en los arts. 73-77 Ley 7/1985 y en el ROF."
    ]
  },
  {
    id: 22, bloque: 1, corto: "Funcionamiento, actas, impugnación y Secretaría",
    titulo: "Régimen de funcionamiento, actas, impugnación de acuerdos y la Secretaría municipal",
    leyes: "Ley 7/1985 (arts. 32-48, 65-67, 92-93) · ROF · LRJSP",
    resumen: "Sesiones, quórum, actas y certificados, impugnación de acuerdos y funciones de la Secretaría.",
    partes: [
      { id: "22a", estudiar: "de los artículos 46 al 48 de la Ley 7/1985 (LRBRL) y del ROF", titulo: "Funcionamiento de los órganos colegiados: sesiones, actas y certificados", detalle: "Ley 7/1985 arts. 46-48 · ROF: clases de sesiones (ordinarias, extraordinarias y urgentes) · convocatoria · quórum · orden del día · votaciones · actas y certificados de acuerdo." },
      { id: "22b", estudiar: "de los artículos 65 al 67 y del 92 al 93 de la Ley 7/1985, y del artículo 63 (conflicto en defensa de la autonomía local)", titulo: "Impugnación de acuerdos y Secretaría municipal", detalle: "Ley 7/1985 arts. 65-67 · LRJSP: revisión de oficio de los actos de las entidades locales · conflicto en defensa de la autonomía local (art. 63) · Secretaría: fe pública y asesoramiento legal preceptivo (arts. 92-93)." }
    ],
    claves: [
      "Las sesiones del Pleno son públicas; puede ser secreto el debate y votación de algún asunto cuando afecte al derecho del art. 18.1 CE y lo acuerde la mayoría absoluta del número legal de miembros (art. 70.1 Ley 7/1985).",
      "Los acuerdos de las entidades locales se impugnan ante la jurisdicción contencioso-administrativa; también pueden revisarse de oficio conforme a la Ley 39/2015 (art. 65 Ley 7/1985).",
      "La Secretaría ejerce la fe pública y el asesoramiento legal preceptivo; los Secretarios-Interventores en municipios de régimen común realizan ambas funciones (arts. 92 y 93 Ley 7/1985)."
    ]
  },
  {
    id: 23, bloque: 1, corto: "Ordenanzas y reglamentos locales y ordenanzas fiscales",
    titulo: "Ordenanzas y reglamentos locales y las ordenanzas fiscales",
    leyes: "Ley 7/1985 (arts. 4, 49, 70-72) · TRLRHL (arts. 15-19) · LRJSP (arts. 128-133)",
    resumen: "Elaboración, aprobación y publicación de ordenanzas y reglamentos locales; ordenanzas fiscales.",
    partes: [
      { id: "23a", estudiar: "de los artículos 4, 49 y 70 al 72 de la Ley 7/1985, del 128 al 133 de la Ley 40/2015 y del 15 al 19 del TRLRHL", titulo: "Ordenanzas y reglamentos locales y ordenanzas fiscales", detalle: "Ley 7/1985 arts. 4, 49 y 70-72: potestad reglamentaria local · procedimiento de elaboración de ordenanzas: información pública (30 días), aprobación y publicación · LRJSP arts. 128-133 · TRLRHL arts. 15-19: ordenanzas fiscales y periodos de exposición pública." }
    ],
    claves: [
      "En el procedimiento de elaboración de ordenanzas y reglamentos locales, el proyecto se somete a información pública y audiencia a los interesados por un plazo mínimo de 30 días (art. 133.2 LRJSP).",
      "Las ordenanzas fiscales se aprueban y publican en el plazo que fija el TRLRHL antes del inicio del ejercicio económico (art. 17.1 TRLRHL: antes del 31 de diciembre).",
      "Los municipios pueden aprobar ordenanzas y reglamentos en el marco de la Constitución y de las leyes (art. 4.1.a Ley 7/1985)."
    ]
  },
  {
    id: 24, bloque: 1, corto: "Los bienes de las Entidades locales",
    titulo: "Los bienes de las Entidades locales",
    leyes: "Ley 7/1985 (arts. 79-83) · RBEL (RD 1372/1986) · TRLRHL",
    resumen: "Clasificación de los bienes locales, patrimonio, tutela, prerrogativas y aprovechamientos.",
    partes: [
      { id: "24a", estudiar: "de los artículos 79 al 83 de la Ley 7/1985 (LRBRL) y del RBEL (RD 1372/1986)", titulo: "Clasificación y régimen de los bienes locales", detalle: "Ley 7/1985 arts. 79-83 · RBEL: bienes de dominio público y bienes patrimoniales · afectación y desafectación · régimen de utilización y aprovechamiento." },
      { id: "24b", estudiar: "del RBEL (RD 1372/1986): prerrogativas, tutela y enajenación de bienes", titulo: "Prerrogativas, tutela y enajenación de bienes", detalle: "RBEL: potestad de recuperación posesoria · deslinde · apeo · investigación · enajenación de bienes patrimoniales · cesión gratuita · patrimonio comunal y montes vecinales." }
    ],
    claves: [
      "Son bienes de dominio público los destinados al uso o servicio público o a la obtención de ingresos (art. 4 RBEL); los demás bienes son patrimoniales (art. 5 RBEL).",
      "La recuperación posesoria de los bienes de dominio público es una prerrogativa de las entidades locales, declarada por el órgano competente previa audiencia (art. 55 RBEL).",
      "La enajenación de bienes patrimoniales se acuerda por el Pleno cuando su valor exceda del 20 % de los recursos ordinarios del presupuesto (art. 80 Ley 7/1985)."
    ]
  },
  {
    id: 25, bloque: 1, corto: "El TREBEP y la función pública local",
    titulo: "El TREBEP y la función pública local",
    leyes: "RDLeg 5/2015 (TREBEP) · Ley 7/1985 (arts. 89-93)",
    resumen: "Empleados públicos, acceso, carrera, derechos y deberes, régimen disciplinario y función pública local.",
    partes: [
      { id: "25a", estudiar: "de los artículos 8 al 18 del TREBEP (RDLeg 5/2015)", titulo: "Clases de empleados públicos y acceso al empleo público", detalle: "TREBEP arts. 8-18: funcionarios de carrera, interinos, laborales y eventuales · acceso: principios de igualdad, mérito y capacidad · convocatoria · órganos de selección · nombramiento." },
      { id: "25b", estudiar: "de los artículos 47 al 71 del TREBEP y del 89 al 93 de la Ley 7/1985", titulo: "Carrera, situaciones, derechos/deberes y régimen disciplinario", detalle: "TREBEP arts. 47-71: carrera profesional · evaluación del desempeño · situaciones administrativas · derechos y deberes · régimen disciplinario · función pública local (Ley 7/1985 arts. 89-93)." }
    ],
    claves: [
      "Son empleados públicos los funcionarios de carrera, funcionarios interinos, personal laboral y personal eventual (art. 8 TREBEP).",
      "El acceso al empleo público se realiza de acuerdo con los principios de igualdad, mérito y capacidad, mediante convocatoria pública (arts. 55 y 61 TREBEP).",
      "Las faltas disciplinarias pueden ser muy graves, graves o leves; las sanciones van desde la apercibimiento hasta la separación del servicio de los funcionarios (art. 96 TREBEP)."
    ]
  },
  {
    id: 26, bloque: 1, corto: "Haciendas locales: ingresos, Tesorería y recaudación",
    titulo: "Haciendas locales: ingresos, Tesorería y recaudación",
    leyes: "TRLRHL (RDLeg 2/2004) · RD 939/2005 (RGR)",
    resumen: "Recursos de las Haciendas locales, tributos propios y potestativos, Tesorería y procedimiento de recaudación.",
    partes: [
      { id: "26a", estudiar: "de los artículos 2 al 27 y del 59 al 158 del TRLRHL (RDLeg 2/2004)", titulo: "Recursos de las Haciendas locales y tributos", detalle: "TRLRHL arts. 2-27 y 59-158: recursos · tributos propios (IBI, IAE, IVTM, ICIO, plusvalía) · tasas, precios públicos y contribuciones especiales · impuestos potestativos · participación en tributos del Estado." },
      { id: "26b", estudiar: "de los artículos 194 al 197 del TRLRHL y del Reglamento General de Recaudación (RD 939/2005)", titulo: "Tesorería, recaudación y apremio", detalle: "TRLRHL arts. 194-197: Tesorería local y cuentas · Reglamento General de Recaudación: ingreso en periodo voluntario y ejecutivo · providencia de apremio · recargos · compensación y aplazamiento." }
    ],
    claves: [
      "Los tributos propios obligatorios de las entidades locales son el Impuesto sobre Bienes Inmuebles (IBI), el Impuesto sobre Actividades Económicas (IAE), el Impuesto sobre Vehículos de Tracción Mecánica (IVTM) y el Impuesto sobre Construcciones, Instalaciones y Obras (ICIO) (arts. 60-101 TRLRHL).",
      "El Impuesto sobre el Incremento de Valor de los Terrenos de Naturaleza Urbana (plusvalía municipal) es un tributo potestativo (art. 104 TRLRHL).",
      "La Tesorería tiene a su cargo la recaudación, custodia y distribución de los caudales públicos (art. 194 TRLRHL); el período voluntario de ingreso de los tributos de cobro periódico suele abarcar dos meses (arts. 62 y 68 TRLRHL)."
    ]
  },
  {
    id: 27, bloque: 1, corto: "El presupuesto de las Entidades Locales",
    titulo: "El presupuesto de las Entidades Locales",
    leyes: "TRLRHL (arts. 162-193)",
    resumen: "Elaboración, aprobación, estructura, ejecución, modificaciones, liquidación y cierre del presupuesto.",
    partes: [
      { id: "27a", estudiar: "de los artículos 162 al 178 del TRLRHL (RDLeg 2/2004)", titulo: "Elaboración, aprobación y estructura del presupuesto", detalle: "TRLRHL arts. 162-178: elaboración y aprobación (antes del 31 de diciembre) · exposición pública y reclamaciones · estructura: estados de ingresos y gastos, anexos · documentación · presupuesto general y bases de ejecución." },
      { id: "27b", estudiar: "de los artículos 162 al 193 del TRLRHL (RDLeg 2/2004)", titulo: "Ejecución, modificaciones, liquidación y cierre", detalle: "TRLRHL arts. 162-193: créditos iniciales y modificaciones (generaciones, transferencias, suplementos, ampliaciones, incorporaciones) · fases del gasto · liquidación (antes del 1 de marzo) · remanente de tesorería · cierre y rendición de cuentas." }
    ],
    claves: [
      "Las entidades locales elaboran y aprueban su presupuesto antes del 31 de diciembre del ejercicio anterior (art. 169.2 TRLRHL); se presenta equilibrado en ingresos y gastos.",
      "La liquidación del presupuesto se aprueba antes del 1 de marzo del ejercicio siguiente (art. 191.3 TRLRHL).",
      "Son modificaciones de créditos: la generación de créditos, las transferencias de créditos, los suplementos de crédito, las ampliaciones de crédito y las incorporaciones de remanentes (arts. 177-182 TRLRHL)."
    ]
  },
  {
    id: 28, bloque: 1, corto: "El control interno de las Entidades Locales",
    titulo: "El control interno de las Entidades Locales",
    leyes: "TRLRHL (arts. 213-223) · RD 424/2017 (RCI)",
    resumen: "Función interventora, control financiero y control de eficacia; la Intervención local.",
    partes: [
      { id: "28a", estudiar: "de los artículos 213 al 223 del TRLRHL y del RD 424/2017 (RCI)", titulo: "La función interventora y el control financiero", detalle: "TRLRHL arts. 213-223 · RD 424/2017: función interventora (reparos, fiscalización previa) · control financiero y control de eficacia · el órgano interventor · auditoría de cuentas · rendición de cuentas al Tribunal de Cuentas." }
    ],
    claves: [
      "El control interno del sector público local se ejerce por el órgano interventor mediante la función interventora, el control financiero y el control de eficacia (art. 214 TRLRHL).",
      "La función interventora tiene por objeto controlar que las actuaciones de la entidad se ajustan a la normativa y fiscalizar todos los actos que den lugar al reconocimiento de derechos y obligaciones de contenido económico (art. 214 TRLRHL).",
      "Si la Intervención formula un reparo y el órgano gestor no lo acepta, se eleva al Presidente de la Corporación para que resuelva (art. 218 TRLRHL)."
    ]
  },
  {
    id: 29, bloque: 1, corto: "Urbanismo y Administración local: el planeamiento",
    titulo: "Urbanismo y Administración local: el planeamiento",
    leyes: "Ley 9/2001 del Suelo de la Comunidad de Madrid (arts. 1-69)",
    resumen: "Régimen del suelo, planeamiento general y planeamiento de desarrollo.",
    partes: [
      { id: "29a", estudiar: "de los artículos 1 al 69 de la Ley 9/2001 del Suelo de la Comunidad de Madrid (régimen del suelo y planeamiento general)", titulo: "Régimen del suelo y planeamiento general", detalle: "Ley 9/2001: objeto y principios · clasificación del suelo (urbano, urbanizable y no urbanizable) · planeamiento general: Normas Subsidiarias, Plan General, Plan de Sectorización · contenido y determinaciones." },
      { id: "29b", estudiar: "la Ley 9/2001 del Suelo de la Comunidad de Madrid: planeamiento de desarrollo", titulo: "Planeamiento de desarrollo", detalle: "Ley 9/2001: Planes Parciales, Planes Especiales, Estudios de Detalle · elaboración y aprobación · gestión urbanística · ejecución del planeamiento." }
    ],
    claves: [
      "La Ley 9/2001, del Suelo de la Comunidad de Madrid, regula el régimen urbanístico del suelo y el planeamiento en la Comunidad de Madrid.",
      "El planeamiento general se compone de las Normas Subsidiarias y los Planes Generales de Ordenación Urbana (art. 29 Ley 9/2001), entre otros instrumentos.",
      "Los Planes Parciales y los Planes Especiales son instrumentos de planeamiento de desarrollo (arts. 40-50 Ley 9/2001)."
    ]
  },
  {
    id: 30, bloque: 1, corto: "Licencias urbanísticas, declaraciones responsables y disciplina",
    titulo: "Licencias urbanísticas, declaraciones responsables y disciplina urbanística",
    leyes: "Ley 9/2001 (arts. 150-210) · Ley 39/2015",
    resumen: "Actos de intervención: licencias y declaraciones responsables, protección de la legalidad y sanciones.",
    partes: [
      { id: "30a", estudiar: "la Ley 9/2001 del Suelo de la Comunidad de Madrid: licencias urbanísticas y declaraciones responsables", titulo: "Licencias urbanísticas y declaraciones responsables", detalle: "Ley 9/2001: actos de intervención urbanística · licencias de obra y de primera ocupación · declaración responsable y comunicación previa · plazos de resolución y silencio · órganos competentes." },
      { id: "30b", estudiar: "la Ley 9/2001 del Suelo de la Comunidad de Madrid: disciplina urbanística y protección de la legalidad", titulo: "Disciplina urbanística y protección de la legalidad", detalle: "Ley 9/2001: inspección urbanística · órdenes de ejecución y demolición · restablecimiento de la legalidad · infracciones y sanciones urbanísticas · procedimiento sancionador." }
    ],
    claves: [
      "Están sujetas a licencia urbanística las obras de edificación, las demoliciones, las instalaciones y las actividades cuando así lo prevea la Ley 9/2001 (arts. 150 y ss.).",
      "La declaración responsable permite realizar la actividad u obra declarada desde su presentación, sin perjuicio de las potestades de comprobación posteriores del Ayuntamiento.",
      "La acción pública urbanística permite a cualquier ciudadano exigir el cumplimiento de la legislación urbanística (art. 177 Ley 9/2001)."
    ]
  },

  // ============ BLOQUE II ============
  {
    id: 31, bloque: 2, corto: "Informática básica",
    titulo: "Informática básica",
    leyes: "Hardware · Software · Sistemas operativos · Seguridad",
    resumen: "Componentes del ordenador, sistemas operativos, almacenamiento, redes y seguridad básica.",
    partes: [
      { id: "31a", estudiar: "hardware, software, sistemas operativos, almacenamiento, redes y seguridad informática", titulo: "Hardware, software, sistemas operativos y seguridad", detalle: "Conceptos de informática · hardware: CPU, memoria RAM, periféricos · software: sistema y aplicaciones · sistemas operativos · almacenamiento · redes · seguridad informática y antivirus." }
    ],
    claves: [
      "Hardware: componentes físicos del ordenador (CPU, memoria, placa base, periféricos). Software: programas y sistema operativo.",
      "La memoria RAM es volátil: pierde su contenido al apagar el ordenador; la ROM es de solo lectura.",
      "Periféricos de entrada: teclado, ratón, escáner; de salida: monitor, impresora, altavoces; de entrada/salida: pantalla táctil, módem."
    ]
  },
  {
    id: 32, bloque: 2, corto: "El entorno Windows",
    titulo: "El entorno Windows",
    leyes: "Windows 11 · Escritorio, menú Inicio, ventanas y configuración",
    resumen: "Escritorio, menú Inicio, barra de tareas, ventanas, accesorios y Panel de control.",
    partes: [
      { id: "32a", estudiar: "Windows 11: escritorio, menú Inicio, barra de tareas, ventanas y configuración", titulo: "Escritorio, menú Inicio, ventanas y configuración", detalle: "Versiones de Windows · escritorio e iconos · menú Inicio · barra de tareas · ventanas y cuadros de diálogo · Explorador · Panel de control y Configuración · accesorios." }
    ],
    claves: [
      "El escritorio es la pantalla principal de trabajo; la barra de tareas muestra el botón Inicio, los programas abiertos y el área de notificación.",
      "Atajos de teclado: Ctrl+C copiar, Ctrl+V pegar, Ctrl+X cortar, Ctrl+Z deshacer, Alt+Tab cambiar de ventana, Ctrl+Shift+Esc abrir el Administrador de tareas.",
      "El menú Inicio permite abrir aplicaciones, acceder a la configuración y apagar o reiniciar el equipo."
    ]
  },
  {
    id: 33, bloque: 2, corto: "El explorador de Windows",
    titulo: "El explorador de Windows",
    leyes: "Explorador de archivos · Carpetas · Archivos · Búsqueda",
    resumen: "Organización de carpetas y archivos, extensiones, búsqueda, papelera y accesos directos.",
    partes: [
      { id: "33a", estudiar: "el Explorador de archivos: carpetas, archivos, extensiones, búsqueda, papelera y accesos directos", titulo: "El Explorador de Windows: carpetas, archivos y búsqueda", detalle: "El Explorador de archivos · unidades y carpetas · archivos y extensiones · operaciones con archivos · búsqueda y filtros · papelera de reciclaje · accesos directos · bibliotecas." }
    ],
    claves: [
      "El Explorador de archivos (Windows+E) permite navegar por carpetas y unidades, copiar, mover, eliminar y renombrar archivos.",
      "La papelera de reciclaje almacena temporalmente los archivos eliminados y permite restaurarlos; los archivos eliminados con Shift+Supr se borran definitivamente.",
      "Las extensiones identifican el tipo de archivo: .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .pdf, .txt, .jpg, .zip."
    ]
  },
  {
    id: 34, bloque: 2, corto: "Procesadores de texto: Word 2021",
    titulo: "Procesadores de texto: Word 2021",
    leyes: "Microsoft Word 2021 · Interfaz, formato, estilos, tablas y revisión",
    resumen: "Edición y formato de documentos, estilos, tablas, imágenes, revisión, impresión y combinación de correspondencia.",
    partes: [
      { id: "34a", estudiar: "Word 2021: interfaz, formato, estilos, listas, tablas, imágenes y secciones", titulo: "Word 2021: interfaz, formato, estilos y objetos", detalle: "Pestañas y cinta de opciones · creación y guardado · formato de fuente y párrafo · estilos y temas · listas y numeración · tablas · imágenes y formas · encabezados, pies y números de página · secciones." },
      { id: "34b", estudiar: "Word 2021: revisión, impresión, combinación de correspondencia y protección de documentos", titulo: "Word 2021: revisión, impresión y combinación de correspondencia", detalle: "Revisión ortográfica y gramatical · control de cambios y comentarios · buscar y reemplazar · configuración de página e impresión · correspondencia: cartas, etiquetas y sobres · proteger documento." }
    ],
    claves: [
      "La combinación de correspondencia une un documento principal con un origen de datos (tabla de Excel, lista de Access...) para generar cartas, etiquetas o sobres personalizados.",
      "Los estilos permiten aplicar formato de forma uniforme y generar índices y tablas de contenido automáticos.",
      "Vista de impresión: Ctrl+P; guardar: Ctrl+G; buscar: Ctrl+B; reemplazar: Ctrl+H."
    ]
  },
  {
    id: 35, bloque: 2, corto: "Hojas de cálculo: Excel 2021",
    titulo: "Hojas de cálculo: Excel 2021",
    leyes: "Microsoft Excel 2021 · Celdas, fórmulas, funciones, gráficos",
    resumen: "Celdas y rangos, referencias, fórmulas y funciones, formato, ordenar y filtrar, gráficos y tablas.",
    partes: [
      { id: "35a", estudiar: "Excel 2021: celdas, referencias, fórmulas y funciones básicas", titulo: "Excel 2021: celdas, fórmulas y funciones", detalle: "Libro y hojas · celdas, filas y columnas · referencias relativas, absolutas y mixtas · operadores · fórmulas y funciones básicas: SUMA, PROMEDIO, MAX, MIN, CONTAR, SI, BUSCARV · errores." },
      { id: "35b", estudiar: "Excel 2021: formato, ordenar y filtrar, tablas, gráficos y tablas dinámicas", titulo: "Excel 2021: formato, ordenar/filtrar, gráficos y tablas", detalle: "Formato de celdas · formatos condicionales · ordenar y filtrar · tablas · gráficos · inmovilizar paneles · impresión y configuración de página · tablas dinámicas (introducción)." }
    ],
    claves: [
      "Toda fórmula comienza por el signo =; las referencias absolutas se escriben con $ (por ejemplo, $A$1) para que no cambien al copiar.",
      "Funciones: =SUMA(A1:A10), =PROMEDIO(rango), =CONTAR.SI(rango;criterio), =SI(condición;valor_si_verdadero;valor_si_falso), =BUSCARV(valor;rango;columna;ordenado).",
      "Ctrl+Inicio lleva a la celda A1; F2 edita la celda; Ctrl+Mayús+L activa o desactiva los filtros."
    ]
  },
  {
    id: 36, bloque: 2, corto: "Bases de datos: Access 2019",
    titulo: "Bases de datos: Access 2019",
    leyes: "Microsoft Access 2019 · Tablas, relaciones, consultas, formularios e informes",
    resumen: "Conceptos de base de datos relacional, objetos de Access, tipos de datos, claves y consultas.",
    partes: [
      { id: "36a", estudiar: "Access 2019: tablas, relaciones, consultas, formularios e informes", titulo: "Access 2019: tablas, relaciones, consultas, formularios e informes", detalle: "Concepto de base de datos relacional · objetos: tablas, consultas, formularios, informes · tipos de datos · clave principal y claves externas · relaciones · consultas de selección · formularios e informes." }
    ],
    claves: [
      "Objetos de una base de datos de Access: tablas (almacenan los datos), consultas (preguntan y filtran), formularios (introducen y muestran datos) e informes (presentan los datos para imprimir).",
      "La clave principal es un campo que identifica de forma única cada registro de una tabla; no admite valores repetidos ni nulos.",
      "Una consulta de selección recupera datos de una o varias tablas según unos criterios (por ejemplo, una consulta de parámetros)."
    ]
  },
  {
    id: 37, bloque: 2, corto: "Correo electrónico: Outlook 2021",
    titulo: "Correo electrónico: Outlook 2021",
    leyes: "Microsoft Outlook 2021 · Correo, carpetas, contactos, calendario y reglas",
    resumen: "Gestión del correo, carpetas, contactos, calendario, tareas, reglas y firma.",
    partes: [
      { id: "37a", estudiar: "Outlook 2021: correo, carpetas, contactos, calendario, tareas y reglas", titulo: "Outlook 2021: correo, carpetas, contactos y calendario", detalle: "Interfaz de Outlook · bandeja de entrada y carpetas · enviar, responder y reenviar · archivos adjuntos · contactos · calendario y citas · tareas · reglas y firma · búsqueda." }
    ],
    claves: [
      "CC (con copia) envía una copia visible a otros destinatarios; CCO (con copia oculta) los envía sin que lo vean los demás destinatarios.",
      "Las carpetas permiten clasificar los correos; las reglas permiten mover, eliminar o marcar automáticamente los mensajes que cumplan condiciones.",
      "En Outlook, la vista Calendario permite crear citas y reuniones; los contactos se guardan en la libreta de direcciones."
    ]
  },
  {
    id: 38, bloque: 2, corto: "La Red Internet",
    titulo: "La Red Internet",
    leyes: "Origen · Protocolos · Servicios · Navegadores · Seguridad",
    resumen: "Concepto y origen de Internet, protocolos, servicios, navegadores, búsquedas y seguridad.",
    partes: [
      { id: "38a", estudiar: "Internet: origen, protocolos TCP/IP, servicios, navegadores, DNS y seguridad", titulo: "Internet: origen, protocolos, servicios y navegadores", detalle: "Origen y evolución de Internet · protocolos TCP/IP, HTTP/HTTPS, FTP, SMTP/POP/IMAP · direcciones IP y DNS · servicios: web, correo, transferencia de archivos, mensajería · navegadores · buscadores · seguridad y firma electrónica." }
    ],
    claves: [
      "Internet es una red mundial de redes interconectadas que utiliza la familia de protocolos TCP/IP.",
      "HTTP/HTTPS es el protocolo de la web; HTTPS incorpora cifrado. FTP se usa para transferir archivos; SMTP para enviar correo y POP3/IMAP para recibirlo.",
      "El DNS traduce los nombres de dominio (por ejemplo, guadarrama.es) en direcciones IP; el navegador es el programa que interpreta las páginas web (HTML)."
    ]
  }
];

// Enlaces al temario de vence.es
TEMAS.forEach(t => { t.enlaceVence = VENCE_BASE + t.id; });

// Festivos para acceso rápido desde plan.js
const FESTIVOS = new Set(CONVOCATORIA.festivos);
