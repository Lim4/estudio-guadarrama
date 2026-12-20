// Psicotécnico · Series, cálculo y razonamiento lógico (sin penalización: solo cuentan los aciertos)
const PSICOTECNICO = [];
PSICOTECNICO.push(
  // ---------- SERIES ----------
  { cat: "Series", p: "Continúe la serie: 2, 4, 8, 16, ...", o: ["32", "24", "20"], c: 0, e: "Cada número es el doble del anterior: 16 × 2 = 32." },
  { cat: "Series", p: "Continúe la serie: 3, 6, 12, 24, ...", o: ["48", "36", "42"], c: 0, e: "Cada término es el doble del anterior: 24 × 2 = 48." },
  { cat: "Series", p: "Continúe la serie: 1, 4, 9, 16, 25, ...", o: ["36", "30", "49"], c: 0, e: "Son los cuadrados de los números naturales: 1², 2², 3², 4², 5²... El siguiente es 6² = 36." },
  { cat: "Series", p: "Continúe la serie: 1, 1, 2, 3, 5, 8, ...", o: ["13", "12", "11"], c: 0, e: "Cada término es la suma de los dos anteriores (sucesión de Fibonacci): 5 + 8 = 13." },
  { cat: "Series", p: "Continúe la serie: 2, 5, 10, 17, 26, ...", o: ["37", "35", "36"], c: 0, e: "La serie es n² + 1: 1+1=2, 4+1=5, 9+1=10, 16+1=17, 25+1=26. El siguiente es 36 + 1 = 37." },
  { cat: "Series", p: "Continúe la serie: 100, 81, 64, 49, ...", o: ["36", "42", "25"], c: 0, e: "Son los cuadrados de 10, 9, 8, 7... El siguiente es 6² = 36." },
  { cat: "Series", p: "Continúe la serie: 3, 7, 15, 31, ...", o: ["63", "47", "62"], c: 0, e: "Cada término es el doble del anterior más 1: 3×2+1=7; 7×2+1=15; 15×2+1=31; 31×2+1=63." },
  { cat: "Series", p: "Continúe la serie: 5, 10, 9, 18, 17, ...", o: ["34", "33", "36"], c: 0, e: "Se alternan dos operaciones: multiplicar por 2 y restar 1. 5×2=10; 10−1=9; 9×2=18; 18−1=17; 17×2=34." },
  { cat: "Series", p: "Continúe la serie: 1, 8, 27, 64, ...", o: ["125", "100", "216"], c: 0, e: "Son los cubos de los números naturales: 1³, 2³, 3³, 4³... El siguiente es 5³ = 125." },
  { cat: "Series", p: "Continúe la serie: 2, 3, 5, 7, 11, 13, ...", o: ["17", "15", "19"], c: 0, e: "Son los números primos en orden: 2, 3, 5, 7, 11, 13, 17, 19..." },
  { cat: "Series", p: "Continúe la serie: 21, 20, 18, 15, 11, ...", o: ["6", "7", "8"], c: 0, e: "Se resta 1, luego 2, luego 3, luego 4... Al 11 hay que restarle 5: 11 − 5 = 6." },
  { cat: "Series", p: "Continúe la serie: 4, 9, 16, 25, 36, ...", o: ["49", "48", "64"], c: 0, e: "Son los cuadrados de 2, 3, 4, 5, 6... El siguiente es 7² = 49." },

  // ---------- CÁLCULO ----------
  { cat: "Cálculo", p: "¿Cuánto es el 15 % de 200?", o: ["30", "25", "35"], c: 0, e: "15 % de 200 = 0,15 × 200 = 30." },
  { cat: "Cálculo", p: "¿Cuánto es 0,25 × 80?", o: ["20", "25", "16"], c: 0, e: "0,25 equivale a 1/4; 80 ÷ 4 = 20." },
  { cat: "Cálculo", p: "¿Cuánto es 7 × 8 − 6?", o: ["50", "56", "42"], c: 0, e: "Primero la multiplicación: 7 × 8 = 56; después la resta: 56 − 6 = 50." },
  { cat: "Cálculo", p: "¿Cuánto es 144 ÷ 12?", o: ["12", "14", "11"], c: 0, e: "12 × 12 = 144, por lo que 144 ÷ 12 = 12." },
  { cat: "Cálculo", p: "¿Cuánto son las tres cuartas partes de 60?", o: ["45", "40", "50"], c: 0, e: "60 ÷ 4 = 15; 15 × 3 = 45." },
  { cat: "Cálculo", p: "¿Cuánto es 2³ + 3²?", o: ["17", "15", "12"], c: 0, e: "2³ = 8 y 3² = 9; 8 + 9 = 17." },
  { cat: "Cálculo", p: "¿Cuánto es el 25 % de 240?", o: ["60", "48", "72"], c: 0, e: "El 25 % es la cuarta parte: 240 ÷ 4 = 60." },
  { cat: "Cálculo", p: "¿Cuánto es el 12,5 % de 80?", o: ["10", "12", "8"], c: 0, e: "El 12,5 % es la octava parte: 80 ÷ 8 = 10." },
  { cat: "Cálculo", p: "¿Cuánto es 100 − 37 + 15?", o: ["78", "48", "88"], c: 0, e: "100 − 37 = 63; 63 + 15 = 78." },
  { cat: "Cálculo", p: "¿Cuánto es 5 × (9 − 4) + 10?", o: ["35", "30", "55"], c: 0, e: "Primero el paréntesis: 9 − 4 = 5; después 5 × 5 = 25; y por último 25 + 10 = 35." },
  { cat: "Cálculo", p: "Si 3 bolígrafos cuestan 1,80 €, ¿cuánto cuestan 5 bolígrafos?", o: ["3,00 €", "2,70 €", "2,40 €"], c: 0, e: "Cada bolígrafo cuesta 1,80 ÷ 3 = 0,60 €; 5 × 0,60 = 3,00 €." },
  { cat: "Cálculo", p: "Un empleado gana 1.200 € al mes y recibe una subida del 10 %. ¿Cuál será su nuevo sueldo?", o: ["1.320 €", "1.332 €", "1.302 €"], c: 0, e: "El 10 % de 1.200 es 120 €; 1.200 + 120 = 1.320 €." },
  { cat: "Cálculo", p: "¿Qué fracción de hora representan 45 minutos?", o: ["3/4", "2/3", "1/2"], c: 0, e: "45 minutos de 60 = 45/60 = 3/4 de hora." },
  { cat: "Cálculo", p: "Si 9 médicos atienden 54 pacientes en una hora, ¿cuántos atenderán 6 médicos en el mismo tiempo?", o: ["36", "81", "40"], c: 0, e: "Cada médico atiende 54 ÷ 9 = 6 pacientes; 6 × 6 = 36 pacientes." },
  { cat: "Cálculo", p: "¿Cuánto es el 20 % de 350?", o: ["70", "60", "75"], c: 0, e: "El 10 % de 350 es 35; el 20 % es 35 × 2 = 70." },
  { cat: "Cálculo", p: "¿Cuánto es 1/2 + 1/4?", o: ["3/4", "2/6", "1/6"], c: 0, e: "1/2 = 2/4; 2/4 + 1/4 = 3/4." },
  { cat: "Cálculo", p: "¿Cuál es la raíz cuadrada de 169?", o: ["13", "12", "14"], c: 0, e: "13 × 13 = 169, por lo que √169 = 13." },

  // ---------- LÓGICA ----------
  { cat: "Lógica", p: "Todos los funcionarios son empleados públicos. Algunos empleados públicos trabajan en oficinas. ¿Qué se puede concluir con certeza?", o: ["Nada cierto sobre si los funcionarios trabajan en oficinas", "Que todos los empleados públicos son funcionarios", "Que ningún funcionario trabaja en oficinas"], c: 0, e: "De dos premisas generales y particulares no se sigue ninguna conclusión válida sobre los funcionarios y las oficinas: podría haber funcionarios en oficinas o no." },
  { cat: "Lógica", p: "Si llueve, la calle se moja. La calle está mojada. ¿Qué se deduce?", o: ["No se puede deducir con certeza que haya llovido", "Ha llovido necesariamente", "Seguro que no ha llovido"], c: 0, e: "Es la falacia de afirmar el consecuente: la calle puede estar mojada por otras causas (riego, limpieza, etc.). Solo se deduce que si no está mojada, no ha llovido." },
  { cat: "Lógica", p: "Si estudio, apruebo. Si apruebo, celebro. Por tanto:", o: ["Si estudio, celebro", "Si celebro, estudio", "Si no estudio, no celebro"], c: 0, e: "Es un silogismo hipotético válido: estudio → apruebo → celebro. Las otras dos opciones invierten la implicación o niegan el antecedente." },
  { cat: "Lógica", p: "María es mayor que Ana y Ana es mayor que Luis. ¿Quién es el más joven?", o: ["Luis", "Ana", "María"], c: 0, e: "El orden de mayor a menor edad es María > Ana > Luis, por lo que Luis es el más joven." },
  { cat: "Lógica", p: "El padre de Juan es el hermano de mi padre. ¿Qué es Juan para mí?", o: ["Mi primo hermano", "Mi hermano", "Mi sobrino"], c: 0, e: "El hermano de mi padre es mi tío; el hijo de mi tío es mi primo hermano." },
  { cat: "Lógica", p: "En una fila de 10 personas, Ana ocupa la 5.ª posición desde delante. ¿En qué posición está desde atrás?", o: ["6.ª", "5.ª", "7.ª"], c: 0, e: "Posición desde atrás = total − posición desde delante + 1 = 10 − 5 + 1 = 6.ª." },
  { cat: "Lógica", p: "Si pasado mañana es miércoles, ¿qué día fue ayer?", o: ["Domingo", "Lunes", "Sábado"], c: 0, e: "Si pasado mañana es miércoles, mañana es martes y hoy es lunes; ayer fue domingo." },
  { cat: "Lógica", p: "Un reloj se adelanta 2 minutos cada hora. ¿Cuánto se adelantará en un día completo?", o: ["48 minutos", "24 minutos", "12 minutos"], c: 0, e: "2 minutos × 24 horas = 48 minutos." },
  { cat: "Lógica", p: "Cinco máquinas fabrican 5 piezas en 5 minutos. ¿Cuánto tardarán 100 máquinas en fabricar 100 piezas?", o: ["5 minutos", "100 minutos", "20 minutos"], c: 0, e: "Cada máquina fabrica una pieza en 5 minutos, así que 100 máquinas fabrican 100 piezas en 5 minutos." },
  { cat: "Lógica", p: "Si A es mayor que B y B es mayor que C, ¿cuál de estas afirmaciones es siempre verdadera?", o: ["A es mayor que C", "C es mayor que A", "A y C tienen la misma edad"], c: 0, e: "La relación «mayor que» es transitiva: si A > B y B > C, entonces A > C." },
  { cat: "Lógica", p: "En una urna hay 3 bolas rojas y 5 bolas azules. ¿Cuál es la probabilidad de sacar una bola roja?", o: ["3/8", "3/5", "5/8"], c: 0, e: "Casos favorables (3 rojas) entre casos posibles (8 bolas en total): 3/8." },
  { cat: "Lógica", p: "Un tren sale a las 8:45 h y tarda 2 horas y 40 minutos. ¿A qué hora llega?", o: ["11:25 h", "11:35 h", "10:25 h"], c: 0, e: "8:45 + 2:00 = 10:45; 10:45 + 0:40 = 11:25 h." },
  { cat: "Lógica", p: "Si todo A es B y ningún B es C, entonces:", o: ["Ningún A es C", "Algún A es C", "Todo C es A"], c: 0, e: "Si A está contenido en B y B no tiene ningún elemento en común con C, entonces A tampoco tiene ningún elemento en común con C." }
);
