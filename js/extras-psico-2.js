// Psicotécnico · Verbal y atención (sin penalización: solo cuentan los aciertos)
PSICOTECNICO.push(
  // ---------- VERBAL ----------
  { cat: "Verbal", p: "LIBRO : LEER :: PIANO : ...", o: ["tocar", "escribir", "escuchar"], c: 0, e: "La relación es «objeto : acción que se realiza con él». Un libro se lee; un piano se toca." },
  { cat: "Verbal", p: "PERRO : LADRIDO :: GATO : ...", o: ["maullido", "rugido", "aullido"], c: 0, e: "El ladrido es la voz del perro; el maullido es la voz del gato. El rugido es del león y el aullido del lobo." },
  { cat: "Verbal", p: "AGUA : SED :: COMIDA : ...", o: ["hambre", "saciedad", "sed"], c: 0, e: "El agua calma la sed; la comida calma el hambre." },
  { cat: "Verbal", p: "MÉDICO : HOSPITAL :: PROFESOR : ...", o: ["escuela", "museo", "juzgado"], c: 0, e: "El médico trabaja en el hospital; el profesor trabaja en la escuela." },
  { cat: "Verbal", p: "DÍA : NOCHE :: LUZ : ...", o: ["oscuridad", "claridad", "bombilla"], c: 0, e: "Día y noche son términos opuestos; luz y oscuridad también." },
  { cat: "Verbal", p: "Sinónimo de «efímero»:", o: ["pasajero", "duradero", "eterno"], c: 0, e: "«Efímero» significa que dura poco tiempo; sus sinónimos son pasajero, fugaz, transitorio. Los otros dos son antónimos." },
  { cat: "Verbal", p: "Antónimo de «diligente»:", o: ["negligente", "cuidadoso", "atento"], c: 0, e: "«Diligente» significa cuidadoso, solícito y rápido en hacer las cosas; su antónimo es negligente (descuidado, desidioso)." },
  { cat: "Verbal", p: "Sinónimo de «coadyuvar»:", o: ["contribuir", "impedir", "estorbar"], c: 0, e: "«Coadyuvar» significa colaborar o contribuir junto con otro a la consecución de algo. Sus antónimos serían impedir o estorbar." },
  { cat: "Verbal", p: "Antónimo de «pródigo»:", o: ["tacaño", "espléndido", "generoso"], c: 0, e: "«Pródigo» es quien gasta con exceso o derrocha; su antónimo es tacaño (o ahorrador). Espléndido y generoso son sinónimos aproximados." },
  { cat: "Verbal", p: "Sinónimo de «ubicuo»:", o: ["omnipresente", "ausente", "escaso"], c: 0, e: "«Ubicuo» significa que está presente en todas partes al mismo tiempo; su sinónimo es omnipresente." },
  { cat: "Verbal", p: "Antónimo de «sucinto»:", o: ["detallado", "breve", "conciso"], c: 0, e: "«Sucinto» significa breve, conciso, resumido; su antónimo es detallado o extenso." },
  { cat: "Verbal", p: "Sinónimo de «anuencia»:", o: ["consentimiento", "rechazo", "desacuerdo"], c: 0, e: "«Anuencia» es el consentimiento o beneplácito de alguien para que se haga algo." },
  { cat: "Verbal", p: "Sinónimo de «baladí»:", o: ["trivial", "importante", "fundamental"], c: 0, e: "«Baladí» significa de poca importancia, trivial o insignificante." },
  { cat: "Verbal", p: "Antónimo de «exiguo»:", o: ["abundante", "escaso", "mínimo"], c: 0, e: "«Exiguo» significa insuficiente, escaso, muy pequeño; su antónimo es abundante o copioso." },
  { cat: "Verbal", p: "Sinónimo de «preterido»:", o: ["postergado", "preferido", "elegido"], c: 0, e: "«Preterido» significa dejado a un lado, postergado u omitido; los otros dos son antónimos." },

  // ---------- ATENCIÓN ----------
  { cat: "Atención", p: "¿Cuál de las siguientes palabras va primero por orden alfabético?", o: ["Epígrafe", "Episcopal", "Episodio"], c: 0, e: "Las tres empiezan por «epi-»: epígrafe (g), episcopal (s+c) y episodio (s+o). Como g va antes que s, «epígrafe» es la primera." },
  { cat: "Atención", p: "¿Cuál de los siguientes números está más próximo a 100?", o: ["98", "89", "112"], c: 0, e: "98 está a 2 unidades de 100; 112 está a 12; 89 está a 11." },
  { cat: "Atención", p: "¿Cuántas palabras de la frase «La administración pública debe servir con eficacia a los ciudadanos» tienen más de 8 letras?", o: ["2", "3", "1"], c: 0, e: "«Administración» (14 letras) y «ciudadanos» (10 letras). «Eficacia» tiene 8 letras justas, por lo que no supera el límite; «pública» tiene 7." },
  { cat: "Atención", p: "Si las letras del alfabeto se numeran 1=A, 2=B, 3=C..., ¿qué número corresponde a la letra N?", o: ["14", "13", "15"], c: 0, e: "A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, J=10, K=11, L=12, M=13, N=14." },
  { cat: "Atención", p: "¿Cuántas letras «a» hay en la palabra «administrativa»?", o: ["3", "2", "4"], c: 0, e: "a-d-m-i-n-i-s-t-r-a-t-i-v-a: hay tres letras «a» (en las posiciones 1, 10 y 14)." },
  { cat: "Atención", p: "¿Cuál de los siguientes elementos NO pertenece al mismo grupo que los demás?", o: ["Martillo", "Círculo", "Cuadrado"], c: 0, e: "Círculo y cuadrado son figuras geométricas; el martillo es una herramienta." },
  { cat: "Atención", p: "¿Cuántos números pares hay entre 1 y 20, ambos incluidos?", o: ["10", "9", "11"], c: 0, e: "Los números pares son 2, 4, 6, 8, 10, 12, 14, 16, 18 y 20: en total, 10." },
  { cat: "Atención", p: "Si hoy es jueves, ¿qué día de la semana será dentro de 10 días?", o: ["Domingo", "Sábado", "Lunes"], c: 0, e: "10 días = 1 semana + 3 días. Jueves + 3 días = domingo." }
);
