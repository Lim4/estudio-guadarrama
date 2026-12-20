# Mi plan de estudio · Auxiliar Administrativo — Ayuntamiento de Guadarrama

Web de planificación para preparar la oposición de **Auxiliar Administrativo/a del Ayuntamiento de Guadarrama** (OEP 2026, 17 plazas, subgrupo C2, oposición libre, BOE-A-2026-23718).

**Acceso desde el móvil y el PC:** <https://lim4.github.io/estudio-guadarrama/>

La web publicada es solo la aplicación (HTML, CSS y JavaScript): **no contiene tu progreso**. Tu progreso vive en el almacén local de cada navegador y, si activas la sincronización, en un repositorio **privado** de GitHub (`Lim4/guadarrama-progreso`) al que solo accedes con tu token.

Es una web **autocontenida**: no necesita servidor ni instalación. Solo abre `index.html` con doble clic en Chrome, Edge o Firefox. Solo usa internet si activas la **sincronización entre dispositivos** o si la alojas en un dominio.

---

## Cómo se usa (en 30 segundos)

1. **Abre `index.html`**. Te llevas directamente a la vista **Hoy**.
2. Cada día tiene una **sesión principal** (estudiar una parte del tema + mini test, o un test, repaso o simulacro) y una **práctica diaria** de 15 minutos (4 preguntas de ortografía, psicotécnico o repaso).
3. Pulsa **📖 Estudiar**: verás las claves del tema y el enlace a tu temario de vence.es. Cuando termines, pulsa **He estudiado** y luego **📝 Hacer mini test**. Al corregirlo, la sesión queda hecha.
4. Haz la **práctica diaria**. Cuando completas *todo* lo del día, el día se pone **en verde ✓** en el calendario.
5. Si un día tienes poco tiempo, pulsa **⚡ Modo exprés**: te da la sesión mínima priorizada (claves + mini test).

Tu progreso se guarda solo en el almacén local de **este navegador**. No se envía a ningún sitio salvo que tú actives la **sincronización con GitHub** (Ajustes → Sincronización entre dispositivos), que lo guarda en un repositorio privado tuyo para tenerlo igual en el PC y en el móvil.

---

## Qué hay en cada vista

| Vista | Para qué sirve |
|---|---|
| **☀️ Hoy** | Lo que toca hoy, paso a paso: sesión principal, práctica diaria, modo exprés y avisos (fecha de examen, atrasos...). |
| **🗓️ Calendario** | Mes completo (lunes a domingo). Días en verde = completados, ámbar = parciales, domingos y festivos de descanso. Pulsa cualquier día para ver o hacer sus sesiones. |
| **📚 Temario** | Los 38 temas (30 jurídicos + 8 de ofimática), sus partes, claves y enlace a vence.es. Puedes lanzar tests por tu cuenta. |
| **✅ Tests** | Tests por tema (completo o mini test esencial), 6 repasos, repaso de tus puntos débiles y prácticas rápidas de ortografía, psicotécnico y test relámpago. |
| **⏱️ Simulacros** | Los 4 simulacros oficiales con tiempo y baremo real: Bloque I, Bloque II, Ortografía (test + texto) y Psicotécnico. |
| **📈 Progreso** | Días completados, temas, dominio por bloques y por tema, evolución de simulacros, historial y copia de seguridad. |
| **📢 Convocatoria** | Datos oficiales, las 4 pruebas eliminatorias, hitos publicados y enlaces. |
| **⚙️ Ajustes** | Fecha de inicio, fecha de examen, horas al día, festivos, domingos, recálculo del plan, copia de seguridad y sincronización PC–móvil. |

---

## Cómo se calcula el plan

