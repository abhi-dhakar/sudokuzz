import type { LearningContentByCategory } from '../types';

/** Neutral Spanish guide copy for all six variants. */
export const esContent: LearningContentByCategory = {
    classic: {
        name: 'Clásico',
        title: 'Jugar al Sudoku clásico: reglas y guía ilustrada',
        description: 'Juega al Sudoku clásico online y aprende a resolverlo. Filas, columnas y cajas resaltadas, consejos para empezar, datos y respuestas a las preguntas más habituales.',
        intro: 'Un reto tranquilo con un objetivo claro: completar la cuadrícula con lógica. En un Sudoku clásico de 9×9, cada fila, cada columna y cada caja de 3×3 contienen los números del 1 al 9 exactamente una vez. Empieza por las pistas que ya están en el tablero y deduce tu siguiente jugada con lo que falta.',
        rule: 'Un número de cada uno en cada fila, columna y caja. Las pistas iniciales no cambian.',
        lessons: [
            { title: 'Lee una fila de izquierda a derecha', mode: 'row', legend: 'Una fila completa', caption: 'La fila verde contiene del 1 al 9. La casilla clara la completa con el 5.', text: 'Empieza por una fila casi completa. Anota los números que ya aparecen y compáralos con la serie del 1 al 9. Si solo falta un número, va en la casilla vacía. En el ejemplo se resalta toda la primera fila para que puedas seguirla de izquierda a derecha.', tip: 'Aquí, el 1, 2, 3, 4, 6, 7, 8 y 9 dejan una única posibilidad: el 5.' },
            { title: 'Mira la columna de arriba abajo', mode: 'column', legend: 'Una columna completa', caption: 'Sigue la columna resaltada en vertical. Su número que falta es el 9.', text: 'La misma regla funciona en vertical. Un número no puede repetirse en una columna, aunque las casillas estén en cajas distintas. Antes de escribir, revisa toda su columna y también su fila: lo que encaja en una dirección puede quedar descartado por la otra.', tip: 'Revisa las nueve casillas, no solo las tres que hay dentro de la caja actual.' },
            { title: 'Incluye la caja de 3×3', mode: 'box', legend: 'Una caja de 3×3', caption: 'La caja central es un grupo de nueve casillas. Cada número aparece una vez.', text: 'Las líneas más gruesas dividen un tablero de 9×9 en nueve cajas de 3×3. Cada caja también necesita la serie completa del 1 al 9. Combina la regla de la caja con las de fila y columna: el valor correcto debe cumplir los tres grupos a la vez.', tip: 'Usa las notas cuando siga habiendo más de un número posible.' },
        ],
        facts: [
            { value: '81', label: 'Casillas de una cuadrícula estándar', detail: 'Nueve filas multiplicadas por nueve columnas.' },
            { value: '27', label: 'Grupos que revisar', detail: 'Nueve filas, nueve columnas y nueve cajas.' },
            { value: '45', label: 'Suma de una unidad completa', detail: 'Los números del 1 al 9 suman 45.' },
        ],
        faqs: [
            { question: '¿Necesito matemáticas para resolver un Sudoku clásico?', answer: 'No hace falta calcular nada. Los números son símbolos y el puzzle se resuelve comprobando dónde puede ir cada símbolo sin repetirse.' },
            { question: '¿Cuál es la mejor primera jugada para empezar?', answer: 'Busca una fila, una columna o una caja con una sola casilla vacía. Si no hay ninguna, elige un grupo casi completo y descarta candidatos con las filas y columnas que lo cruzan.' },
            { question: '¿Puedo jugar en cuadrículas más pequeñas o más grandes?', answer: 'Sí. El Sudoku clásico de Sudokuzz admite tableros de 4×4, 6×6, 9×9, 12×12 y 16×16. Los símbolos y el tamaño de las cajas cambian según la medida elegida.' },
        ],
    },
    killer: {
        name: 'Killer',
        title: 'Jugar al Sudoku Killer: reglas de jaulas y consejos',
        description: 'Aprende Sudoku Killer con sumas de jaulas ilustradas, casillas resaltadas y ejemplos de filas y cajas. Juega online y descubre combinaciones, reglas y consejos.',
        intro: 'El Sudoku Killer une las reglas de filas, columnas y cajas con pequeños grupos de casillas llamados jaulas. Cada jaula tiene un total objetivo. Sus valores deben sumarlo sin repetir ningún número dentro de la jaula. Así reduces posibilidades combinando lógica de colocación y sumas sencillas.',
        rule: 'Sigue las reglas del Sudoku clásico, cumple la suma de cada jaula y no repitas ningún número dentro de una jaula.',
        lessons: [
            { title: 'Lee el número pequeño de la jaula', mode: 'cage', legend: 'Una jaula de dos casillas', caption: 'Las casillas delineadas forman una jaula con total 3: 1 + 2.', text: 'Un contorno discontinuo marca las casillas de una misma jaula. El número pequeño de su primera casilla es el total que hay que alcanzar, no un valor para esa casilla. Aquí, dos casillas suman 3, así que contienen el 1 y el 2. Su orden depende del resto del tablero.', tip: 'Una jaula puede cruzar el límite de una caja. Sigue su contorno, no las líneas más gruesas de las cajas.' },
            { title: 'Encuentra combinaciones antes que posiciones', mode: 'cage-combinations', legend: 'Una jaula con total 10', caption: 'Esta jaula de dos casillas suma 10. La colocación mostrada es 9 + 1.', text: 'Para una jaula de dos casillas que suma 10, las parejas posibles son 1 y 9, 2 y 8, 3 y 7 o 4 y 6. La pareja 5 y 5 no vale porque un número no puede repetirse dentro de la jaula. Revisa las filas y columnas que la cruzan para decidir qué pareja cabe de verdad.', tip: 'Separa las combinaciones posibles de la pregunta de qué casilla recibe cada número.' },
            { title: 'Conecta las jaulas con las reglas del Sudoku', mode: 'cage-peers', legend: 'Jaula y grupos que la cruzan', caption: 'La jaula está delineada; su fila y su caja aportan restricciones adicionales.', text: 'Una suma correcta no basta. Cada valor debe encajar también en su fila, su columna y su caja. En un tablero de 9×9, toda fila, columna o caja completa suma 45. Cuando las jaulas ocupan casi todo uno de estos grupos, restar sus totales a veces revela lo que queda.', tip: 'Usa el total 45 solo en una unidad completa del 1 al 9. Una jaula parcial puede salir de ella.' },
        ],
        facts: [
            { value: '45', label: 'El total del 1 al 9', detail: 'Útil cuando las jaulas reparten una fila, una columna o una caja completa.' },
            { value: '3', label: 'Menor suma de dos casillas', detail: 'Con números distintos, la pareja es 1 y 2.' },
            { value: '17', label: 'Mayor suma de dos casillas', detail: 'En un tablero de 9×9, la pareja solo puede ser 8 y 9.' },
        ],
        faqs: [
            { question: '¿Puede repetirse un número dentro de una jaula de Sudoku Killer?', answer: 'No. Aunque la suma cuadrara, los números de una misma jaula deben ser distintos. Las reglas de fila, columna y caja siguen aplicándose.' },
            { question: '¿La suma de la jaula cuenta como número del tablero?', answer: 'No. El total pequeño es una pista para todo el grupo delineado. En cada una de sus casillas sigues escribiendo un número normal.' },
            { question: '¿Por qué este Sudoku Killer incluye pistas iniciales?', answer: 'Sudokuzz combina jaulas con números fijos de partida. Esas pistas ayudan a conocer la variante mientras siguen vigentes las reglas de suma y de no repetición.' },
        ],
    },
    diagonal: {
        name: 'Diagonal',
        title: 'Jugar al Sudoku diagonal: reglas del Sudoku X',
        description: 'Juega al Sudoku diagonal y descubre el Sudoku X con tableros resaltados. Entiende las dos diagonales, la casilla central, las reglas clásicas y consejos.',
        intro: 'El Sudoku diagonal, también llamado Sudoku X, añade dos reglas al puzzle clásico. Las dos diagonales que unen las esquinas deben contener la serie completa de símbolos sin repeticiones. La X resaltada te da dos grupos más cuando filas, columnas y cajas no bastan.',
        rule: 'Cada fila, cada columna, cada caja y cada una de las dos diagonales principales contienen del 1 al 9 una sola vez.',
        lessons: [
            { title: 'Sigue la primera diagonal', mode: 'diagonal', legend: 'De arriba a la izquierda abajo a la derecha', caption: 'La diagonal principal va de la esquina superior izquierda a la inferior derecha.', text: 'Recorre las casillas resaltadas de una esquina a la opuesta. En un tablero de 9×9, esas nueve casillas deben contener del 1 al 9 exactamente una vez. Un número que ya está en esta línea no puede volver a aparecer a lo largo de ella, aunque las casillas estén en cajas distintas.', tip: 'Solo la diagonal completa de esquina a esquina es un grupo extra, no cualquier línea inclinada.' },
            { title: 'Revisa el otro brazo de la X', mode: 'anti-diagonal', legend: 'De arriba a la derecha abajo a la izquierda', caption: 'La segunda diagonal es un grupo aparte con su propia serie completa del 1 al 9.', text: 'La otra diagonal va de la esquina superior derecha a la inferior izquierda. Trátala como su propio grupo, no como la mitad de una región conjunta de dieciocho casillas. El mismo número puede aparecer una vez en cada diagonal, siempre que sus posiciones cumplan las reglas normales del Sudoku.', tip: 'Al analizar una casilla, revisa solo la diagonal o diagonales que realmente la atraviesan.' },
            { title: 'Usa el centro como punto de encuentro', mode: 'diagonal-peers', legend: 'El centro pertenece a ambas', caption: 'La casilla central clara es compartida por las dos diagonales en este tablero de 9×9.', text: 'En tableros de tamaño impar, como el 9×9, las dos diagonales principales se cruzan en la casilla central. Esa casilla debe cumplir su fila, su columna, su caja y ambas diagonales. Descartar candidatos en los cinco grupos suele desbloquear el resto. Las demás casillas diagonales suelen pertenecer solo a un brazo de la X.', tip: 'Los tableros de tamaño par no tienen una casilla central compartida por ambas diagonales.' },
        ],
        facts: [
            { value: '2', label: 'Grupos adicionales', detail: 'Dos diagonales que comparten una casilla central.' },
            { value: '9', label: 'Casillas por diagonal', detail: 'En un tablero de 9×9.' },
            { value: '1', label: 'Casilla compartida', detail: 'En tableros impares, el centro pertenece a las dos diagonales.' },
        ],
        faqs: [
            { question: '¿El Sudoku diagonal es más difícil que el clásico?', answer: 'Mantiene la misma estructura base, pero añade dos grupos. Esas restricciones pueden facilitar la resolución porque se descartan más candidatos.' },
            { question: '¿Las reglas de las diagonales valen para todas las líneas inclinadas?', answer: 'No. Solo las dos diagonales continuas de esquina a esquina son grupos adicionales.' },
            { question: '¿Se puede jugar al Sudoku X en cualquier tamaño de cuadrícula?', answer: 'Sudokuzz ofrece Sudoku diagonal en 4×4, 6×6, 9×9 y 16×16. Los tamaños pares no tienen una casilla central compartida.' },
        ],
    },
    alphabet: {
        name: 'Letras',
        title: 'Jugar al Sudoku de letras: reglas y ejemplos',
        description: 'Aprende el Sudoku de letras con filas, columnas y cajas resaltadas. Juega al Sudoku A–I online y descubre los juegos de símbolos, consejos y preguntas frecuentes.',
        intro: 'El Sudoku de letras sustituye los números por letras y mantiene la misma lógica de colocación. En un tablero de 9×9 usa de la A a la I, de modo que cada fila, cada columna y cada caja de 3×3 contengan cada letra exactamente una vez. No hay que formar palabras: las letras son símbolos, igual que los números en el Sudoku clásico.',
        rule: 'Cada letra permitida aparece una vez en cada fila, columna y caja. No hacen falta cálculos ni ortografía.',
        lessons: [
            { title: 'Completa una fila de letras', mode: 'letters-row', legend: 'De la A a la I en la fila', caption: 'La primera fila usa de la A a la I una sola vez. La casilla clara completa la serie con la E.', text: 'Compara las letras de una fila con la serie completa que aparece en el teclado. En un tablero de 9×9 la serie es A, B, C, D, E, F, G, H e I. Si solo falta una letra, esa letra es obligatoria. La fila resaltada muestra un ejemplo terminado.', tip: 'Piensa en las letras como nueve fichas distintas: no tienen que formar una palabra.' },
            { title: 'Revisa la serie vertical', mode: 'letters-column', legend: 'Una letra de cada, en vertical', caption: 'La columna verde contiene de la A a la I sin repeticiones. Su casilla clara es la I.', text: 'Antes de escribir una letra, mira toda la columna. Una letra que falta en la fila puede estar ya en su columna, y entonces esa casilla queda descartada. Combinar las comprobaciones horizontales y verticales evita los errores más frecuentes al empezar.', tip: 'Usa el teclado de letras en pantalla o escribe la letra directamente con tu teclado.' },
            { title: 'Completa la caja, no una palabra oculta', mode: 'letters-box', legend: 'Una caja de letras completa', caption: 'La caja de 3×3 delineada necesita las nueve letras, igual que una caja de números.', text: 'Cada caja con borde grueso necesita un ejemplar de cada letra permitida. Apóyate en las letras que ya están en la caja y revisa después la fila y la columna de la casilla vacía. En otros tamaños cambia la serie: de la A a la D en 4×4, de la A a la F en 6×6 y de la A a la P en 16×16.', tip: 'En tableros grandes de letras, la H y la N también son teclas de entrada. Usa los botones para las pistas y las notas.' },
        ],
        facts: [
            { value: 'A–I', label: 'La serie en 9×9', detail: 'Nueve letras ocupan el lugar de nueve números.' },
            { value: '0', label: 'Palabras que hay que escribir', detail: 'El Sudoku de letras es un puzzle de colocación, no una sopa de letras.' },
            { value: 'A–P', label: 'La serie en 16×16', detail: 'Los tableros grandes necesitan dieciséis letras distintas.' },
        ],
        faqs: [
            { question: '¿El Sudoku de letras es distinto del Sudoku con números?', answer: 'Solo cambian los símbolos; las reglas de fila, columna y caja son las mismas. Si sustituyes cada letra de forma coherente por un número, obtienes un puzzle de colocación equivalente.' },
            { question: '¿Las letras tienen que formar una palabra?', answer: 'No. El objetivo es usar cada letra permitida una vez en cada fila, columna y caja. El orden alfabético y el significado de las palabras no añaden reglas.' },
            { question: '¿Qué letras se usan en un tablero pequeño?', answer: 'Un tablero de 4×4 usa de la A a la D y uno de 6×6 de la A a la F. En 9×9 se usan de la A a la I y en 16×16 de la A a la P.' },
        ],
    },
    windoku: {
        name: 'Windoku',
        title: 'Jugar al Windoku: reglas del Sudoku ventana',
        description: 'Aprende Windoku con ventanas resaltadas, filas, columnas y cajas. Juega al Sudoku ventana online y entiende sus grupos adicionales con ejemplos ilustrados.',
        intro: 'El Windoku añade ventanas sombreadas a un tablero de Sudoku clásico. En el puzzle estándar de 9×9, cuatro ventanas adicionales de 3×3 deben contener los números del 1 al 9 exactamente una vez cada una. Estas regiones están desplazadas respecto a las cajas normales, así que una sola casilla puede conectar varios conjuntos de restricciones.',
        rule: 'Mantén las reglas de fila, columna y caja, y coloca del 1 al 9 una vez en cada ventana de 3×3 resaltada.',
        lessons: [
            { title: 'Localiza las cuatro ventanas adicionales', mode: 'windows', legend: 'Cuatro grupos extra de 3×3', caption: 'Las cuatro ventanas resaltadas se sitúan entre los límites de las cajas normales.', text: 'Las ventanas sombreadas son grupos reales, no decoración. En un tablero de 9×9 ocupan las filas 2 a 4 y 6 a 8, combinadas con las columnas 2 a 4 y 6 a 8. Cada ventana necesita una serie completa del 1 al 9. Mantén estas regiones desplazadas separadas de las nueve cajas clásicas.', tip: 'Una caja normal sigue las líneas gruesas; una ventana sigue su zona resaltada.' },
            { title: 'Resuelve una ventana cada vez', mode: 'window', legend: 'La ventana superior izquierda', caption: 'Esta ventana contiene nueve números distintos. Analízala como una unidad.', text: 'Elige una ventana con varios valores conocidos. Averigua qué números faltan y revisa las posiciones posibles dentro de la ventana. Cada candidato debe cumplir también su fila, su columna y su caja normal. Un número puede aparecer una vez en cada una de las cuatro ventanas, igual que en cada caja.', tip: 'No trates todas las casillas resaltadas como un único grupo gigante. Cada ventana tiene su propia regla de no repetición.' },
            { title: 'Aprovecha el solapamiento para descartar', mode: 'window-peers', legend: 'Una ventana y sus vecinas', caption: 'La casilla clara pertenece a la ventana verde y a los grupos de Sudoku que la cruzan.', text: 'Una casilla de ventana pertenece a una fila, una columna, una caja estándar y una ventana adicional. Revisa las cuatro antes de colocar un número. Si un número solo tiene una posición posible en una ventana, esa casilla es obligatoria aunque su fila o su caja sigan con varias casillas vacías.', tip: 'Alterna entre cajas y ventanas cuando un tipo de grupo deje de aportar información nueva.' },
        ],
        facts: [
            { value: '4', label: 'Ventanas extra en 9×9', detail: 'Cada ventana añade un grupo con símbolos todos distintos.' },
            { value: '36', label: 'Casillas de ventana en 9×9', detail: 'Cuatro ventanas separadas con nueve casillas cada una.' },
            { value: '31', label: 'Grupos totales en 9×9', detail: 'Los 27 grupos habituales del Sudoku más cuatro ventanas.' },
        ],
        faqs: [
            { question: '¿Las ventanas sombreadas del Windoku son iguales que las cajas normales?', answer: 'No. Las cajas normales siguen las líneas más gruesas. Las ventanas del Windoku son regiones desplazadas adicionales que cruzan algunos de esos límites.' },
            { question: '¿Puede aparecer el mismo número en dos ventanas distintas?', answer: 'Sí, siempre que sus posiciones cumplan el resto de restricciones del Sudoku. Cada ventana debe contener del 1 al 9 una vez; las cuatro ventanas son grupos separados.' },
            { question: '¿En qué se diferencia el tablero Windoku de 16×16?', answer: 'Sudokuzz usa cajas estándar de 4×4 y nueve ventanas resaltadas de 4×4 en su tablero Windoku de 16×16. Cada fila, columna, caja y ventana necesita los dieciséis símbolos una vez.' },
        ],
    },
    samurai: {
        name: 'Samurai',
        title: 'Jugar al Sudoku Samurai: reglas de cinco cuadrículas',
        description: 'Aprende Sudoku Samurai con tableros de cinco cuadrículas ilustrados y solapamientos resaltados. Entiende las casillas compartidas, las reglas locales y los consejos.',
        intro: 'El Sudoku Samurai une cinco cuadrículas de 9×9 en un único puzzle: cuatro en las esquinas y una central. Una caja de 3×3 de cada cuadrícula de esquina se solapa con una caja del centro. Esas casillas compartidas llevan el mismo valor en ambas cuadrículas, de modo que una deducción ayuda a resolver otra parte del puzzle.',
        rule: 'Resuelve las cinco cuadrículas con las reglas del Sudoku clásico. Cada casilla de solapamiento es un solo valor compartido, no dos casillas independientes.',
        lessons: [
            { title: 'Entiende cómo encajan las cinco cuadrículas', mode: 'samurai-layout', legend: 'Cuatro esquinas y un centro', caption: 'La cuadrícula central conecta cuatro cuadrículas de esquina mediante cajas de 3×3 compartidas.', text: 'Piensa en el tablero como cinco Sudokus conocidos unidos por sus esquinas. Cada cuadrícula de 9×9 tiene sus propias filas, columnas y cajas. Los huecos entre cuadrículas no son casillas jugables. No hay una única regla del 1 al 9 aplicada a todo el ancho del tablero combinado.', tip: 'Identifica los límites de una cuadrícula de 9×9 antes de revisar una fila o una columna.' },
            { title: 'Trata los solapamientos como espacio compartido', mode: 'samurai-overlap', legend: 'Cuatro cajas compartidas', caption: 'Las cajas moradas pertenecen a dos cuadrículas. La casilla clara es un valor compartido.', text: 'Cada solapamiento resaltado es una caja completa de 3×3 que usan a la vez una cuadrícula de esquina y la central. Un número colocado ahí debe cumplir las filas y columnas correspondientes de ambas cuadrículas. En el tablero jugable de arriba, cambiar una de esas casillas actualiza automáticamente su posición equivalente.', tip: 'Un número impuesto por una cuadrícula descarta candidatos en la otra de inmediato.' },
            { title: 'Resuelve en local y luego transfiere', mode: 'samurai-local', legend: 'Una cuadrícula a la vez', caption: 'Dentro de cada una de las cinco cuadrículas siguen vigentes las reglas normales del 9×9.', text: 'Empieza por una fila, una columna o una caja casi completa en la cuadrícula que ofrezca la jugada más clara. Cuando resuelvas una casilla compartida, busca nuevas deducciones en la cuadrícula vecina. Repite el proceso entre las esquinas y el centro hasta completar las cinco.', tip: 'Usa Tab para pasar de una cuadrícula a otra o haz clic directamente en la parte del tablero Samurai que quieras trabajar.' },
        ],
        facts: [
            { value: '5', label: 'Cuadrículas conectadas', detail: 'Cuatro cuadrículas de esquina rodean una central.' },
            { value: '4', label: 'Cajas de 3×3 compartidas', detail: 'Cada cuadrícula de esquina se solapa una vez con el centro.' },
            { value: '369', label: 'Casillas jugables distintas', detail: 'Cinco veces 81 casillas menos cuatro cajas compartidas de nueve.' },
        ],
        faqs: [
            { question: '¿Cuántas casillas tiene un Sudoku Samurai?', answer: 'Un puzzle Samurai estándar de cinco cuadrículas tiene 369 casillas jugables distintas. Las cinco cuadrículas de 9×9 suman 405 posiciones, pero cuatro cajas de 3×3 superpuestas cuentan solo una vez.' },
            { question: '¿Una fila completa del tablero grande debe contener del 1 al 9?', answer: 'No. Las restricciones de fila y columna se aplican dentro de cada cuadrícula de 9×9. El conjunto de varias cuadrículas no es un único Sudoku clásico gigante.' },
            { question: '¿Puedo resolver las cinco cuadrículas por separado?', answer: 'Cada cuadrícula sigue las reglas del Sudoku clásico, pero los valores compartidos deben coincidir. Usa las deducciones de las cajas comunes para trasladar información entre cuadrículas.' },
        ],
    },
};