- **Inicio:** domingo 20 de diciembre de 2026. Continúa el Tema 1 donde lo dejaste: **parte C** (el refrendo del **art. 64** y las Cortes Generales, arts. 65–96). La parte B (arts. 56–63) ya está marcada como hecha.
- **Lunes a sábado** hay sesiones; **domingo** es de descanso (salvo el día de inicio). Se saltan los **festivos nacionales y de Madrid** de 2026–2028.
- **2 h/día (por defecto)** = 1 sesión principal + práctica diaria. Si pones más horas en Ajustes: 3,5–5 h → 2 sesiones principales; 6 h o más → 3.
- **Sábados = ofimática.** Los temas 31 a 38 se estudian un sábado cada uno (estudio + test).
- **Ortografía y psicotécnico NO son opcionales:** todos los ejercicios son eliminatorios. Por eso hay práctica diaria rotatoria (orto / psico / relámpago) y simulacros específicos.
- **Fases:** temario jurídico (temas 1–30) con tests → repasos rep1–rep6 → 4 simulacros (B2, ortografía, psicotécnico, B1) → **ciclo final** continuo de simulacros y repasos de puntos débiles hasta que se publique la fecha del examen.
- **Plan base sin fecha:** cubre contenido + repasos + simulacros hasta principios de mayo de 2027 y después el ciclo final hasta el 18 de julio de 2027.
- **El plan está congelado** en el navegador: si un día no puedes hacer la sesión, no se mueve nada solo. Cuando cambies la fecha de examen o las horas, se **redistribuye lo pendiente desde hoy** conservando lo ya hecho.

### Baremos oficiales que aplican los tests

| Prueba | Preguntas | Tiempo | Acierto | Error | En blanco | Máximo | Mínimo |
|---|---|---|---|---|---|---|---|
| Bloque I (jurídico) | 80 | 80 min | +0,625 | −0,20 | −0,05 | 50 | **25** |
| Bloque II (ofimática) | 30 | 30 min | +1,00 | −0,25 | −0,10 | 30 | **15** |
| Ortografía (test) | 20 | 45 min | +0,50 | −0,10 | −0,05 | 10 | **5** |
| Ortografía (texto con 20 faltas) | — | (incluido) | — | −0,75 por falta no encontrada | — | 10 | **5** |
| Psicotécnico | 50 | 50 min | +1,00 | 0 | 0 | 50 | **25** |

Los mini tests y tests de tema usan el mismo baremo de forma proporcional y muestran la nota **sobre 10**.

---

## Cuando el Ayuntamiento publique la fecha del examen

**La web la aplica sola, sin que toques nada.** Funciona así:

1. **Vigilancia diaria automática:** una tarea programada revisa cada día a las 9:00 la web del Ayuntamiento (Empleo y formación) y vence.es. Si detecta enlaces nuevos o menciones con fechas (lista de admitidos, tribunal, fecha del examen), avisa a la sesión de OpenCode para que verifique la fuente oficial, escriba la fecha en `js/convocatoria.js` y, si la carpeta es un repositorio git, haga commit y push para actualizar la web publicada.
2. **La web la aplica al abrirse:** al arrancar, `aplicarFechaExamenOficial()` lee `CONVOCATORIA.fechaExamen`. Si hay una fecha nueva:
   - la guarda en tus ajustes (`fechaExamen` y `fechaExamenOficial`) y **recalcula el plan desde hoy** conservando lo que ya has hecho;
   - te muestra un aviso con el resultado (si con tus horas te da tiempo o si necesitas más horas al día, con el botón para aplicarlas);
   - marca el día del examen en el calendario.
   - Si más adelante quitas la fecha a mano en Ajustes, no se vuelve a imponer en cada carga; solo se reaplicará si se publica una fecha distinta (una rectificación).
3. **También a mano:** pulsa **📅 Fecha examen** (arriba a la derecha) o ve a **Ajustes**, elige la fecha y pulsa **Guardar y recalcular**.
4. **Si aún no hay fecha:** no toques nada; el plan base sigue avanzando hasta el 18 de julio de 2027.

---

## Estudiar en el PC y en el móvil (sincronización)

La web se puede abrir desde donde quieras (en el PC con doble clic en `index.html`, o desde un dominio si la publicas). Lo que hace que **el progreso sea el mismo en los dos dispositivos** es la sincronización:

- Se configura una sola vez en **Ajustes → Sincronización entre dispositivos** (y se repite en el otro dispositivo).
- Usa un **repositorio privado de GitHub** tuyo con un archivo `estado-guadarrama.json`. El repositorio, la rama, la ruta y el **token fine-grained** (permiso *Contents: Read and write* sobre ese repositorio) se guardan solo en el almacén local de cada navegador; no van dentro del progreso ni de las copias exportadas.
- **Qué hace por ti:**
  - Al completar una sesión, un test o un simulacro, sube el progreso solo (a los ~1,5 s).
  - Al abrir la web en el otro dispositivo (o al volver a la pestaña), descarga el progreso si la nube ha avanzado y este dispositivo no tiene cambios pendientes.
  - Si los dos dispositivos han cambiado cosas desde la última sincronización, no pisa nada: te muestra un aviso para elegir **«Usar el de la nube»** o **«Conservar este dispositivo»**.
  - Si desconectas el móvil o el PC de la red, sigues estudiando con el progreso local; al recuperar conexión se sincroniza.
- **Botones manuales** en Ajustes: *Sincronizar ahora*, *Subir este dispositivo*, *Descargar de la nube* y *Desconectar* (desconectar no borra nada).
- **Seguridad:** el token solo se envía a `api.github.com`, la web comprueba que el repositorio sea privado antes de conectar y nunca se muestra en pantalla. Si algún día quieres revocarlo, bórralo en GitHub.
- **Tamaño:** a la nube se suben como máximo los 60 tests más recientes (con los 10 primeros fallos de cada uno). Todo lo esencial (dosis estudiadas, dominio por unidad, notas de tests y simulacros) va completo. Si el archivo superara ~850 KB se recorta solo lo prescindible (fallos y plan); el plan se regenera al descargar.

### Cómo activar la sincronización (solo falta el token)

El repositorio privado ya está creado: **`Lim4/guadarrama-progreso`** (rama `main`, archivo `estado-guadarrama.json`). Solo tienes que crear el token y pegarlo en cada dispositivo:

1. Entra en <https://github.com/settings/personal-access-tokens/new>, elige **Fine-grained token**, limita el acceso **solo al repositorio `guadarrama-progreso`** y dale el permiso **Contents → Read and write**. Genera y copia el token (no lo compartas con nadie).
2. En la web: **Ajustes → Sincronización entre dispositivos**, escribe `Lim4/guadarrama-progreso`, la rama `main`, el archivo `estado-guadarrama.json` y el token, y pulsa **Probar y conectar**.
3. En el móvil, abre <https://lim4.github.io/estudio-guadarrama/>, entra en Ajustes → Sincronización y pega los mismos datos. El progreso se descargará solo.

> Si algún día quieres cambiar de repositorio, puedes crear otro privado con un README y usar su nombre en el paso 2.

> **Importante:** la sincronización del progreso es independiente de que la web esté alojada en un dominio. Publicar la web solo sirve para tener una URL cómoda a la que entrar desde el móvil y el PC; no sincroniza nada por sí solo.

### Publicación en GitHub Pages

- La web se publica desde el repositorio **público** `Lim4/estudio-guadarrama` (rama `main`, carpeta raíz) con GitHub Pages: <https://lim4.github.io/estudio-guadarrama/>.
- El repositorio público solo contiene el código de la aplicación (sin datos personales, sin progreso y sin tokens): cualquiera puede ver o copiar la web, pero **no puede modificarla** ni tocar tu progreso. Solo el dueño de la cuenta puede subir cambios.
- Cuando la vigilancia diaria actualice `js/convocatoria.js` con la fecha del examen, la automatización hace commit y push a este repositorio y GitHub Pages se actualiza solo en uno o dos minutos.
- Para publicar cambios manuales: `git add -A`, `git commit -m "..."` y `git push`.

## Copia de seguridad

- **Exportar progreso** (Ajustes o Progreso) descarga un archivo `.json` con todo tu estado.
- **Importar progreso** lo restaura en otro navegador u ordenador.
- **Borrar todo** reinicia el plan (conserva tus ajustes).

Haz una exportación de vez en cuando: si borras los datos del navegador, se pierde el progreso local.

---

## Archivos del proyecto

```
estudio-guadarrama/
├── index.html                 Estructura y orden de scripts
├── README.md                  Este archivo
├── css/
│   └── estilos.css            Estilos (claro/oscuro, responsive)
└── js/
    ├── convocatoria.js        Datos oficiales, pruebas, hitos, enlaces y festivos
    ├── temario.js             38 temas: partes, claves, leyes y enlace a vence.es
    ├── preguntas-b1-1..6.js   200 preguntas del bloque jurídico (con esenciales k:1)
    ├── preguntas-b2-1..2.js   65 preguntas de ofimática
    ├── extras-orto.js         25 preguntas de ortografía + 3 textos con 20 faltas cada uno
    ├── extras-psico-1..2.js   65 preguntas de psicotécnico (series, cálculo, lógica, verbal, atención)
    ├── plan.js                Generador del plan, baremos, selección de preguntas y viabilidad
    ├── app.js                 Estado, localStorage, router, modales, fecha oficial y acciones comunes
    ├── sync.js                Sincronización PC–móvil con un repositorio privado de GitHub
    ├── motor-test.js          Motor de tests: cronómetro, corrección, ortografía con texto, resultados
    ├── vista-hoy.js           Vista Hoy y tarjeta de sesión reutilizable
    ├── vista-calendario.js    Calendario mensual y modal por día
    ├── vista-temario.js       Lista de temas y detalle
    ├── vista-tests.js         Catálogo de tests, repasos y prácticas
    ├── vista-simulacros.js    Simulacros oficiales y detalle de resultados
    ├── vista-progreso.js      Estadísticas, dominio, historial y copia de seguridad
    ├── vista-convocatoria.js  Vista de convocatoria
    ├── vista-ajustes.js       Ajustes y recálculo
    └── arranque.js            Arranque, router, teclado y eventos globales
```

### Para mantenerla

- **Cambios en la convocatoria** (fecha, tribunal, lista de admitidos, nuevos enlaces): edita `js/convocatoria.js`. Para que la web aplique la fecha sola, escribe `fechaExamen: "AAAA-MM-DD"`, `fechaExamenFuente` (URL oficial) y `fechaExamenActualizada` (`dd/mm/aaaa`); al abrirse, la web la aplica y recalcula el plan. El campo `actualizado` de `CONVOCATORIA` muestra la fecha de la última revisión en la vista Convocatoria.
- **Preguntas:** cada pregunta tiene `{ t: tema, p: enunciado, o: [3 opciones], c: índice correcto (0–2), e: explicación, k: 1 si es esencial }`. Las de psicotécnico usan `cat` en lugar de `t`; las de ortografía no llevan `t/k`.
- **Temario:** `TEMAS` incluye `id`, `bloque`, `corto`, `titulo`, `leyes`, `resumen`, `partes` (con `id`, `titulo`, `detalle`, `hecha` si ya estaba estudiada), `claves` y `enlaceVence`.
- **Tu progreso no se toca** al editar los archivos. Si cambias la estructura del temario o del plan (por ejemplo, al mover el art. 64 a otra parte), sube `VERSION_ESTRUCTURA` en `js/app.js`: la web regenera el calendario desde el inicio conservando dosis, tests y unidades ya hechos.

---

## Fuentes oficiales

- BOE: <https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-23718>
- BOCM (convocatoria y corrección): <https://www.bocm.es/bocm-20261026-85> · <https://www.bocm.es/bocm-20261106-74>
- Bases (PDF): <http://www.guadarrama.es/docs/anuncios/1.1%20BASES%20AUX.%20ADMINISTRATIVO%20DEFINITIVAS%20V2-%20copia.pdf>
- Empleo y formación del Ayuntamiento: <https://www.guadarrama.es/contents/index3.php?id=41>
- Ficha y tests en vence.es: <https://www.vence.es/auxiliar-administrativo-ayuntamiento-de-guadarrama>

> Web personal de estudio, sin relación oficial con el Ayuntamiento. Comprueba siempre las bases y las publicaciones oficiales.
