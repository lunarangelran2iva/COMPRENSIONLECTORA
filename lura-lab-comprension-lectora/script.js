/* =========================================================
   LURA LAB · Comprensión Lectora
   Creado por: Prof. Omar Alejandro Luna Rangel
   ---------------------------------------------------------
   CÓMO AGREGAR UNA LECTURA NUEVA
   1. Copia un objeto completo del arreglo READINGS.
   2. Cambia id (sin espacios), genre (una clave de GENRES),
      título, texto y actividades.
   3. Tipos de actividad disponibles:
      mc (opción múltiple) · tf (verdadero/falso) · order (ordenar)
      match (relacionar) · classify (clasificar) · fill (completar)
      error (detectar el error) · short (respuesta corta)
   4. "a" es la posición de la respuesta correcta empezando en 0.
   5. "p" (opcional) es el párrafo donde está la pista.
   ========================================================= */
'use strict';

/* =========================================================
   1. TIPOS DE TEXTO (lección "Aprende")
   ========================================================= */
const GENRES = {
  cuento: {
    name: 'Cuento', icon: 'feather', color: 'coral',
    def: 'Narración breve de ficción, con pocos personajes y un conflicto central que se desarrolla hasta llegar a un desenlace.',
    features: [
      ['Narrador', 'La voz que cuenta la historia; puede estar en primera o en tercera persona.'],
      ['Personajes', 'Quienes realizan las acciones: protagonista, antagonista y secundarios.'],
      ['Espacio y tiempo', 'Dónde y cuándo ocurren los hechos.'],
      ['Conflicto', 'El problema que mueve la historia y que el protagonista debe enfrentar.']
    ],
    diagram: { type: 'flow', title: 'Estructura narrativa', steps: [
      ['Inicio', 'Presenta personajes, lugar y situación.'],
      ['Nudo', 'Surge el conflicto que rompe el equilibrio.'],
      ['Clímax', 'Momento de mayor tensión o decisión.'],
      ['Desenlace', 'Se resuelve el conflicto.']
    ] },
    strategy: 'Mientras lees, identifica qué quiere la protagonista y qué se lo impide. Eso te revelará el conflicto.',
    check: { t: 'mc', q: '¿En qué parte de un cuento suele aparecer el conflicto que rompe el equilibrio inicial?',
      o: ['En el inicio', 'En el nudo', 'En el desenlace', 'En el título'], a: 1,
      why: 'El nudo es la parte donde surge el problema que la protagonista debe enfrentar. El inicio presenta la situación y el desenlace la resuelve.' }
  },
  leyenda: {
    name: 'Leyenda', icon: 'mountain', color: 'gold',
    def: 'Narración tradicional que mezcla lugares y hechos reales con elementos fantásticos. Se transmite de generación en generación, casi siempre de forma oral, por eso existen distintas versiones.',
    features: [
      ['Origen popular', 'Pertenece a una comunidad; no tiene un autor único conocido.'],
      ['Elementos reales', 'Lugares, pueblos o hechos que existen o existieron.'],
      ['Elementos fantásticos', 'Sucesos extraordinarios o sobrenaturales.'],
      ['Función explicativa', 'Explica el origen de un lugar, una costumbre o un fenómeno, y transmite valores.']
    ],
    diagram: { type: 'flow', title: 'La fórmula de una leyenda', seps: ['+', '='], steps: [
      ['Elemento real', 'Un lugar, un pueblo o un hecho que existe.'],
      ['Elemento fantástico', 'Un suceso extraordinario o sobrenatural.'],
      ['Leyenda', 'Una explicación tradicional del origen de algo.']
    ] },
    note: 'No la confundas con el mito: el mito suele explicar el origen del mundo o de los dioses; la leyenda se sitúa en lugares y épocas más reconocibles.',
    strategy: 'Al leer, separa lo que podría comprobarse en la realidad de lo que pertenece a la imaginación popular.',
    check: { t: 'mc', q: '¿Qué distingue a una leyenda de una noticia?',
      o: ['La leyenda mezcla elementos reales y fantásticos, y se transmite por tradición', 'La leyenda presenta únicamente datos comprobables', 'La leyenda siempre tiene un autor conocido y una fecha exacta', 'La leyenda informa sobre hechos ocurridos esta semana'], a: 0,
      why: 'La leyenda combina lo real con lo fantástico y pasa de generación en generación. La noticia, en cambio, informa hechos actuales y verificables.' }
  },
  noticia: {
    name: 'Noticia', icon: 'news', color: 'blue',
    def: 'Texto periodístico que informa de manera clara, objetiva y oportuna sobre un hecho actual y de interés para la comunidad.',
    features: [
      ['Titular', 'Frase breve y llamativa que resume el hecho.'],
      ['Balazo o sumario', 'Amplía el titular con un dato clave.'],
      ['Entrada', 'Primer párrafo: responde qué, quién, cuándo y dónde.'],
      ['Cuerpo', 'Desarrolla el cómo y el porqué, con detalles y testimonios.']
    ],
    diagram: { type: 'pyramid', title: 'Pirámide invertida', levels: [
      'Lo más importante: qué, quién, cuándo y dónde',
      'Detalles: cómo y por qué',
      'Datos complementarios y testimonios',
      'Cierre'
    ] },
    strategy: 'Antes de leer el cuerpo, intenta responder las preguntas básicas solo con el titular y la entrada.',
    check: { t: 'mc', q: '¿Qué preguntas debe responder la entrada de una noticia?',
      o: ['¿Qué pasó?, ¿quién?, ¿cuándo? y ¿dónde?', '¿Qué opina el periodista?', '¿Cuál es la moraleja?', '¿Cómo termina la historia?'], a: 0,
      why: 'La entrada concentra la información esencial para que el lector conozca el hecho aunque no lea toda la nota. Por eso la noticia sigue la estructura de pirámide invertida.' }
  },
  cientifico: {
    name: 'Texto científico', icon: 'flask', color: 'teal',
    def: 'Texto de divulgación que explica un fenómeno de la naturaleza o un descubrimiento con información comprobada, en un lenguaje accesible para el público general.',
    features: [
      ['Propósito', 'Informar y explicar con base en conocimientos verificados.'],
      ['Lenguaje objetivo', 'Predomina la tercera persona y se evitan las opiniones personales.'],
      ['Vocabulario técnico', 'Términos propios de la ciencia que suelen definirse en el mismo texto.'],
      ['Recursos explicativos', 'Definiciones, ejemplos, comparaciones, datos y relaciones de causa y efecto.']
    ],
    diagram: { type: 'flow', title: 'Organización del texto', steps: [
      ['Introducción', 'Presenta el tema y despierta el interés.'],
      ['Desarrollo', 'Explica con definiciones, datos y ejemplos.'],
      ['Cierre', 'Resume o plantea la importancia del tema.']
    ] },
    strategy: 'Cuando encuentres un término técnico, busca su definición en el mismo texto: suele estar en la oración siguiente.',
    check: { t: 'mc', q: '¿Cuál de estos rasgos es propio de un texto de divulgación científica?',
      o: ['Explica con datos verificables y define los términos técnicos', 'Narra hechos fantásticos para entretener', 'Defiende la opinión personal del autor', 'Usa rima y ritmo'], a: 0,
      why: 'La divulgación científica busca que cualquier lector comprenda un tema de ciencia; por eso se apoya en datos comprobados y explica los términos especializados.' }
  },
  biografia: {
    name: 'Biografía', icon: 'user', color: 'plum',
    def: 'Texto que narra la vida de una persona real, escrito por otra persona, a partir de datos verificables.',
    features: [
      ['Narrador en tercera persona', 'Quien escribe no es la persona biografiada.'],
      ['Orden cronológico', 'Los hechos se presentan del pasado hacia el presente.'],
      ['Datos verificables', 'Fechas, lugares, obras y acontecimientos comprobables.'],
      ['Conectores temporales', 'Expresiones como «desde muy pequeña», «más tarde» o «en 1669».']
    ],
    diagram: { type: 'flow', title: 'Línea de vida', steps: [
      ['Nacimiento y contexto', 'Dónde, cuándo y en qué época.'],
      ['Formación', 'Infancia, estudios e influencias.'],
      ['Logros y obras', 'Lo que hizo y por qué destaca.'],
      ['Legado', 'Por qué se le recuerda hoy.']
    ] },
    note: 'En la autobiografía, en cambio, la persona narra su propia vida en primera persona.',
    strategy: 'Fíjate en las fechas y los conectores temporales: te ayudarán a reconstruir la línea del tiempo.',
    check: { t: 'mc', q: '¿En qué se diferencia una biografía de una autobiografía?',
      o: ['En la biografía, otra persona narra la vida del protagonista en tercera persona', 'La biografía siempre es inventada', 'La autobiografía la escribe un historiador', 'No hay ninguna diferencia'], a: 0,
      why: 'En la biografía, el autor narra la vida de alguien más. En la autobiografía, quien escribe es la misma persona cuya vida se cuenta.' }
  },
  argumentativo: {
    name: 'Texto argumentativo', icon: 'scale', color: 'navy',
    def: 'Texto que busca convencer al lector de una postura, llamada tesis, mediante razones o argumentos sólidos.',
    features: [
      ['Tesis', 'La idea u opinión principal que el autor defiende.'],
      ['Argumentos', 'Razones que sostienen la tesis: ejemplos, datos, causas y consecuencias.'],
      ['Contraargumento', 'Una postura contraria que el autor reconoce.'],
      ['Refutación', 'La respuesta con la que el autor muestra que su postura es más sólida.']
    ],
    diagram: { type: 'flow', title: 'Estructura argumentativa', steps: [
      ['Introducción y tesis', 'Plantea el tema y la postura.'],
      ['Argumentos', 'Razones que apoyan la tesis.'],
      ['Contraargumento y refutación', 'Reconoce otra postura y la responde.'],
      ['Conclusión', 'Reafirma la tesis y propone.']
    ] },
    strategy: 'Pregúntate en cada párrafo: ¿esto es una razón, un ejemplo o una respuesta a quien piensa distinto?',
    check: { t: 'mc', q: '¿Qué es la tesis en un texto argumentativo?',
      o: ['La postura principal que el autor defiende', 'El título del texto', 'Un dato estadístico', 'La opinión contraria al autor'], a: 0,
      why: 'La tesis es la idea central que el autor quiere demostrar; todos los argumentos del texto están al servicio de ella.' }
  }
};

/* =========================================================
   2. LECTURAS
   Bloques del texto: "cadena" = párrafo numerado,
   {h:''} = subtítulo, {deck:''} = balazo, {dateline:''} = lugar y fecha
   ========================================================= */
const READINGS = [
  /* ---------------- CUENTO ---------------- */
  {
    id: 'biblioteca-cosas-perdidas',
    genre: 'cuento',
    title: 'La biblioteca de las cosas perdidas',
    source: 'Cuento original · LURA LAB',
    minutes: 6,
    desc: 'Mariana pierde la libreta de poemas de su abuelo y la encuentra en un lugar donde todo tiene un precio.',
    predict: 'Lee el título. ¿Qué crees que se puede encontrar en una «biblioteca de las cosas perdidas»?',
    text: [
      'Mariana tenía trece años y una costumbre que su madre no soportaba: perderlo todo. Perdía ligas, llaves, tareas y hasta la paciencia. Pero aquel martes perdió algo distinto: la libreta azul de su abuelo Ernesto, la que él le había regalado poco antes de morir, llena de poemas escritos con letra inclinada.',
      'La buscó debajo de la cama, en la mochila, en el camión y en la tiendita de la esquina. Nada. Al anochecer, mientras caminaba de regreso por la calle Hidalgo, notó una puerta verde que nunca había visto, entre la panadería y la ferretería. Sobre ella, un letrero pintado a mano decía: «Biblioteca de las cosas perdidas».',
      'Adentro olía a papel viejo y a canela. Había estantes que llegaban hasta el techo, pero en ellos no había libros, sino objetos: un paraguas rojo, un trompo, unos lentes, una carta sin abrir. Cada uno tenía una etiqueta con una fecha y una frase. La del trompo decía: «Olvidado el día en que su dueño decidió que ya era grande para jugar».',
      '—Llegas tarde, pero llegas —dijo una mujer pequeña, de cabello blanco recogido con un lápiz—. Me llamo Eulalia. Supongo que vienes por la libreta.',
      'Mariana no supo qué responder. Eulalia la guio hasta un estante alto. Ahí estaba la libreta azul, con una etiqueta: «Perdida el día en que su dueña dejó de leer en voz alta».',
      '—Eso no es cierto —protestó Mariana—. La perdí en el camión.',
      '—Las cosas se caen en un lugar —respondió Eulalia—, pero se pierden en otro.',
      'Mariana recordó entonces la exposición de hacía un mes: las risas cuando se equivocó al leer, el rostro caliente, la promesa que se hizo de no volver a leer frente a nadie. Desde entonces, la libreta de su abuelo había permanecido cerrada.',
      '—Puedes llevártela —dijo Eulalia—, pero aquí todo funciona con intercambios. Debes dejar algo que ya no necesites.',
      'Mariana buscó en su mochila. Encontró la hoja arrugada de aquella exposición, con la calificación tachada con rabia. La colocó en un estante vacío. Eulalia escribió una etiqueta nueva: «Miedo, entregado voluntariamente».',
      'Al día siguiente, cuando la maestra preguntó quién quería compartir un texto, a Mariana le temblaron las manos, pero levantó la mano de todos modos. Leyó un poema de su abuelo sobre el mar que él nunca conoció. Nadie se rio. Al terminar, el salón quedó en un silencio que no era incómodo, sino atento.',
      'Esa tarde volvió a la calle Hidalgo para dar las gracias. Entre la panadería y la ferretería solo había una pared de ladrillo. En el suelo encontró una tarjeta con letra inclinada, igual a la de su abuelo: «Lo que se encuentra con el corazón ya no se vuelve a perder».'
    ],
    comprende: [
      { t: 'mc', q: '¿Qué objeto perdió Mariana aquel martes?', p: 1,
        o: ['Las llaves de su casa', 'La libreta azul de poemas de su abuelo', 'Un paraguas rojo', 'Una carta sin abrir'], a: 1,
        why: 'El párrafo 1 dice que perdió «la libreta azul de su abuelo Ernesto», llena de poemas. El paraguas y la carta eran objetos de la biblioteca.' },
      { t: 'tf', q: 'La puerta verde de la biblioteca estaba entre la panadería y la ferretería.', p: 2, a: true,
        why: 'Así se describe en el párrafo 2, y el detalle se repite al final, cuando en ese mismo lugar solo hay una pared de ladrillo.' },
      { t: 'order', q: 'Ordena los hechos del cuento tal como ocurren.',
        items: ['Mariana pierde la libreta de su abuelo.', 'Descubre una puerta verde en la calle Hidalgo.', 'Eulalia le muestra la libreta en un estante alto.', 'Deja en el estante la hoja de su exposición.', 'Lee un poema de su abuelo frente al grupo.', 'Encuentra una pared de ladrillo y una tarjeta.'],
        why: 'La secuencia sigue la estructura del cuento: pérdida (inicio), búsqueda e intercambio (nudo y clímax) y la lectura en clase con la desaparición de la biblioteca (desenlace).' },
      { t: 'match', q: 'Relaciona cada personaje u objeto con su descripción.',
        pairs: [['Eulalia', 'Encargada de la biblioteca'], ['Abuelo Ernesto', 'Autor de los poemas'], ['Mariana', 'Protagonista que pierde la libreta'], ['El trompo', 'Olvidado cuando su dueño se sintió grande']],
        why: 'Identificar quién es quién y qué función cumple cada elemento es la base para comprender la historia.' },
      { t: 'short', q: '¿Cómo se llama la mujer que atiende la biblioteca?', p: 4, accept: ['eulalia'], answer: 'Eulalia',
        why: 'Ella misma se presenta en el párrafo 4: «Me llamo Eulalia».' }
    ],
    analiza: [
      { t: 'mc', q: '¿Qué quiere decir Eulalia con la frase «Las cosas se caen en un lugar, pero se pierden en otro»?', p: 7,
        o: ['Que la libreta en realidad fue robada', 'Que perder algo puede tener una causa emocional, no solo física', 'Que el camión tiene una oficina de objetos perdidos', 'Que Mariana está mintiendo'], a: 1,
        why: 'La libreta se cayó en el camión, pero Mariana ya la había «perdido» antes: dejó de abrirla por miedo a leer en voz alta. La frase distingue lo físico de lo emocional.' },
      { t: 'classify', q: 'Clasifica cada elemento del cuento como real (posible en la vida cotidiana) o fantástico.',
        cats: ['Real', 'Fantástico'],
        items: [['Una exposición escolar en la que alguien se equivoca', 0], ['Una biblioteca que aparece y desaparece', 1], ['Etiquetas que conocen cómo se perdió cada objeto', 1], ['Una tiendita en la esquina', 0], ['Una tarjeta con la letra exacta del abuelo fallecido', 1]],
        why: 'El cuento combina una vida cotidiana reconocible con elementos fantásticos que ayudan a expresar emociones: la biblioteca funciona como un símbolo.' },
      { t: 'fill', q: 'Completa el análisis de la estructura del cuento.',
        text: 'En el inicio se presenta a Mariana y su costumbre de [[0]]. El nudo surge cuando [[1]]. El desenlace llega cuando la biblioteca [[2]] y ella encuentra una tarjeta.',
        blanks: [
          { o: ['perderlo todo', 'escribir poemas', 'leer en voz alta'], a: 0 },
          { o: ['pierde la libreta de su abuelo', 'conoce a su maestra', 'se cambia de casa'], a: 0 },
          { o: ['desaparece', 'se incendia', 'cambia de dueña'], a: 0 }
        ],
        why: 'El inicio presenta al personaje, el nudo plantea el conflicto (la pérdida) y el desenlace lo cierra con la desaparición de la biblioteca.' },
      { t: 'mc', q: '¿Qué representa la hoja arrugada que Mariana deja en el estante?', p: 10,
        o: ['Su miedo a leer en voz alta', 'Su mala relación con la maestra', 'El pago por la libreta en dinero', 'Su deseo de olvidar a su abuelo'], a: 0,
        why: 'La hoja es la de la exposición en la que se burlaron de ella. La nueva etiqueta lo confirma: «Miedo, entregado voluntariamente».' },
      { t: 'error', q: 'Detecta el error en este resumen del cuento.',
        items: ['Mariana pierde la libreta de poemas de su abuelo.', 'Descubre una biblioteca donde se guardan objetos perdidos.', 'Eulalia le entrega la libreta sin pedirle nada a cambio.', 'Al día siguiente, Mariana lee un poema frente a su grupo.'], a: 2,
        fix: 'Eulalia le pide un intercambio: dejar algo que ya no necesite.',
        why: 'En el párrafo 9, Eulalia aclara que «aquí todo funciona con intercambios». Sin ese intercambio no habría transformación en la protagonista.' },
      { t: 'mc', q: '¿Qué tipo de narrador tiene el cuento?',
        o: ['Narrador protagonista, en primera persona', 'Narrador en tercera persona que conoce los recuerdos y emociones de Mariana', 'Narrador testigo que es compañero de Mariana', 'No hay narrador, solo diálogos'], a: 1,
        why: 'El narrador habla de Mariana en tercera persona («Mariana recordó entonces…») y conoce lo que ella piensa y siente, rasgo de un narrador omnisciente.' }
    ],
    reflexiona: [
      { q: '¿Qué significa para ti la frase final: «Lo que se encuentra con el corazón ya no se vuelve a perder»?',
        guide: ['Relacionas la frase con lo que vivió Mariana.', 'Explicas la diferencia entre perder algo físico y perder algo emocional.', 'Das un ejemplo o una idea propia.'],
        model: 'Mariana recuperó la libreta, pero sobre todo recuperó el valor de leer en voz alta. Lo que se encuentra «con el corazón» es lo que entendemos y hacemos nuestro; por eso no se pierde aunque se pierda el objeto.' },
      { q: '¿Alguna vez dejaste de hacer algo por miedo a equivocarte? ¿Qué te ayudaría a intentarlo de nuevo, como hizo Mariana?',
        guide: ['Describes una situación concreta.', 'Identificas qué emoción te detuvo.', 'Propones una acción para volver a intentarlo.'],
        model: 'Dejé de participar en clase después de equivocarme. Me ayudaría practicar antes con alguien de confianza y recordar que el error es parte de aprender.' },
      { q: 'Si visitaras la biblioteca, ¿qué objeto (real o simbólico) dejarías en el estante y qué etiqueta le pondrías?',
        guide: ['Eliges un objeto o una emoción.', 'Explicas por qué ya no lo necesitas.', 'Escribes una etiqueta al estilo de las del cuento.'],
        model: 'Dejaría mis audífonos, porque los uso para no hablar con nadie. Etiqueta: «Silencio, entregado para escuchar a los demás».' }
    ],
    evaluacion: [
      { s: 'Conocimiento', q: '¿Quién escribió los poemas de la libreta azul?', o: ['El abuelo Ernesto', 'Eulalia', 'La maestra', 'La madre de Mariana'], a: 0, why: 'La libreta era del abuelo Ernesto y estaba llena de sus poemas, escritos con letra inclinada.' },
      { s: 'Conocimiento', q: '¿A qué olía el interior de la biblioteca?', o: ['A papel viejo y a canela', 'A pan recién horneado', 'A tierra mojada', 'A tinta y humedad'], a: 0, why: 'El párrafo 3 lo describe: «Adentro olía a papel viejo y a canela».' },
      { s: 'Comprensión', q: '¿Por qué la libreta había permanecido cerrada durante un mes?', o: ['Porque Mariana se prometió no volver a leer frente a nadie después de su exposición', 'Porque su madre se la había escondido', 'Porque estaba escrita en otro idioma', 'Porque Mariana no sabía que existía'], a: 0, why: 'Tras las risas en la exposición, Mariana decidió no leer frente a nadie, y la libreta quedó cerrada.' },
      { s: 'Comprensión', q: '¿Qué condición puso Eulalia para entregar la libreta?', o: ['Dejar algo que ya no necesitara', 'Pagar una cuota', 'Regresar al día siguiente', 'Leer un poema en voz alta en la biblioteca'], a: 0, why: 'Eulalia explicó que en la biblioteca todo funciona con intercambios.' },
      { s: 'Comprensión', tf: true, q: 'Cuando Mariana leyó el poema, sus compañeros se rieron.', o: ['Verdadero', 'Falso'], a: 1, why: 'Es falso: «Nadie se rio». El salón quedó en un silencio atento.' },
      { s: 'Análisis', q: '¿Qué sugiere que la letra de la tarjeta final sea igual a la del abuelo?', o: ['Que el abuelo, de alguna forma, acompañó simbólicamente a Mariana', 'Que Eulalia era la abuela de Mariana', 'Que Mariana escribió la tarjeta', 'Que la tarjeta estaba en la libreta desde antes'], a: 0, why: 'El detalle fantástico conecta el desenlace con el abuelo: su legado (la poesía) es lo que impulsa el cambio de Mariana.' },
      { s: 'Análisis', q: 'La etiqueta «Miedo, entregado voluntariamente» indica que…', o: ['Mariana decidió por sí misma dejar atrás su temor', 'Eulalia le quitó el miedo a la fuerza', 'El miedo era un objeto que Mariana compró', 'Mariana tenía miedo de Eulalia'], a: 0, why: 'La palabra «voluntariamente» muestra que fue una decisión propia de Mariana.' },
      { s: 'Análisis', q: '¿Cuál es el tema central del cuento?', o: ['Superar un miedo para recuperar algo valioso', 'La importancia de ordenar las cosas', 'La historia de las bibliotecas antiguas', 'La amistad entre vecinos'], a: 0, why: 'La pérdida de la libreta es el pretexto: lo que realmente se recupera es el valor de leer y compartir.' },
      { s: 'Aplicación', q: '¿Qué situación se parece más a la que vivió Mariana?', o: ['Un estudiante deja de cantar tras equivocarse en un festival y, tiempo después, se anima a hacerlo de nuevo', 'Una niña pierde su suéter y compra uno nuevo', 'Un joven se cambia de escuela por gusto', 'Una maestra organiza una biblioteca en su salón'], a: 0, why: 'Igual que Mariana, el estudiante abandona algo por miedo al error y luego lo supera.' },
      { s: 'Análisis', q: '«Un silencio que no era incómodo, sino atento» significa que…', o: ['El grupo escuchó con interés y respeto', 'Nadie entendió el poema', 'Todos estaban aburridos', 'La maestra pidió silencio'], a: 0, why: 'El contraste entre «incómodo» y «atento» muestra que el silencio fue señal de escucha y admiración.' }
    ]
  },

  /* ---------------- LEYENDA ---------------- */
  {
    id: 'leyenda-volcanes',
    genre: 'leyenda',
    title: 'La leyenda de los volcanes',
    source: 'Leyenda tradicional mexicana · Versión de LURA LAB',
    minutes: 5,
    desc: 'El amor de Iztaccíhuatl y Popocatépetl, y el origen de dos de los volcanes más conocidos de México.',
    predict: 'Piensa en los volcanes Popocatépetl e Iztaccíhuatl. ¿Por qué crees que existe una leyenda sobre ellos?',
    text: [
      'Hace muchos siglos, cuando el Valle de México estaba rodeado de lagos, vivía una princesa llamada Iztaccíhuatl, hija de un poderoso gobernante. Su belleza y su bondad eran conocidas en toda la región.',
      'Iztaccíhuatl estaba enamorada de Popocatépetl, un joven guerrero valiente y respetado. Él también la amaba, y un día se atrevió a pedir su mano al gobernante.',
      'En ese tiempo, el pueblo estaba en guerra contra un pueblo enemigo. El padre de la princesa aceptó la propuesta con una condición: Popocatépetl debía partir a la batalla y regresar victorioso. Solo entonces podría casarse con su hija.',
      'El guerrero partió con la promesa de volver. Durante meses, Iztaccíhuatl esperó noticias mirando el camino por el que él se había marchado.',
      'Sin embargo, otro guerrero, que también deseaba casarse con la princesa, regresó antes que los demás y, movido por los celos, mintió: aseguró que Popocatépetl había muerto en combate.',
      'La noticia hundió a Iztaccíhuatl en una tristeza tan profunda que dejó de comer y de hablar. Poco tiempo después, murió de pena.',
      'Popocatépetl volvió victorioso, pero en lugar de una celebración encontró el silencio del luto. Al saber lo ocurrido, tomó el cuerpo de su amada y caminó con él hasta lo alto de las montañas. Allí la recostó sobre la tierra, encendió una antorcha y se arrodilló a su lado, decidido a cuidar su sueño para siempre.',
      'Cuentan que los dioses, conmovidos por ese amor, cubrieron a los dos jóvenes con nieve y los convirtieron en montañas. Desde entonces, Iztaccíhuatl tiene la forma de una mujer dormida, y Popocatépetl, a su lado, todavía deja escapar humo, como si mantuviera encendida la antorcha.',
      'En náhuatl, Popocatépetl significa «montaña que humea» e Iztaccíhuatl, «mujer blanca». Hoy ambos volcanes se levantan entre los estados de México, Puebla y Morelos, y forman parte del paisaje de millones de personas. Existen muchas versiones de esta leyenda; esta es solo una de ellas, contada de generación en generación.'
    ],
    comprende: [
      { t: 'mc', q: '¿Qué condición puso el gobernante para que Popocatépetl se casara con su hija?', p: 3,
        o: ['Que regresara victorioso de la batalla', 'Que construyera un templo', 'Que escalara la montaña más alta', 'Que trajera nieve del volcán'], a: 0,
        why: 'El párrafo 3 lo indica: debía «partir a la batalla y regresar victorioso».' },
      { t: 'tf', q: 'Popocatépetl murió en la batalla.', p: 5, a: false,
        why: 'Es falso. Un guerrero celoso mintió al decir que había muerto; en realidad, Popocatépetl volvió victorioso.' },
      { t: 'order', q: 'Ordena los acontecimientos de la leyenda.',
        items: ['Popocatépetl pide la mano de Iztaccíhuatl.', 'El guerrero parte a la batalla.', 'Un rival celoso anuncia una falsa muerte.', 'Iztaccíhuatl muere de tristeza.', 'Popocatépetl lleva a su amada a las montañas.', 'Los dioses los convierten en volcanes.'],
        why: 'La mentira es el punto de quiebre: provoca la muerte de la princesa y, con ello, la transformación final en volcanes.' },
      { t: 'match', q: 'Relaciona cada nombre o personaje con lo que le corresponde.',
        pairs: [['Iztaccíhuatl', '«Mujer blanca»'], ['Popocatépetl', '«Montaña que humea»'], ['El guerrero celoso', 'Difundió una mentira'], ['El gobernante', 'Puso una condición para el matrimonio']],
        why: 'Los significados en náhuatl aparecen en el último párrafo; las acciones de los personajes, en el desarrollo de la historia.' },
      { t: 'short', q: '¿Qué objeto encendió Popocatépetl al arrodillarse junto a su amada?', p: 7, accept: ['antorcha'], answer: 'Una antorcha',
        why: 'Encendió una antorcha para cuidar su sueño. La leyenda la relaciona con el humo del volcán.' }
    ],
    analiza: [
      { t: 'classify', q: 'Clasifica cada elemento como real o fantástico.',
        cats: ['Real', 'Fantástico'],
        items: [['Los volcanes se encuentran entre los estados de México, Puebla y Morelos', 0], ['Los dioses convierten a dos jóvenes en montañas', 1], ['El Valle de México estaba rodeado de lagos', 0], ['El humo del volcán es la antorcha del guerrero', 1], ['Los nombres de los volcanes provienen del náhuatl', 0]],
        why: 'La leyenda se apoya en datos geográficos e históricos reales y les añade una explicación fantástica.' },
      { t: 'mc', q: '¿Qué busca explicar principalmente esta leyenda?',
        o: ['El origen y la forma de dos volcanes', 'Cómo se organizaban las guerras antiguas', 'Por qué nieva en las montañas', 'Cómo se fundó una ciudad'], a: 0,
        why: 'La historia termina explicando por qué Iztaccíhuatl parece una mujer dormida y por qué el Popocatépetl humea.' },
      { t: 'fill', q: 'Completa la cadena de causas y consecuencias.',
        text: 'Causa: un guerrero celoso [[0]]. Consecuencia: la princesa [[1]]. Consecuencia final: los dioses [[2]].',
        blanks: [
          { o: ['mintió sobre la muerte de Popocatépetl', 'ganó la batalla', 'pidió perdón'], a: 0 },
          { o: ['murió de tristeza', 'huyó a las montañas', 'se casó con el rival'], a: 0 },
          { o: ['los convirtieron en volcanes', 'castigaron al gobernante', 'detuvieron la guerra'], a: 0 }
        ],
        why: 'Identificar relaciones de causa y consecuencia permite comprender cómo una acción desencadena el resto de la historia.' },
      { t: 'mc', q: 'Según el relato, ¿cuál fue la causa de la muerte de Iztaccíhuatl?', p: 6,
        o: ['La tristeza provocada por una mentira', 'Una herida de guerra', 'Una erupción volcánica', 'El castigo de su padre'], a: 0,
        why: 'Creyó la falsa noticia de la muerte de su amado y murió de pena.' },
      { t: 'error', q: 'Detecta el error en este resumen de la leyenda.',
        items: ['Iztaccíhuatl y Popocatépetl se amaban.', 'El gobernante pidió al guerrero volver victorioso.', 'Popocatépetl volvió derrotado y por eso murió la princesa.', 'Los dioses los convirtieron en volcanes.'], a: 2,
        fix: 'Popocatépetl volvió victorioso; la princesa murió por la mentira de un rival.',
        why: 'El párrafo 7 dice que «volvió victorioso». La tragedia no se debe a una derrota, sino a los celos y la mentira.' },
      { t: 'mc', q: '¿Por qué el texto aclara que «existen muchas versiones de esta leyenda»?', p: 9,
        o: ['Porque las leyendas se transmiten oralmente y cambian con el tiempo', 'Porque el autor no está seguro de lo que escribió', 'Porque es una noticia reciente', 'Porque cada volcán tiene su propia historia oficial'], a: 0,
        why: 'Al pasar de boca en boca y de generación en generación, cada comunidad agrega o modifica detalles.' }
    ],
    reflexiona: [
      { q: 'La mentira del guerrero tuvo consecuencias terribles. ¿Qué nos enseña la leyenda sobre el impacto de los rumores y las mentiras hoy, por ejemplo en las redes sociales?',
        guide: ['Relacionas la mentira de la leyenda con una situación actual.', 'Explicas qué consecuencias puede tener un rumor.', 'Propones una forma de evitarlo.'],
        model: 'Un rumor en redes puede dañar a alguien aunque sea falso, igual que la mentira del guerrero. Antes de compartir algo, conviene verificar la fuente.' },
      { q: '¿Por qué crees que los pueblos crearon leyendas para explicar elementos de la naturaleza?',
        guide: ['Mencionas la necesidad humana de explicar lo que nos rodea.', 'Consideras el valor cultural de las leyendas.', 'Das un argumento propio.'],
        model: 'Porque los fenómenos naturales impresionaban a las personas y necesitaban darles sentido. Además, las leyendas transmiten valores e identidad de una comunidad.' },
      { q: '¿Conoces otra leyenda de tu comunidad que explique el origen de un lugar? Resúmela en tres oraciones.',
        guide: ['Identificas el lugar real.', 'Mencionas el hecho fantástico.', 'Explicas qué origen se narra.'],
        model: 'En mi comunidad se cuenta que un manantial nació de las lágrimas de una mujer que esperaba a su hijo. Por eso el agua nunca se seca. La gente lo cuida como un lugar especial.' }
    ],
    evaluacion: [
      { s: 'Conocimiento', q: '¿Quién era Iztaccíhuatl?', o: ['Una princesa, hija de un gobernante', 'Una diosa de la nieve', 'Una guerrera enemiga', 'Una sacerdotisa del templo'], a: 0, why: 'El primer párrafo la presenta como «una princesa, hija de un poderoso gobernante».' },
      { s: 'Conocimiento', q: '¿Qué significa «Iztaccíhuatl» en náhuatl?', o: ['Mujer blanca', 'Montaña que humea', 'Princesa dormida', 'Cerro nevado'], a: 0, why: 'El último párrafo lo explica: Iztaccíhuatl significa «mujer blanca».' },
      { s: 'Comprensión', q: '¿Qué hizo Popocatépetl al volver de la guerra?', o: ['Llevó a su amada a las montañas y se arrodilló a su lado', 'Castigó al guerrero celoso', 'Se convirtió en gobernante', 'Partió a otra batalla'], a: 0, why: 'Tomó el cuerpo de Iztaccíhuatl, la llevó a lo alto de las montañas y se arrodilló con una antorcha.' },
      { s: 'Comprensión', tf: true, q: 'El guerrero que mintió actuó movido por los celos.', o: ['Verdadero', 'Falso'], a: 0, why: 'Es verdadero: el párrafo 5 dice que mintió «movido por los celos», porque también quería casarse con la princesa.' },
      { s: 'Comprensión', q: '¿Qué elemento del paisaje explica la antorcha de Popocatépetl?', o: ['El humo que sale del volcán', 'La nieve de las cumbres', 'Los lagos del valle', 'La forma de mujer dormida'], a: 0, why: 'La leyenda dice que el volcán «todavía deja escapar humo, como si mantuviera encendida la antorcha».' },
      { s: 'Análisis', q: '¿Qué característica de la leyenda se muestra al mencionar lugares reales como Puebla y Morelos?', o: ['Que combina elementos reales con elementos fantásticos', 'Que es un texto científico', 'Que tiene un autor conocido', 'Que ocurrió recientemente'], a: 0, why: 'La leyenda se ancla en lugares reales para que su explicación fantástica resulte cercana.' },
      { s: 'Análisis', q: '¿Por qué este texto es una leyenda y no una noticia?', o: ['Narra hechos no comprobables que se transmiten por tradición', 'Porque tiene diálogos', 'Porque menciona fechas exactas', 'Porque informa sobre un hecho actual'], a: 0, why: 'La noticia informa hechos actuales y verificables; la leyenda narra sucesos tradicionales con elementos sobrenaturales.' },
      { s: 'Análisis', q: '¿Cuál es el tema principal de la leyenda?', o: ['El amor fiel y las consecuencias de la mentira', 'La importancia de ganar las guerras', 'El clima de las montañas', 'La obediencia a los padres'], a: 0, why: 'El amor que perdura más allá de la muerte y la tragedia causada por una mentira son el centro del relato.' },
      { s: 'Aplicación', q: 'Si escribieras una leyenda sobre un cerro de tu comunidad, ¿qué deberías incluir?', o: ['Un lugar real, personajes y un hecho extraordinario que explique su origen', 'Datos estadísticos y gráficas', 'Solo la opinión del autor', 'Instrucciones paso a paso'], a: 0, why: 'Esos son los elementos esenciales del género: lo real, lo fantástico y la función explicativa.' },
      { s: 'Análisis', q: 'La expresión «encontró el silencio del luto» sugiere que…', o: ['Todos estaban tristes por una muerte', 'La ciudad estaba vacía por la guerra', 'Nadie quería hablarle por haber perdido', 'Había una celebración secreta'], a: 0, why: '«Luto» es el dolor por la muerte de alguien; el silencio contrasta con la celebración que esperaba.' }
    ]
  },

  /* ---------------- NOTICIA ---------------- */
  {
    id: 'noticia-huerto',
    genre: 'noticia',
    title: 'Alumnos de secundaria transforman un terreno abandonado en huerto comunitario',
    source: 'Noticia modelo · LURA LAB',
    minutes: 5,
    desc: 'Una noticia para reconocer la pirámide invertida, las preguntas básicas y la diferencia entre hechos y opiniones.',
    predict: 'Lee solo el titular. ¿Qué información esperas encontrar en el primer párrafo?',
    note: 'Texto modelo elaborado con fines didácticos. La escuela, las personas y los datos son ficticios.',
    text: [
      { deck: 'El proyecto, impulsado por estudiantes de segundo grado, ya produce hortalizas que se comparten con familias de la colonia.' },
      { dateline: 'San Isidro, 14 de octubre' },
      'Un grupo de 32 estudiantes de la Escuela Secundaria Técnica Benito Juárez convirtió un terreno abandonado, ubicado junto al plantel, en un huerto comunitario que ya produce lechuga, cilantro, rábano y jitomate. El proyecto comenzó en febrero como parte de una actividad escolar sobre el cuidado del medio ambiente.',
      'Antes de la intervención, el terreno acumulaba basura y escombro. «Muchos vecinos lo usaban como tiradero; nos daba tristeza pasar por ahí todos los días», explicó Daniela Ruiz, alumna de 13 años y una de las coordinadoras del proyecto.',
      'Durante tres meses, los estudiantes retiraron más de dos toneladas de residuos con apoyo de madres y padres de familia. Después construyeron camas de cultivo con tarimas recicladas y elaboraron composta con los desechos orgánicos de la cooperativa escolar.',
      'La profesora de Ciencias, Laura Méndez, quien asesora al grupo, señaló que el huerto se ha convertido en un laboratorio al aire libre. «Aquí aprenden sobre los ciclos de las plantas, miden el crecimiento, registran datos y, sobre todo, aprenden a trabajar en equipo», comentó.',
      'La primera cosecha se repartió el pasado sábado entre 40 familias de la colonia. Algunos vecinos que antes tiraban basura en el lugar ahora ayudan a regar los fines de semana.',
      'Los estudiantes planean instalar un sistema de captación de agua de lluvia antes de que termine el año. Para lograrlo, organizarán una venta de plantas en la plaza principal el próximo 25 de octubre.',
      'Por ahora, el antiguo tiradero luce lleno de verde. Sobre la reja, un letrero pintado por los alumnos resume el espíritu del proyecto: «Aquí sembramos comunidad».'
    ],
    comprende: [
      { t: 'match', q: 'Relaciona cada pregunta básica de la noticia con su respuesta.',
        pairs: [['¿Qué ocurrió?', 'Un terreno abandonado se convirtió en huerto'], ['¿Quiénes participaron?', '32 estudiantes de secundaria'], ['¿Cuándo comenzó?', 'En febrero'], ['¿Dónde está el huerto?', 'Junto a la escuela'], ['¿Cómo lo lograron?', 'Retiraron residuos y construyeron camas de cultivo']],
        why: 'Una noticia bien escrita responde estas preguntas básicas; las más importantes aparecen desde la entrada.' },
      { t: 'mc', q: '¿Cuántas familias recibieron la primera cosecha?', p: 5,
        o: ['32', '40', '25', '13'], a: 1,
        why: 'El párrafo 5 indica que la cosecha se repartió «entre 40 familias». 32 es el número de estudiantes y 25 es la fecha de la venta.' },
      { t: 'tf', q: 'Los alumnos construyeron las camas de cultivo con materiales nuevos que compraron.', p: 3, a: false,
        why: 'Es falso: las construyeron «con tarimas recicladas».' },
      { t: 'mc', q: '¿Cuál de estas hortalizas NO se menciona en la noticia?', p: 1,
        o: ['Lechuga', 'Cilantro', 'Zanahoria', 'Rábano'], a: 2,
        why: 'El huerto produce lechuga, cilantro, rábano y jitomate. La zanahoria no aparece.' },
      { t: 'short', q: '¿Qué sistema planean instalar los estudiantes antes de que termine el año?', p: 6, accept: ['captacion', 'lluvia'], answer: 'Un sistema de captación de agua de lluvia',
        why: 'El párrafo 6 menciona el sistema de captación de agua de lluvia, que financiarán con una venta de plantas.' }
    ],
    analiza: [
      { t: 'classify', q: 'Clasifica cada enunciado como dato verificable u opinión (valoración personal).',
        cats: ['Dato verificable', 'Opinión o valoración'],
        items: [['La primera cosecha se repartió entre 40 familias.', 0], ['«Nos daba tristeza pasar por ahí todos los días».', 1], ['Retiraron más de dos toneladas de residuos.', 0], ['«Sobre todo, aprenden a trabajar en equipo».', 1], ['La venta de plantas será el 25 de octubre.', 0]],
        why: 'Los datos pueden comprobarse; las opiniones expresan sentimientos o valoraciones. En la noticia, las opiniones aparecen entre comillas y atribuidas a una persona.' },
      { t: 'order', q: 'Ordena las partes de la noticia tal como aparecen.',
        items: ['Titular', 'Balazo o sumario', 'Entrada', 'Cuerpo', 'Cierre'],
        why: 'La noticia avanza de lo más importante y general (titular y entrada) a los detalles (cuerpo) y termina con un cierre.' },
      { t: 'mc', q: '¿Para qué incluye la noticia citas textuales de Daniela y de la profesora?',
        o: ['Para dar credibilidad y mostrar testimonios directos', 'Para expresar la opinión del periodista', 'Para hacer más largo el texto', 'Para contar una historia inventada'], a: 0,
        why: 'Las citas muestran la voz de las personas involucradas y respaldan la información sin que el periodista opine.' },
      { t: 'mc', q: '¿Qué puede inferirse del cambio de actitud de algunos vecinos?', p: 5,
        o: ['El proyecto generó conciencia y participación en la comunidad', 'Los vecinos fueron obligados por la escuela', 'Los vecinos querían quedarse con el terreno', 'A los vecinos no les interesó el proyecto'], a: 0,
        why: 'Quienes antes tiraban basura ahora ayudan a regar: el texto no lo dice directamente, pero permite inferir un cambio de conciencia.' },
      { t: 'error', q: 'Detecta el error en este resumen de la noticia.',
        items: ['Los estudiantes limpiaron un terreno usado como tiradero.', 'Elaboraron composta con desechos orgánicos de la cooperativa.', 'La primera cosecha se vendió en la plaza principal para comprar herramientas.', 'Planean instalar un sistema de captación de agua de lluvia.'], a: 2,
        fix: 'La cosecha se repartió entre 40 familias; lo que se venderá en la plaza son plantas.',
        why: 'Hay que distinguir dos hechos: la cosecha se regaló y la venta de plantas es un plan futuro para el sistema de agua.' },
      { t: 'fill', q: 'Completa la explicación sobre la estructura de la noticia.',
        text: 'La noticia sigue la estructura de [[0]]: la información más importante aparece en la [[1]], y los detalles y testimonios se desarrollan en el [[2]].',
        blanks: [
          { o: ['pirámide invertida', 'inicio, nudo y desenlace', 'tesis y argumentos'], a: 0 },
          { o: ['entrada', 'conclusión', 'firma'], a: 0 },
          { o: ['cuerpo', 'titular', 'índice'], a: 0 }
        ],
        why: 'La pirámide invertida permite que el lector conozca lo esencial desde el principio.' }
    ],
    reflexiona: [
      { q: '¿Qué problema de tu comunidad podría resolverse con un proyecto escolar parecido? ¿Qué pasos seguirías?',
        guide: ['Identificas un problema real.', 'Propones al menos tres pasos.', 'Mencionas quiénes podrían participar.'],
        model: 'En mi colonia falta iluminación en el parque. Podríamos hacer un diagnóstico, presentar una carta al municipio y organizar una jornada de limpieza con vecinos.' },
      { q: '¿Por qué es importante que una noticia distinga entre hechos y opiniones?',
        guide: ['Explicas la diferencia entre hecho y opinión.', 'Relacionas esa diferencia con la confianza del lector.', 'Mencionas un riesgo de mezclarlos.'],
        model: 'Porque el lector necesita saber qué es comprobable y qué es un punto de vista. Si se mezclan, una opinión puede parecer un hecho y confundir o manipular.' },
      { q: 'Escribe un titular alternativo para esta noticia: breve, claro y atractivo.',
        guide: ['Tiene menos de 12 palabras.', 'Resume el hecho principal.', 'Despierta interés sin exagerar.'],
        model: 'De tiradero a huerto: estudiantes siembran comunidad en San Isidro.' }
    ],
    evaluacion: [
      { s: 'Conocimiento', q: '¿Qué produce el huerto?', o: ['Lechuga, cilantro, rábano y jitomate', 'Maíz, frijol y calabaza', 'Flores y plantas medicinales', 'Fresas y zanahorias'], a: 0, why: 'La entrada enumera las hortalizas: lechuga, cilantro, rábano y jitomate.' },
      { s: 'Conocimiento', q: '¿Quién asesora al grupo de estudiantes?', o: ['La profesora de Ciencias, Laura Méndez', 'La alumna Daniela Ruiz', 'El director de la escuela', 'Un grupo de vecinos'], a: 0, why: 'El párrafo 4 indica que la profesora Laura Méndez asesora al grupo.' },
      { s: 'Conocimiento', q: '¿Qué elaboraron con los desechos orgánicos de la cooperativa?', o: ['Composta', 'Camas de cultivo', 'Letreros', 'Macetas'], a: 0, why: 'Con los desechos orgánicos elaboraron composta para nutrir la tierra.' },
      { s: 'Comprensión', tf: true, q: 'La entrada de esta noticia responde qué ocurrió, quiénes participaron, dónde y cuándo comenzó.', o: ['Verdadero', 'Falso'], a: 0, why: 'Es verdadero: el primer párrafo concentra la información esencial, como corresponde a la pirámide invertida.' },
      { s: 'Comprensión', q: '¿Cuál fue el motivo principal que impulsó el proyecto?', o: ['El terreno se usaba como tiradero de basura', 'La escuela necesitaba dinero', 'Los vecinos lo exigieron', 'Querían construir una cancha'], a: 0, why: 'El terreno acumulaba basura y escombro, y a los estudiantes les entristecía verlo así.' },
      { s: 'Comprensión', q: '¿Cuál es la función del balazo o sumario?', o: ['Complementar el titular con información clave', 'Expresar la opinión del periódico', 'Cerrar la noticia', 'Presentar al autor'], a: 0, why: 'El balazo amplía el titular con un dato importante para atraer al lector.' },
      { s: 'Análisis', q: '¿Qué sentido tiene el letrero «Aquí sembramos comunidad»?', o: ['Que el huerto también une a las personas', 'Que solo se siembran plantas comunitarias', 'Que el terreno pertenece al municipio', 'Que está prohibido entrar'], a: 0, why: 'Es una metáfora: además de hortalizas, el proyecto hace crecer la convivencia y la participación.' },
      { s: 'Análisis', q: '¿Cuál de los siguientes enunciados es una opinión?', o: ['El huerto es lo mejor que le ha pasado a la colonia.', 'El proyecto comenzó en febrero.', 'Participan 32 estudiantes.', 'La cosecha se repartió entre 40 familias.'], a: 0, why: '«Lo mejor» es una valoración personal que no puede comprobarse; los otros enunciados son datos.' },
      { s: 'Aplicación', q: 'Si escribieras una noticia sobre el festival de tu escuela, ¿qué deberías incluir en la entrada?', o: ['Qué ocurrió, quiénes participaron, cuándo y dónde', 'Tu opinión sobre el festival', 'Un poema sobre la escuela', 'La lista completa de asistentes'], a: 0, why: 'La entrada debe responder las preguntas básicas para informar lo esencial desde el inicio.' },
      { s: 'Análisis', q: '¿Por qué se menciona que algunos vecinos ahora ayudan a regar?', o: ['Para mostrar el impacto positivo del proyecto en la comunidad', 'Para criticar a los vecinos', 'Para explicar cómo se riega un huerto', 'Para anunciar un empleo'], a: 0, why: 'El dato muestra una consecuencia del proyecto: cambió la actitud de quienes antes contaminaban.' }
    ]
  },

  /* ---------------- TEXTO CIENTÍFICO ---------------- */
  {
    id: 'ajolote-regeneracion',
    genre: 'cientifico',
    title: 'El ajolote: el pequeño gigante de la regeneración',
    source: 'Texto de divulgación científica · LURA LAB',
    minutes: 6,
    desc: 'Un anfibio mexicano capaz de regenerar partes de su cuerpo y que hoy está en peligro crítico.',
    predict: '¿Qué sabes del ajolote? Escribe una idea que creas que vas a encontrar en el texto.',
    glossary: [
      ['Endémico', 'Especie que de forma natural solo vive en una región determinada.'],
      ['Neotenia', 'Conservación de rasgos de larva en la etapa adulta.'],
      ['Blastema', 'Conjunto de células que se forma en una herida y reconstruye la parte perdida.'],
      ['Genoma', 'Conjunto completo de la información genética de un ser vivo.']
    ],
    text: [
      'Imagina perder un brazo y que, semanas después, vuelva a crecer completo, con huesos, músculos, nervios y piel, sin dejar cicatriz. Para los seres humanos esto es imposible, pero para el ajolote mexicano (Ambystoma mexicanum) es parte de su biología. Por esa razón, científicos de todo el mundo lo estudian con gran interés.',
      { h: 'Un anfibio que nunca deja de ser joven' },
      'El ajolote es un anfibio endémico de México: en estado silvestre solo vive en los canales y lagos de Xochimilco, al sur de la Ciudad de México. Su nombre proviene del náhuatl y suele interpretarse como «monstruo de agua». Puede alcanzar unos 30 centímetros de largo y se reconoce fácilmente por las branquias plumosas que sobresalen a los lados de su cabeza.',
      'A diferencia de otros anfibios, como las ranas, el ajolote no pasa por una metamorfosis completa. Conserva durante toda su vida características propias de una larva, como las branquias externas y la vida acuática, y aun así puede reproducirse. A este fenómeno se le llama neotenia.',
      { h: '¿Cómo se regenera?' },
      'Cuando el ajolote sufre una herida, las células cercanas a la lesión forman una estructura llamada blastema. Estas células pueden convertirse en distintos tipos de tejido y reconstruir la parte perdida. Gracias a ello, el ajolote es capaz de regenerar extremidades, la cola, la médula espinal e incluso partes del corazón y del cerebro.',
      'Comprender este proceso podría ayudar, en el futuro, a mejorar la cicatrización de heridas o el tratamiento de lesiones en las personas. Sin embargo, no es una tarea sencilla: el genoma del ajolote es unas diez veces más grande que el del ser humano.',
      { h: 'Un tesoro en peligro' },
      'Paradójicamente, mientras en los laboratorios del mundo hay miles de ajolotes, en su hábitat natural están desapareciendo. La Unión Internacional para la Conservación de la Naturaleza (UICN) lo clasifica como especie en peligro crítico de extinción. Entre las principales causas están la contaminación del agua, el crecimiento urbano y la introducción de peces como la carpa y la tilapia, que compiten por el alimento y se comen sus huevos y crías.',
      'Para protegerlo, investigadores y productores de Xochimilco trabajan en chinampas-refugio, espacios donde se limpia el agua y se recuperan las condiciones del ecosistema. Cuidar al ajolote significa también cuidar el agua y la historia de una región que ha alimentado a la Ciudad de México durante siglos.'
    ],
    comprende: [
      { t: 'mc', q: '¿Dónde vive el ajolote en estado silvestre?', p: 2,
        o: ['En los canales y lagos de Xochimilco', 'En todos los ríos de México', 'En el mar Caribe', 'En los volcanes del centro del país'], a: 0,
        why: 'El párrafo 2 indica que «en estado silvestre solo vive en los canales y lagos de Xochimilco». Por eso es endémico.' },
      { t: 'tf', q: 'El ajolote pasa por una metamorfosis completa, como las ranas.', p: 3, a: false,
        why: 'Es falso: el ajolote no completa la metamorfosis y conserva rasgos de larva toda su vida. A eso se le llama neotenia.' },
      { t: 'match', q: 'Relaciona cada término científico con su significado.',
        pairs: [['Neotenia', 'Conservar rasgos de larva en la etapa adulta'], ['Blastema', 'Células que reconstruyen la parte perdida'], ['Endémico', 'Que solo vive de forma natural en una región'], ['Branquias', 'Órganos para respirar en el agua']],
        why: 'El vocabulario técnico es clave en un texto científico; casi siempre su definición está en el mismo texto.' },
      { t: 'mc', q: 'Según el texto, ¿qué partes del cuerpo puede regenerar el ajolote?', p: 4,
        o: ['Extremidades, cola, médula espinal y partes del corazón y del cerebro', 'Solo la cola', 'Únicamente la piel', 'Solo los dientes y las uñas'], a: 0,
        why: 'El párrafo 4 enumera todas esas partes, lo que hace su capacidad de regeneración tan extraordinaria.' },
      { t: 'short', q: 'Escribe la sigla de la organización que clasifica al ajolote en peligro crítico.', p: 6, accept: ['uicn', 'union internacional'], answer: 'UICN (Unión Internacional para la Conservación de la Naturaleza)',
        why: 'El párrafo 6 menciona a la Unión Internacional para la Conservación de la Naturaleza (UICN).' }
    ],
    analiza: [
      { t: 'fill', q: 'Completa la relación de causa y efecto.',
        text: 'La introducción de [[0]] afecta al ajolote porque estos peces [[1]].',
        blanks: [
          { o: ['carpas y tilapias', 'ranas y sapos', 'tortugas'], a: 0 },
          { o: ['se comen sus huevos y crías', 'le dan sombra', 'limpian el agua'], a: 0 }
        ],
        why: 'El párrafo 6 explica que estas especies introducidas compiten por el alimento y se comen huevos y crías.' },
      { t: 'mc', q: '¿Cuál es el propósito principal del texto?',
        o: ['Informar y explicar las características del ajolote y su situación', 'Convencer de comprar ajolotes como mascota', 'Narrar una aventura en Xochimilco', 'Contar una leyenda prehispánica'], a: 0,
        why: 'Es un texto de divulgación: explica con datos qué es el ajolote, cómo se regenera y por qué está en peligro.' },
      { t: 'mc', q: '¿Por qué el autor usa la palabra «paradójicamente»?', p: 6,
        o: ['Porque es contradictorio que abunde en laboratorios y desaparezca en la naturaleza', 'Porque el ajolote es un animal mágico', 'Porque los científicos no lo conocen', 'Porque vive en dos países'], a: 0,
        why: 'Una paradoja une dos ideas que parecen contradictorias: miles de ajolotes en laboratorios y casi ninguno en su hábitat.' },
      { t: 'classify', q: 'Clasifica cada elemento como causa del peligro o como acción de conservación.',
        cats: ['Causa del peligro', 'Acción de conservación'],
        items: [['Contaminación del agua', 0], ['Chinampas-refugio', 1], ['Crecimiento urbano', 0], ['Limpiar el agua de los canales', 1], ['Peces introducidos', 0]],
        why: 'El texto presenta un problema (las causas) y una respuesta (las acciones de conservación).' },
      { t: 'order', q: 'Ordena las etapas del proceso de regeneración.',
        items: ['El ajolote sufre una herida.', 'Las células cercanas forman el blastema.', 'Las células se convierten en distintos tejidos.', 'Se reconstruye la parte perdida.'],
        why: 'Así se describe el proceso en el párrafo 4: herida → blastema → nuevos tejidos → reconstrucción.' },
      { t: 'mc', q: '¿Qué recurso usa el primer párrafo para captar la atención del lector?', p: 1,
        o: ['Invita al lector a imaginar una situación', 'Presenta una gráfica', 'Cita a un científico famoso', 'Cuenta un chiste'], a: 0,
        why: 'Inicia con «Imagina perder un brazo…», un recurso que involucra al lector antes de explicar el tema.' }
    ],
    reflexiona: [
      { q: '¿Por qué crees que cuidar al ajolote también significa cuidar el agua y la historia de Xochimilco?',
        guide: ['Relacionas al ajolote con su hábitat.', 'Mencionas el valor histórico o cultural de Xochimilco.', 'Explicas la conexión con ideas propias.'],
        model: 'Porque el ajolote solo sobrevive si el agua está limpia. Proteger su hábitat también conserva las chinampas, una forma de cultivo con siglos de historia.' },
      { q: '¿Qué acciones concretas podrían realizar las personas de tu comunidad para proteger una especie o un ecosistema cercano?',
        guide: ['Propones al menos dos acciones.', 'Explicas cómo ayudaría cada una.', 'Son acciones realistas.'],
        model: 'Evitar tirar basura en el río y organizar jornadas de reforestación con la escuela. Así se reduce la contaminación y se recupera el hábitat.' },
      { q: '¿Qué pregunta científica te gustaría investigar sobre la regeneración?',
        guide: ['Formulas una pregunta clara.', 'Se puede investigar.', 'Explicas por qué te interesa.'],
        model: '¿Por qué los mamíferos no pueden regenerar extremidades como el ajolote? Me interesa porque podría ayudar a personas con lesiones.' }
    ],
    evaluacion: [
      { s: 'Conocimiento', q: '¿Cuál es el nombre científico del ajolote mexicano?', o: ['Ambystoma mexicanum', 'Axolotl xochimilcus', 'Rana mexicana', 'Ambystoma azteca'], a: 0, why: 'El primer párrafo lo menciona entre paréntesis: Ambystoma mexicanum.' },
      { s: 'Conocimiento', q: '¿Cómo se llama la estructura de células que se forma en una herida?', o: ['Blastema', 'Branquia', 'Genoma', 'Neotenia'], a: 0, why: 'El blastema es la estructura que reconstruye la parte perdida.' },
      { s: 'Comprensión', q: '¿Qué es la neotenia?', o: ['Conservar rasgos de larva durante la vida adulta', 'Regenerar órganos dañados', 'Cambiar de color según el ambiente', 'Respirar fuera del agua'], a: 0, why: 'El ajolote conserva branquias externas y vida acuática, rasgos de larva, aun siendo adulto.' },
      { s: 'Comprensión', tf: true, q: 'El genoma del ajolote es más pequeño que el del ser humano.', o: ['Verdadero', 'Falso'], a: 1, why: 'Es falso: es unas diez veces más grande, y eso hace más difícil estudiarlo.' },
      { s: 'Conocimiento', q: '¿Qué rasgo físico permite reconocer fácilmente al ajolote?', o: ['Las branquias plumosas a los lados de la cabeza', 'Su caparazón', 'Sus alas pequeñas', 'Su piel con escamas'], a: 0, why: 'El párrafo 2 menciona las branquias plumosas que sobresalen a los lados de su cabeza.' },
      { s: 'Análisis', q: '¿Qué relación existe entre la contaminación del agua y la desaparición del ajolote?', o: ['Una relación de causa y efecto', 'Una comparación', 'No existe relación', 'Una relación de semejanza'], a: 0, why: 'La contaminación es una de las causas; la desaparición de la especie es el efecto.' },
      { s: 'Comprensión', q: '¿Por qué estudiar al ajolote podría beneficiar a las personas?', o: ['Podría ayudar a mejorar la cicatrización y el tratamiento de lesiones', 'Porque se usa como alimento', 'Porque produce medicinas naturales', 'Porque limpia el agua de las ciudades'], a: 0, why: 'El párrafo 5 explica que comprender su regeneración podría mejorar tratamientos médicos en el futuro.' },
      { s: 'Análisis', q: '¿Qué tipo de lenguaje predomina en el texto?', o: ['Objetivo, con términos técnicos explicados', 'Poético, con rimas', 'Coloquial, con expresiones juveniles', 'Persuasivo, con opiniones del autor'], a: 0, why: 'Es un texto de divulgación: informa con datos y define palabras como neotenia o blastema.' },
      { s: 'Aplicación', q: 'Un compañero dice: «Si hay miles de ajolotes en laboratorios, la especie no está en peligro». Con base en el texto, ¿qué le responderías?', o: ['Que en su hábitat natural está en peligro crítico y eso es lo que define su conservación', 'Que tiene razón, no hay peligro', 'Que los laboratorios los liberan cada año', 'Que el ajolote vive en todo el mundo'], a: 0, why: 'La UICN evalúa a las especies en su medio natural, donde el ajolote está desapareciendo.' },
      { s: 'Análisis', q: '¿Qué función cumplen los subtítulos del texto?', o: ['Organizar la información por temas', 'Decorar el texto', 'Presentar opiniones del autor', 'Indicar el final del texto'], a: 0, why: 'Los subtítulos dividen el contenido en apartados (qué es, cómo se regenera, por qué está en peligro) y facilitan la lectura.' }
    ]
  },

  /* ---------------- BIOGRAFÍA ---------------- */
  {
    id: 'sor-juana',
    genre: 'biografia',
    title: 'Sor Juana Inés de la Cruz: la pasión por saber',
    source: 'Biografía · LURA LAB',
    minutes: 6,
    desc: 'La vida de una de las escritoras más importantes de la lengua española y defensora del derecho de las mujeres a aprender.',
    predict: '¿Has escuchado hablar de Sor Juana Inés de la Cruz? ¿Qué te gustaría saber de su vida?',
    glossary: [
      ['Nueva España', 'Nombre del territorio que hoy es México durante el periodo virreinal.'],
      ['Virrey', 'Autoridad que gobernaba la Nueva España en nombre del rey de España.'],
      ['Convento', 'Lugar donde vive una comunidad religiosa.'],
      ['Redondilla', 'Estrofa de cuatro versos de ocho sílabas con rima consonante.']
    ],
    text: [
      'Juana Inés de Asbaje y Ramírez de Santillana nació en San Miguel Nepantla, en el actual Estado de México, en 1648 (algunas fuentes señalan 1651). Creció en la Nueva España, una época en la que la mayoría de las mujeres no tenía acceso a la educación formal.',
      'Desde muy pequeña mostró una curiosidad extraordinaria. Según ella misma contó, aprendió a leer a los tres años, cuando acompañaba a escondidas a su hermana mayor a la escuela. Más tarde pasó largas horas en la biblioteca de su abuelo, donde leía todo lo que encontraba.',
      'Su deseo de aprender era tan fuerte que, cuando supo que en la Ciudad de México existía una universidad, pidió a su madre que la dejara asistir vestida de hombre, pues a las mujeres no se les permitía estudiar ahí. Su madre no aceptó, pero Juana continuó estudiando por su cuenta. Ella misma relató que, si no aprendía una lección en el tiempo que se había propuesto, se cortaba el cabello como castigo, porque no le parecía justo que una cabeza tuviera adorno si estaba vacía de conocimientos.',
      'Siendo adolescente llegó a la corte del virrey, donde sirvió como dama de compañía de la virreina. Su inteligencia sorprendió tanto que el virrey reunió a unos cuarenta sabios para examinarla en diversas materias. Juana respondió con tal seguridad que todos quedaron admirados.',
      'En 1669 ingresó al convento de San Jerónimo, en la Ciudad de México. Para ella, la vida religiosa era la mejor manera de dedicarse al estudio sin tener que casarse. Ahí reunió una gran biblioteca, instrumentos musicales y científicos, y escribió poemas, obras de teatro y textos en prosa. Entre sus obras destacan el poema Primero sueño, la comedia Los empeños de una casa y sus famosas redondillas que comienzan «Hombres necios que acusáis / a la mujer sin razón».',
      'En 1691 escribió la Respuesta a sor Filotea de la Cruz, una carta en la que defendió el derecho de las mujeres a estudiar y a pensar por sí mismas. Por ello, hoy se le considera una de las primeras voces en favor de la educación de las mujeres en América.',
      'En sus últimos años se deshizo de gran parte de su biblioteca. Murió el 17 de abril de 1695, durante una epidemia, mientras cuidaba a sus compañeras enfermas. Por la calidad de su obra se le conoce como «la Décima Musa», y su rostro ha aparecido en billetes mexicanos. Más de tres siglos después, su vida sigue recordándonos que el conocimiento es un derecho de todas las personas.'
    ],
    comprende: [
      { t: 'mc', q: '¿Dónde nació Juana Inés?', p: 1,
        o: ['En San Miguel Nepantla, en el actual Estado de México', 'En Madrid, España', 'En la Ciudad de México', 'En Puebla'], a: 0,
        why: 'El primer párrafo indica que nació en San Miguel Nepantla, en el actual Estado de México.' },
      { t: 'order', q: 'Ordena cronológicamente los hechos de su vida.',
        items: ['Aprende a leer a los tres años.', 'Pide estudiar en la universidad vestida de hombre.', 'Unos cuarenta sabios la examinan en la corte.', 'Ingresa al convento de San Jerónimo.', 'Escribe la Respuesta a sor Filotea de la Cruz.', 'Muere durante una epidemia.'],
        why: 'La biografía sigue un orden cronológico: infancia, juventud en la corte, vida en el convento y muerte en 1695.' },
      { t: 'tf', q: 'Su madre le permitió asistir a la universidad vestida de hombre.', p: 3, a: false,
        why: 'Es falso: «Su madre no aceptó», y Juana siguió estudiando por su cuenta.' },
      { t: 'match', q: 'Relaciona cada año con el acontecimiento correspondiente.',
        pairs: [['1648', 'Año de nacimiento más aceptado'], ['1669', 'Ingresa al convento de San Jerónimo'], ['1691', 'Escribe la Respuesta a sor Filotea'], ['1695', 'Muere durante una epidemia']],
        why: 'Las fechas son datos verificables que ordenan la vida del personaje en una biografía.' },
      { t: 'short', q: '¿Con qué sobrenombre se le conoce por la calidad de su obra?', p: 7, accept: ['decima musa'], answer: '«La Décima Musa»',
        why: 'El último párrafo dice que se le conoce como «la Décima Musa». En la mitología griega había nueve musas; llamarla la décima es un gran elogio.' }
    ],
    analiza: [
      { t: 'mc', q: 'Según el texto, ¿por qué decidió ingresar al convento?', p: 5,
        o: ['Para dedicarse al estudio sin tener que casarse', 'Porque su familia la obligó', 'Porque quería alejarse de la escritura', 'Para viajar a España'], a: 0,
        why: 'En su época, las opciones para una mujer eran muy limitadas; el convento le permitía estudiar y escribir.' },
      { t: 'mc', q: '¿Qué revela sobre su carácter que se cortara el cabello si no aprendía una lección a tiempo?', p: 3,
        o: ['Su disciplina y su exigencia consigo misma', 'Su desinterés por su apariencia', 'Que no le gustaba estudiar', 'Que seguía una moda de la época'], a: 0,
        why: 'Es una inferencia: se imponía metas y se castigaba si no las cumplía, lo que muestra gran disciplina.' },
      { t: 'classify', q: 'Clasifica cada enunciado como dato verificable o como valoración del autor.',
        cats: ['Dato verificable', 'Valoración del autor'],
        items: [['Ingresó al convento de San Jerónimo en 1669.', 0], ['Mostró una curiosidad extraordinaria.', 1], ['Murió el 17 de abril de 1695.', 0], ['Su vida sigue recordándonos que el conocimiento es un derecho.', 1], ['Escribió la Respuesta a sor Filotea en 1691.', 0]],
        why: 'Aunque la biografía se basa en datos, el autor también expresa valoraciones, por ejemplo al calificar su curiosidad de «extraordinaria».' },
      { t: 'fill', q: 'Completa con el conector temporal adecuado.',
        text: '[[0]] mostró una curiosidad extraordinaria. [[1]] pasó largas horas en la biblioteca de su abuelo. [[2]] ingresó al convento de San Jerónimo.',
        blanks: [
          { o: ['Desde muy pequeña', 'Por lo tanto', 'Sin embargo'], a: 0 },
          { o: ['Más tarde', 'En cambio', 'Por ejemplo'], a: 0 },
          { o: ['En 1669', 'Aunque', 'Es decir'], a: 0 }
        ],
        why: 'Los conectores temporales ordenan los hechos en el tiempo; los demás (por lo tanto, sin embargo, por ejemplo) expresan consecuencia, contraste o ejemplificación.' },
      { t: 'mc', q: '¿Por qué el texto menciona al inicio que las mujeres no tenían acceso a la educación formal?', p: 1,
        o: ['Para que el lector valore los obstáculos que ella enfrentó', 'Para criticar a su familia', 'Para explicar cómo eran las escuelas actuales', 'Para demostrar que no estudió'], a: 0,
        why: 'El contexto histórico ayuda a dimensionar sus logros: estudió en una época que se lo impedía.' },
      { t: 'error', q: 'Detecta el error en este resumen de la biografía.',
        items: ['Aprendió a leer a los tres años.', 'Estudió en la universidad de la Ciudad de México.', 'Fue examinada por unos cuarenta sabios.', 'Defendió el derecho de las mujeres a estudiar.'], a: 1,
        fix: 'No pudo asistir a la universidad; estudió por su cuenta.',
        why: 'A las mujeres no se les permitía estudiar en la universidad, y su madre rechazó la idea de que asistiera vestida de hombre.' }
    ],
    reflexiona: [
      { q: 'Sor Juana defendió el derecho de las mujeres a estudiar. ¿Crees que hoy todas las personas tienen las mismas oportunidades de aprender? Argumenta tu respuesta.',
        guide: ['Expresas una postura clara.', 'Das al menos una razón o un ejemplo.', 'Relacionas tu respuesta con la lectura.'],
        model: 'No del todo. Aunque hoy la ley garantiza la educación, algunas personas deben dejar la escuela por trabajo o distancia. Como Sor Juana, muchas buscan aprender a pesar de los obstáculos.' },
      { q: '¿Qué aspecto de la vida de Sor Juana te parece más inspirador y por qué?',
        guide: ['Eliges un hecho concreto de la lectura.', 'Explicas por qué te inspira.', 'Lo relacionas con tu vida.'],
        model: 'Me inspira que aprendiera por su cuenta cuando le negaron la universidad. Me recuerda que puedo seguir aprendiendo aunque algo sea difícil.' },
      { q: 'Si escribieras la biografía de alguien de tu comunidad, ¿a quién elegirías y qué datos investigarías?',
        guide: ['Eliges a una persona real.', 'Mencionas al menos tres datos por investigar.', 'Explicas por qué merece una biografía.'],
        model: 'Elegiría a mi abuela, partera de la comunidad. Investigaría dónde nació, cómo aprendió su oficio y cuántas familias ha ayudado.' }
    ],
    evaluacion: [
      { s: 'Conocimiento', q: 'Según su propio relato, ¿a qué edad aprendió a leer?', o: ['A los tres años', 'A los diez años', 'A los siete años', 'A los quince años'], a: 0, why: 'Aprendió a los tres años, cuando acompañaba a escondidas a su hermana a la escuela.' },
      { s: 'Conocimiento', q: '¿Dónde pasó largas horas leyendo durante su infancia?', o: ['En la biblioteca de su abuelo', 'En la universidad', 'En el palacio del virrey', 'En una librería de Madrid'], a: 0, why: 'El párrafo 2 menciona la biblioteca de su abuelo.' },
      { s: 'Comprensión', q: '¿Qué defendió en la Respuesta a sor Filotea de la Cruz?', o: ['El derecho de las mujeres a estudiar y pensar por sí mismas', 'La independencia de México', 'La construcción de nuevas escuelas', 'El fin de los conventos'], a: 0, why: 'Esa carta de 1691 es uno de los textos más importantes en defensa de la educación de las mujeres.' },
      { s: 'Comprensión', tf: true, q: 'Sor Juana murió durante una epidemia, mientras cuidaba a sus compañeras enfermas.', o: ['Verdadero', 'Falso'], a: 0, why: 'Es verdadero: murió el 17 de abril de 1695 en esas circunstancias.' },
      { s: 'Conocimiento', q: '¿Cuál de estas obras es una comedia de Sor Juana?', o: ['Los empeños de una casa', 'Primero sueño', 'Respuesta a sor Filotea de la Cruz', 'Hombres necios que acusáis'], a: 0, why: 'Primero sueño es un poema, la Respuesta es una carta y «Hombres necios…» son redondillas.' },
      { s: 'Comprensión', q: '¿Qué tipo de narrador tiene esta biografía?', o: ['Narrador en tercera persona', 'Narradora en primera persona', 'Narrador en segunda persona', 'Varios narradores que dialogan'], a: 0, why: 'La biografía la escribe otra persona, que habla de Sor Juana en tercera persona.' },
      { s: 'Análisis', q: '¿Cómo está organizada la información del texto?', o: ['En orden cronológico', 'Del hecho más reciente al más antiguo', 'Por orden alfabético', 'Sin ningún orden'], a: 0, why: 'Va de su nacimiento a su muerte y su legado, como es propio de una biografía.' },
      { s: 'Análisis', q: '¿Qué relación hay entre el contexto de la Nueva España y las decisiones de Sor Juana?', o: ['Las restricciones para las mujeres la llevaron a buscar otras vías para estudiar', 'El contexto no influyó en su vida', 'La Nueva España promovía la educación de las mujeres', 'Sus decisiones se debieron solo al gusto por la música'], a: 0, why: 'Al no poder ir a la universidad, estudió por su cuenta y eligió el convento para seguir aprendiendo.' },
      { s: 'Aplicación', q: 'Si quisieras comprobar la fecha de nacimiento de Sor Juana, ¿qué fuente sería más confiable?', o: ['Una enciclopedia o publicación académica con referencias', 'Un comentario anónimo en redes sociales', 'Un meme sobre escritores', 'La opinión de un compañero'], a: 0, why: 'Las fuentes académicas citan documentos y permiten verificar la información.' },
      { s: 'Análisis', q: '¿Por qué el texto incluye la aclaración «algunas fuentes señalan 1651»?', o: ['Para mostrar que hay diferencias entre fuentes y ser preciso', 'Porque el autor se equivocó', 'Para confundir al lector', 'Porque Sor Juana nació dos veces'], a: 0, why: 'Un buen texto informativo reconoce cuando los datos no son definitivos.' }
    ]
  },

  /* ---------------- TEXTO ARGUMENTATIVO ---------------- */
  {
    id: 'celulares-salon',
    genre: 'argumentativo',
    title: '¿Celulares en el salón? Regular es mejor que prohibir',
    source: 'Texto argumentativo · LURA LAB',
    minutes: 5,
    desc: 'Un texto que defiende una postura sobre el uso del celular en la escuela. ¿Te convencerá?',
    predict: 'Antes de leer: ¿estás a favor o en contra de usar el celular en clase? Escribe tu postura en una oración.',
    text: [
      'Pocas discusiones escolares generan tanta polémica como el uso del celular en clase. Algunas personas piensan que debería prohibirse por completo; otras consideran que es una herramienta indispensable. En mi opinión, la mejor solución no es prohibirlo ni permitirlo sin límites, sino regular su uso mediante acuerdos claros entre estudiantes, docentes y familias.',
      'En primer lugar, el uso libre del celular afecta la atención. Las notificaciones, los videos cortos y los juegos están diseñados para atraparnos, y basta un mensaje para interrumpir una explicación o una lectura. Recuperar la concentración después de una distracción cuesta trabajo, por lo que un aparato encendido sobre la mesa puede convertirse en un obstáculo constante para aprender.',
      'En segundo lugar, prohibirlo totalmente sería desaprovechar una herramienta valiosa. Con la guía del docente, un celular permite consultar un diccionario, investigar en fuentes confiables, grabar una entrevista o crear un video para un proyecto. Además, la escuela es el lugar ideal para aprender a usar la tecnología de manera responsable y crítica: si no se enseña ahí, ¿dónde se aprenderá?',
      'Por otra parte, regular el celular también favorece la convivencia. Durante el recreo es común ver grupos de amigos que, en lugar de platicar o jugar, miran cada uno su pantalla. Establecer momentos libres de pantallas puede ayudar a recuperar la conversación cara a cara, una habilidad fundamental para la vida.',
      'Hay quienes sostienen que los estudiantes necesitan el celular a la mano para comunicarse con su familia en caso de emergencia. Es una preocupación legítima; sin embargo, regular no significa quitar el teléfono, sino guardarlo durante la clase en un lugar seguro y accesible. Además, ante una emergencia, la escuela cuenta con medios para comunicarse con las familias.',
      'En conclusión, el celular no es bueno ni malo por sí mismo: todo depende del uso que le demos. Por ello, cada escuela debería construir, junto con su comunidad, un reglamento que indique cuándo y para qué se puede utilizar. Así, la tecnología estará al servicio del aprendizaje, y no al revés.'
    ],
    comprende: [
      { t: 'mc', q: '¿Cuál es la tesis (postura) del autor?', p: 1,
        o: ['Regular el uso del celular mediante acuerdos claros', 'Prohibir el celular por completo', 'Permitir el celular sin ningún límite', 'Sustituir los libros por celulares'], a: 0,
        why: 'La tesis aparece al final del primer párrafo: «la mejor solución […] es regular su uso mediante acuerdos claros».' },
      { t: 'tf', q: 'El autor propone prohibir totalmente el celular en las escuelas.', p: 3, a: false,
        why: 'Es falso: considera que prohibirlo «sería desaprovechar una herramienta valiosa».' },
      { t: 'match', q: 'Relaciona cada párrafo con la función que cumple.',
        pairs: [['Párrafo 1', 'Presenta el tema y la tesis'], ['Párrafo 2', 'Argumento sobre la atención'], ['Párrafo 5', 'Presenta y refuta un contraargumento'], ['Párrafo 6', 'Conclusión y propuesta']],
        why: 'Cada párrafo de un texto argumentativo cumple una función dentro de la estructura.' },
      { t: 'mc', q: '¿Qué usos educativos del celular menciona el autor?', p: 3,
        o: ['Consultar un diccionario, investigar, grabar entrevistas y crear videos', 'Jugar y ver videos cortos', 'Enviar mensajes durante la clase', 'Tomar fotografías del recreo'], a: 0,
        why: 'El párrafo 3 enumera esos usos guiados por el docente.' },
      { t: 'short', q: '¿Qué conector utiliza el autor para introducir su conclusión?', p: 6, accept: ['en conclusion'], answer: '«En conclusión»',
        why: 'El último párrafo inicia con «En conclusión», un conector que anuncia el cierre del texto.' }
    ],
    analiza: [
      { t: 'order', q: 'Ordena la estructura del texto argumentativo.',
        items: ['Tesis: regular es mejor que prohibir', 'Argumento 1: el uso libre afecta la atención', 'Argumento 2: es una herramienta valiosa', 'Argumento 3: favorece la convivencia', 'Contraargumento y refutación: las emergencias', 'Conclusión: construir un reglamento'],
        why: 'El autor presenta su tesis, la sostiene con tres argumentos, responde a una objeción y cierra con una propuesta.' },
      { t: 'classify', q: 'Clasifica cada enunciado como hecho (observable o comprobable) u opinión.',
        cats: ['Hecho', 'Opinión'],
        items: [['Un celular permite consultar un diccionario.', 0], ['La mejor solución es regular su uso.', 1], ['Las notificaciones pueden interrumpir una explicación.', 0], ['Cada escuela debería construir un reglamento.', 1], ['La escuela es el lugar ideal para aprender a usar la tecnología.', 1]],
        why: 'Expresiones como «la mejor», «debería» o «ideal» indican una valoración del autor; los hechos describen algo comprobable.' },
      { t: 'fill', q: 'Completa con el conector adecuado según su función.',
        text: 'El celular puede distraer; [[0]], también puede ser útil. [[1]], sirve para consultar un diccionario. [[2]], conviene regular su uso.',
        blanks: [
          { o: ['sin embargo', 'por ejemplo', 'en primer lugar'], a: 0 },
          { o: ['Por ejemplo', 'Sin embargo', 'Aunque'], a: 0 },
          { o: ['Por lo tanto', 'Por ejemplo', 'A pesar de'], a: 0 }
        ],
        why: '«Sin embargo» expresa contraste, «por ejemplo» introduce un caso concreto y «por lo tanto» presenta una conclusión.' },
      { t: 'mc', q: '¿Qué recurso usa el autor en la frase «si no se enseña ahí, ¿dónde se aprenderá?»?', p: 3,
        o: ['Una pregunta retórica', 'Una cita de autoridad', 'Un dato estadístico', 'Una comparación'], a: 0,
        why: 'Es una pregunta retórica: no espera respuesta, sino que busca que el lector llegue a la conclusión del autor.' },
      { t: 'mc', q: '¿Cómo refuta el autor el contraargumento de las emergencias?', p: 5,
        o: ['Explica que regular no implica quitar el teléfono y que la escuela tiene medios para comunicarse', 'Dice que las emergencias no existen', 'Propone prohibir el celular también en casa', 'Ignora el contraargumento'], a: 0,
        why: 'Reconoce que es una preocupación legítima y responde con dos razones: el teléfono se guarda accesible y la escuela puede avisar a las familias.' },
      { t: 'error', q: 'Detecta el error en este resumen del texto.',
        items: ['El autor propone regular el uso del celular.', 'Considera que el uso libre afecta la atención.', 'Afirma que el celular es malo por sí mismo.', 'Propone que cada escuela construya un reglamento.'], a: 2,
        fix: 'El autor afirma que el celular no es bueno ni malo por sí mismo: depende del uso.',
        why: 'La conclusión lo dice de forma explícita; atribuirle una idea contraria es un error común al resumir.' }
    ],
    reflexiona: [
      { q: '¿Estás de acuerdo con la postura del autor? Escribe tu propia tesis y un argumento que la apoye.',
        guide: ['Tu tesis expresa una postura clara.', 'Tu argumento da una razón, no solo una opinión.', 'Usas al menos un conector (porque, por lo tanto, además…).'],
        model: 'Estoy de acuerdo con regular el celular, porque en mi salón se usa para investigar, pero también distrae cuando no hay reglas. Por lo tanto, los acuerdos son necesarios.' },
      { q: '¿Qué argumento del texto te parece más sólido y cuál más débil? Explica por qué.',
        guide: ['Identificas un argumento sólido.', 'Identificas uno débil.', 'Justificas tu valoración.'],
        model: 'El más sólido es el de la atención, porque todos lo hemos vivido. El más débil es el de la convivencia, porque no todos los grupos usan el celular en el recreo.' },
      { q: 'Propón tres acuerdos para el uso del celular en tu salón.',
        guide: ['Son acuerdos claros y concretos.', 'Consideran usos educativos.', 'Consideran momentos sin pantallas.'],
        model: '1. El celular se guarda en la mochila durante la clase. 2. Solo se usa para investigar cuando el docente lo indique. 3. Los viernes el recreo es libre de pantallas.' }
    ],
    evaluacion: [
      { s: 'Conocimiento', q: '¿Cuántos argumentos presenta el autor a favor de su tesis?', o: ['Tres', 'Uno', 'Cinco', 'Ninguno'], a: 0, why: 'Atención, herramienta valiosa y convivencia: tres argumentos, introducidos por «En primer lugar», «En segundo lugar» y «Por otra parte».' },
      { s: 'Conocimiento', q: '¿Qué preocupación se plantea como contraargumento?', o: ['La necesidad de comunicarse con la familia en una emergencia', 'El costo de los celulares', 'El cansancio visual', 'La pérdida de los teléfonos'], a: 0, why: 'El párrafo 5 presenta la postura de quienes necesitan el celular para emergencias.' },
      { s: 'Comprensión', tf: true, q: 'Según el autor, el celular no es bueno ni malo por sí mismo.', o: ['Verdadero', 'Falso'], a: 0, why: 'Es verdadero: así lo afirma en la conclusión; todo depende del uso.' },
      { s: 'Comprensión', q: '¿Qué función cumple la expresión «En segundo lugar»?', o: ['Ordenar e introducir un nuevo argumento', 'Expresar una contradicción', 'Concluir el texto', 'Dar un ejemplo'], a: 0, why: 'Es un conector de orden que organiza la secuencia de argumentos.' },
      { s: 'Comprensión', q: '¿Qué propone el autor en la conclusión?', o: ['Que cada escuela construya con su comunidad un reglamento de uso', 'Que el gobierno prohíba los celulares', 'Que los estudiantes no lleven celular', 'Que cada estudiante decida libremente'], a: 0, why: 'La propuesta final es un reglamento que indique cuándo y para qué usar el celular.' },
      { s: 'Análisis', q: '¿Cuál de estos enunciados expresa una opinión?', o: ['La tecnología debe estar al servicio del aprendizaje.', 'Los celulares reciben notificaciones.', 'Un celular puede grabar entrevistas.', 'El texto tiene seis párrafos.'], a: 0, why: 'El verbo «debe» expresa una valoración del autor; los demás enunciados describen hechos.' },
      { s: 'Análisis', q: '¿Por qué incluir un contraargumento fortalece el texto?', o: ['Muestra que el autor considera otras posturas y las responde', 'Porque hace el texto más largo', 'Porque demuestra que el autor duda de su tesis', 'Porque confunde al lector'], a: 0, why: 'Al anticipar y refutar objeciones, la argumentación resulta más completa y convincente.' },
      { s: 'Análisis', q: '¿Qué relación tiene el argumento de la convivencia con la tesis?', o: ['La apoya, al proponer momentos libres de pantallas', 'La contradice', 'No tiene relación', 'Propone prohibir el recreo'], a: 0, why: 'Establecer momentos sin pantallas es una forma de regular, que es justamente la tesis.' },
      { s: 'Aplicación', q: 'Si escribieras un texto argumentativo sobre el uniforme escolar, ¿con qué deberías empezar?', o: ['Presentando el tema y tu tesis', 'Con la conclusión', 'Con una lista de precios', 'Con un contraargumento sin postura'], a: 0, why: 'La introducción plantea el tema y la postura que se defenderá.' },
      { s: 'Análisis', q: '¿Cuál es el propósito comunicativo del texto?', o: ['Convencer al lector de una postura', 'Narrar una historia', 'Explicar un fenómeno natural', 'Dar instrucciones'], a: 0, why: 'El texto argumentativo busca persuadir mediante razones.' }
    ]
  }
];

/* =========================================================
   3. CONFIGURACIÓN GENERAL
   ========================================================= */
const STEPS = [
  { k: 'aprende', label: 'Aprende', icon: 'bulb' },
  { k: 'lee', label: 'Lee', icon: 'book' },
  { k: 'comprende', label: 'Comprende', icon: 'search' },
  { k: 'analiza', label: 'Analiza', icon: 'layers' },
  { k: 'reflexiona', label: 'Reflexiona', icon: 'message' },
  { k: 'evaluacion', label: 'Evalúate', icon: 'edit' }
];

const TYPE_META = {
  mc: { label: 'Opción múltiple', icon: 'circle-check', hint: 'Elige la respuesta correcta.' },
  tf: { label: 'Verdadero o falso', icon: 'toggle', hint: 'Decide si el enunciado es verdadero o falso según el texto.' },
  order: { label: 'Ordenar secuencia', icon: 'sort', hint: 'Usa las flechas (o arrastra en computadora) para ordenar.' },
  match: { label: 'Relacionar conceptos', icon: 'link', hint: 'Elige la opción que corresponde a cada elemento.' },
  classify: { label: 'Clasificar', icon: 'grid', hint: 'Asigna cada elemento a la categoría correcta.' },
  fill: { label: 'Completar', icon: 'type', hint: 'Selecciona la palabra o frase que completa correctamente.' },
  error: { label: 'Detectar el error', icon: 'alert', hint: 'Toca el enunciado que contiene información incorrecta.' },
  short: { label: 'Respuesta corta', icon: 'edit', hint: 'Escribe tu respuesta en pocas palabras.' }
};

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Correcto!', '¡Así se lee!', '¡Gran trabajo!'];
const ENCOURAGE = ['Casi lo logras', 'Revisemos juntos', 'Buen intento', 'Vamos a revisarlo'];

const LEVELS = [
  { min: 10, label: 'EXCELENTE', cls: 'lv-10', msg: 'Dominas la lectura en todos sus niveles. ¡Felicidades!' },
  { min: 9, label: 'MUY BIEN', cls: 'lv-9', msg: 'Comprendiste el texto con profundidad. Revisa el detalle que se te escapó.' },
  { min: 8, label: 'BIEN', cls: 'lv-8', msg: 'Tienes una buena comprensión. Repasa las preguntas de análisis para dar el siguiente paso.' },
  { min: 7, label: 'SATISFACTORIO', cls: 'lv-7', msg: 'Comprendes lo esencial. Vuelve al texto para afinar inferencias y detalles.' },
  { min: 6, label: 'PUEDES MEJORAR', cls: 'lv-6', msg: 'Vas por buen camino. Relee el texto y revisa la retroalimentación de cada pregunta.' },
  { min: 0, label: 'NECESITAS REPASAR', cls: 'lv-0', msg: 'Te recomendamos volver a leer y repetir las actividades de práctica antes de intentarlo de nuevo.' }
];

/* =========================================================
   4. UTILIDADES
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ic = (n, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ').trim();
const getReading = (id) => READINGS.find((r) => r.id === id);
const genreOf = (r) => GENRES[r.genre];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/* Mezcla garantizando que el orden sea distinto al original (si es posible) */
function shuffleDifferent(arr) {
  if (arr.length < 2) return arr.slice();
  let a;
  do { a = shuffle(arr); } while (a.every((v, i) => v === arr[i]));
  return a;
}
function fmtTime(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function fmtTimeLong(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(s / 60), r = s % 60;
  if (!m) return `${r} s`;
  return `${m} min ${String(r).padStart(2, '0')} s`;
}
function levelFor(grade) {
  return LEVELS.find((l) => grade >= l.min) || LEVELS[LEVELS.length - 1];
}
function countActivities() {
  return READINGS.reduce((n, r) => n + 1 + r.comprende.length + r.analiza.length + r.reflexiona.length + r.evaluacion.length, 0);
}

/* Almacenamiento local seguro */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
};
const PKEY = 'luralab_comprension_v1';
let PROGRESS = store.get(PKEY, {});
function prog(id) {
  if (!PROGRESS[id]) PROGRESS[id] = { steps: {}, practice: {}, reflex: {}, predict: '', best: null, attempts: 0 };
  return PROGRESS[id];
}
function saveProg() { store.set(PKEY, PROGRESS); }
function markStep(id, k) {
  const p = prog(id);
  if (!p.steps[k]) { p.steps[k] = true; saveProg(); }
}
function stepsDone(id) { const p = PROGRESS[id]; return p ? STEPS.filter((s) => p.steps[s.k]).length : 0; }

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('is-show'), 2400);
}

/* =========================================================
   5. NAVEGACIÓN
   ========================================================= */
let evalTimer = null;

function route() {
  clearInterval(evalTimer);
  closeDrawer();
  closeModal();
  closeNav();
  const parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'lecturas') return showLibrary();
  if (parts[0] === 'lectura' && getReading(parts[1])) {
    const step = STEPS.some((s) => s.k === parts[2]) ? parts[2] : 'aprende';
    return showReading(parts[1], step);
  }
  showLanding();
}

function setView(name) {
  const landing = $('#view-landing');
  const app = $('#view-app');
  landing.hidden = name !== 'landing';
  app.hidden = name === 'landing';
  $$('.main-nav [data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === (name === 'landing' ? 'inicio' : 'lecturas')));
  const fab = $('#fab');
  if (fab) fab.remove();
}

function showLanding() {
  setView('landing');
  renderReadingCards($('#landingReadings'), READINGS);
  if (route._pendingScroll) {
    const id = route._pendingScroll;
    route._pendingScroll = null;
    requestAnimationFrame(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
  } else {
    window.scrollTo(0, 0);
  }
}

function goScroll(id) {
  closeNav();
  if ($('#view-landing').hidden) {
    route._pendingScroll = id;
    location.hash = '#/';
  } else {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}

function closeNav() {
  const nav = $('#mainNav'); const btn = $('#navToggle');
  if (nav) nav.classList.remove('is-open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

/* =========================================================
   6. TARJETAS Y BIBLIOTECA
   ========================================================= */
function renderReadingCards(container, list) {
  if (!container) return;
  if (!list.length) { container.innerHTML = '<p class="empty">No hay lecturas de este tipo todavía.</p>'; return; }
  container.innerHTML = list.map((r) => {
    const g = genreOf(r);
    const p = PROGRESS[r.id];
    const pct = Math.round((stepsDone(r.id) / STEPS.length) * 100);
    const best = p && p.best !== null && p.best !== undefined ? `<span class="best">${ic('award')} ${p.best.toFixed(1)}</span>` : '';
    const nActs = r.comprende.length + r.analiza.length + r.reflexiona.length + r.evaluacion.length + 1;
    return `
      <a class="rcard" href="#/lectura/${r.id}/aprende">
        <div class="rcard-top g-${g.color}">
          ${ic(g.icon, 'big-ic')}
          <span class="rcard-type">${esc(g.name)}</span>
          <h3 class="rcard-title">${esc(r.title)}</h3>
        </div>
        <div class="rcard-body">
          <p class="rcard-desc">${esc(r.desc)}</p>
          <div class="rcard-meta">
            <span>${ic('clock')} ${r.minutes} min de lectura</span>
            <span>${ic('sparkle')} ${nActs} actividades</span>
          </div>
          <div class="rcard-progress" aria-label="Progreso ${pct}%"><i style="width:${pct}%"></i></div>
          <div class="rcard-foot">
            <span class="rcard-go">${pct === 0 ? 'Comenzar' : pct === 100 ? 'Repasar' : 'Continuar'} ${ic('right')}</span>
            ${best}
          </div>
        </div>
      </a>`;
  }).join('');
}

let libraryFilter = 'todas';
function showLibrary() {
  setView('app');
  const app = $('#view-app');
  const genres = [...new Set(READINGS.map((r) => r.genre))];
  app.innerHTML = `
    <section class="container library">
      <div class="page-head">
        <p class="kicker">Biblioteca LURA LAB</p>
        <h1>Elige tu lectura</h1>
        <p>Cada lectura incluye una lección sobre el tipo de texto, actividades de práctica y una evaluación final con calificación automática.</p>
      </div>
      <div class="chips" role="tablist" aria-label="Filtrar por tipo de texto">
        <button class="chip" data-filter="todas">Todas</button>
        ${genres.map((g) => `<button class="chip" data-filter="${g}">${ic(GENRES[g].icon)} ${esc(GENRES[g].name)}</button>`).join('')}
      </div>
      <div class="reading-grid" id="libGrid"></div>
    </section>`;
  const paint = () => {
    $$('.chip', app).forEach((c) => c.classList.toggle('is-active', c.dataset.filter === libraryFilter));
    renderReadingCards($('#libGrid'), libraryFilter === 'todas' ? READINGS : READINGS.filter((r) => r.genre === libraryFilter));
  };
  $$('.chip', app).forEach((c) => c.addEventListener('click', () => { libraryFilter = c.dataset.filter; paint(); }));
  paint();
  window.scrollTo(0, 0);
}

/* =========================================================
   7. LECTOR (pasos)
   ========================================================= */
function articleHTML(r, forDrawer = false) {
  const g = genreOf(r);
  let n = 0;
  const body = r.text.map((b) => {
    if (typeof b === 'string') {
      n++;
      return `<p class="para" id="${forDrawer ? 'd' : 'm'}para-${n}"><span class="para-n">${n}</span>${esc(b)}</p>`;
    }
    if (b.h) return `<h3 class="article-h">${esc(b.h)}</h3>`;
    if (b.deck) return `<p class="article-deck">${esc(b.deck)}</p>`;
    if (b.dateline) return `<p class="article-dateline">${esc(b.dateline)}</p>`;
    return '';
  }).join('');
  return `
    <article class="article">
      <span class="article-type">${esc(g.name)}</span>
      <h2>${esc(r.title)}</h2>
      <p class="article-source">${esc(r.source)}</p>
      ${body}
      ${r.note ? `<p class="article-note">${esc(r.note)}</p>` : ''}
    </article>`;
}

function showReading(id, stepKey) {
  setView('app');
  const r = getReading(id);
  const g = genreOf(r);
  const app = $('#view-app');
  const idx = STEPS.findIndex((s) => s.k === stepKey);
  const p = prog(id);

  app.innerHTML = `
    <div class="container reader-top">
      <a href="#/lecturas" class="back">${ic('left')} Todas las lecturas</a>
      <div class="reader-heading">
        <span class="badge g-${g.color}">${ic(g.icon)} ${esc(g.name)}</span>
        <h1>${esc(r.title)}</h1>
      </div>
    </div>
    <div class="stepper-wrap">
      <nav class="stepper" aria-label="Etapas de la lectura">
        ${STEPS.map((s, i) => `
          <button class="step-btn ${i === idx ? 'is-current' : ''} ${p.steps[s.k] ? 'is-done' : ''}" data-step="${s.k}" ${i === idx ? 'aria-current="step"' : ''}>
            <span class="step-dot">${p.steps[s.k] && i !== idx ? ic('check') : ic(s.icon)}</span>${s.label}
          </button>`).join('')}
      </nav>
    </div>
    <div class="reader-body" id="stepContent"></div>`;

  $$('.step-btn', app).forEach((b) => b.addEventListener('click', () => { location.hash = `#/lectura/${id}/${b.dataset.step}`; }));
  const cur = $('.step-btn.is-current', app);
  if (cur) cur.scrollIntoView({ inline: 'center', block: 'nearest' });

  // Panel de lectura disponible en todos los pasos excepto "Lee"
  $('#drawerBody').innerHTML = articleHTML(r, true);
  if (stepKey !== 'lee') {
    const fab = document.createElement('button');
    fab.className = 'fab'; fab.id = 'fab'; fab.type = 'button';
    fab.innerHTML = `${ic('book')} Ver lectura`;
    fab.addEventListener('click', () => openDrawer());
    document.body.appendChild(fab);
  }

  const content = $('#stepContent');
  const renderers = { aprende: stepAprende, lee: stepLee, comprende: stepPractice, analiza: stepPractice, reflexiona: stepReflexiona, evaluacion: stepEvaluacion };
  renderers[stepKey](r, content, stepKey);
  window.scrollTo(0, 0);
}

function stepNav(r, k, nextLabel) {
  const i = STEPS.findIndex((s) => s.k === k);
  const prev = STEPS[i - 1], next = STEPS[i + 1];
  const wrap = document.createElement('div');
  wrap.className = 'step-nav';
  wrap.innerHTML = `
    ${prev ? `<button class="btn btn--outline" data-go="${prev.k}">${ic('left')} ${prev.label}</button>` : '<span></span>'}
    ${next ? `<button class="btn btn--primary" data-go="${next.k}" data-mark="${k}">${nextLabel || 'Continuar: ' + next.label} ${ic('right')}</button>` : ''}`;
  $$('[data-go]', wrap).forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.mark) markStep(r.id, b.dataset.mark);
    location.hash = `#/lectura/${r.id}/${b.dataset.go}`;
  }));
  return wrap;
}

function stepIntro(kicker, title, text) {
  return `<div class="step-intro"><p class="kicker">${kicker}</p><h2>${title}</h2><p>${text}</p></div>`;
}

/* ---------- Paso 1: Aprende ---------- */
function diagramHTML(d) {
  if (d.type === 'pyramid') {
    return `<div class="diagram"><p class="diagram-title">${ic('grid')} ${esc(d.title)}</p>
      <div class="pyramid">${d.levels.map((l) => `<div class="pyr-level">${esc(l)}</div>`).join('')}</div></div>`;
  }
  const parts = [];
  d.steps.forEach((s, i) => {
    if (i > 0) {
      const sep = d.seps ? `<span>${esc(d.seps[i - 1])}</span>` : ic('right');
      parts.push(`<div class="flow-sep" aria-hidden="true">${sep}</div>`);
    }
    parts.push(`<div class="flow-step"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`);
  });
  return `<div class="diagram"><p class="diagram-title">${ic('compass')} ${esc(d.title)}</p><div class="flow">${parts.join('')}</div></div>`;
}

function stepAprende(r, el) {
  const g = genreOf(r);
  const art = ['Leyenda', 'Noticia', 'Biografía'].includes(g.name) ? 'una' : 'un';
  el.innerHTML = `
    ${stepIntro('Paso 1 · Aprende', `¿Qué es ${art} ${g.name.toLowerCase()}?`, 'Antes de leer, conoce las características de este tipo de texto. Te ayudarán a comprenderlo mejor.')}
    <section class="lesson">
      <p class="lesson-def">${esc(g.def)}</p>
      <div class="feat-list">
        ${g.features.map((f, i) => `<div class="feat-item"><span class="feat-num">${i + 1}</span><div><b>${esc(f[0])}</b><p>${esc(f[1])}</p></div></div>`).join('')}
      </div>
      ${diagramHTML(g.diagram)}
      ${g.note ? `<div class="callout callout--blue">${ic('alert')}<p><b>Para no confundir</b>${esc(g.note)}</p></div>` : ''}
      <div class="callout callout--gold">${ic('bulb')}<p><b>Estrategia de lectura</b>${esc(g.strategy)}</p></div>
    </section>
    <div class="step-intro" style="margin-top:30px"><p class="kicker">Comprueba lo que aprendiste</p></div>
    <div class="acts" id="aprendeActs"></div>`;
  const acts = $('#aprendeActs', el);
  acts.appendChild(activityCard(g.check, 1, () => markStep(r.id, 'aprende')));
  el.appendChild(stepNav(r, 'aprende', 'Ir a la lectura'));
}

/* ---------- Paso 2: Lee ---------- */
function stepLee(r, el) {
  const p = prog(r.id);
  el.innerHTML = `
    ${stepIntro('Paso 2 · Lee', 'Es momento de leer', 'Lee con atención. Los párrafos están numerados para que puedas volver a ellos durante las actividades.')}
    <div class="predict">
      <label for="predictInput">${ic('compass')} Antes de leer</label>
      <p>${esc(r.predict)}</p>
      <textarea class="textarea" id="predictInput" rows="2" placeholder="Escribe tu predicción…" style="min-height:80px">${esc(p.predict || '')}</textarea>
    </div>
    ${articleHTML(r)}
    ${r.glossary ? `<section class="glossary lesson"><h3>${ic('book')} Glosario</h3><dl>${r.glossary.map((w) => `<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl></section>` : ''}
    <div class="callout callout--teal">${ic('search')}<p><b>Después de leer</b>Vuelve a tu predicción: ¿acertaste? Identificar en qué cambió tu idea también es comprender.</p></div>`;
  const ta = $('#predictInput', el);
  ta.addEventListener('input', () => { p.predict = ta.value; saveProg(); });
  el.appendChild(stepNav(r, 'lee', 'Ya leí: ¡a comprender!'));
}

/* ---------- Pasos 3 y 4: Comprende / Analiza ---------- */
function stepPractice(r, el, k) {
  const list = r[k];
  const intro = k === 'comprende'
    ? stepIntro('Paso 3 · Comprende', 'Comprensión literal', 'Localiza la información que el texto dice de forma explícita. Si lo necesitas, consulta la lectura con el botón «Ver lectura».')
    : stepIntro('Paso 4 · Analiza · Reto', 'Comprensión inferencial', 'Ahora ve más allá de lo que dice el texto: inferencias, intención, relaciones y conclusiones.');
  el.innerHTML = `${intro}<div class="acts" id="practiceActs"></div><div id="practiceScore"></div>`;
  const acts = $('#practiceActs', el);
  const results = {};
  const updateScore = () => {
    const done = Object.keys(results).length;
    const ok = Object.values(results).filter(Boolean).length;
    const box = $('#practiceScore', el);
    if (done === list.length) {
      markStep(r.id, k);
      const st = $(`.step-btn[data-step="${k}"]`);
      if (st) st.classList.add('is-done');
      box.innerHTML = `<div class="score-bar">${ic('award')}<div><b>${ok} de ${list.length}</b><p>${ok === list.length ? '¡Perfecto! Resolviste todo correctamente.' : 'Revisa la retroalimentación de las actividades que fallaste antes de continuar.'}</p></div></div>`;
    } else {
      box.innerHTML = '';
    }
  };
  list.forEach((act, i) => {
    acts.appendChild(activityCard(act, i + 1, (ok) => {
      results[i] = ok;
      prog(r.id).practice[`${k}-${i}`] = ok;
      saveProg();
      updateScore();
    }));
  });
  el.appendChild(stepNav(r, k));
}

/* ---------- Paso 5: Reflexiona ---------- */
function stepReflexiona(r, el) {
  const p = prog(r.id);
  el.innerHTML = `
    ${stepIntro('Paso 5 · Reflexiona', 'Comprensión crítica', 'No hay una sola respuesta correcta. Escribe con tus palabras y después compara tu respuesta con la guía de orientación.')}
    <div class="acts" id="reflexList"></div>
    <div class="callout callout--blue">${ic('users')}<p><b>Para compartir con tu docente</b>Estas respuestas no se califican de forma automática. Puedes copiarlas y enviarlas a tu maestra o maestro.</p></div>
    <div class="act-actions"><button class="btn btn--outline" id="copyReflex">${ic('copy')} Copiar mis respuestas</button></div>`;
  const list = $('#reflexList', el);
  r.reflexiona.forEach((item, i) => {
    const box = document.createElement('article');
    box.className = 'reflex';
    box.innerHTML = `
      <div class="act-head"><span class="act-num">${i + 1}</span><span class="act-type">${ic('message')} Interpretación</span></div>
      <p class="reflex-q">${esc(item.q)}</p>
      <label class="sr-only" for="rf-${i}">Tu respuesta</label>
      <textarea class="textarea" id="rf-${i}" placeholder="Escribe tu respuesta…">${esc(p.reflex[i] || '')}</textarea>
      <div class="reflex-meta"><span class="rf-count">0 palabras</span><button class="btn btn--outline btn--sm rf-guide" type="button">${ic('compass')} Ver orientación</button></div>
      <div class="guide" hidden>
        <b>Revisa tu respuesta. ¿Cumple con lo siguiente?</b>
        ${item.guide.map((gd) => `<label><input type="checkbox"> <span>${esc(gd)}</span></label>`).join('')}
        <div class="guide-model"><b>Ejemplo de respuesta posible</b><em>${esc(item.model)}</em></div>
      </div>`;
    const ta = $('textarea', box), cnt = $('.rf-count', box), btn = $('.rf-guide', box), guide = $('.guide', box);
    const upd = () => {
      const w = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      cnt.textContent = `${w} ${w === 1 ? 'palabra' : 'palabras'}`;
      btn.disabled = w < 5;
      btn.title = w < 5 ? 'Escribe al menos cinco palabras para ver la orientación' : '';
    };
    ta.addEventListener('input', () => { p.reflex[i] = ta.value; saveProg(); upd(); });
    btn.addEventListener('click', () => { guide.hidden = false; btn.hidden = true; });
    upd();
    list.appendChild(box);
  });
  $('#copyReflex', el).addEventListener('click', () => {
    const lines = [`LURA LAB · Comprensión Lectora`, `Lectura: ${r.title}`, ''];
    r.reflexiona.forEach((it, i) => { lines.push(`${i + 1}. ${it.q}`, (p.reflex[i] || '(sin respuesta)').trim(), ''); });
    copyText(lines.join('\n'));
  });
  el.appendChild(stepNav(r, 'reflexiona', 'Ir a la evaluación'));
}

function copyText(txt) {
  const done = () => toast('Respuestas copiadas. Pégalas donde quieras compartirlas.');
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('No se pudo copiar automáticamente.'); }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
  else fallback();
}

/* =========================================================
   8. MOTOR DE ACTIVIDADES
   ========================================================= */
function activityCard(act, n, onResult) {
  const meta = TYPE_META[act.t];
  const card = document.createElement('article');
  card.className = 'act';
  card.dataset.type = act.t;
  card.innerHTML = `
    <header class="act-head">
      <span class="act-num">${n}</span>
      <span class="act-type">${ic(meta.icon)} ${meta.label}</span>
      ${act.p ? `<button type="button" class="act-ref" data-p="${act.p}">${ic('book')} Pista: párrafo ${act.p}</button>` : ''}
    </header>
    <h3 class="act-q">${esc(act.q)}</h3>
    <p class="act-hint">${meta.hint}</p>
    <div class="act-body"></div>
    <div class="act-actions"><button type="button" class="btn btn--primary act-check" disabled>${ic('check')} Comprobar</button></div>
    <div class="feedback" hidden></div>`;
  const body = $('.act-body', card);
  const btn = $('.act-check', card);
  const api = BUILDERS[act.t](act, body, () => { btn.disabled = !api.ready(); });
  btn.disabled = !api.ready();
  btn.addEventListener('click', () => {
    if (!api.ready()) return;
    const ok = api.check();
    btn.closest('.act-actions').remove();
    card.classList.add(ok ? 'is-ok' : 'is-ko');
    const fb = $('.feedback', card);
    fb.hidden = false;
    fb.innerHTML = feedbackHTML(ok, act, api.answer());
    fb.setAttribute('role', 'status');
    if (onResult) onResult(ok);
  });
  return card;
}

function feedbackHTML(ok, item, answerHTML) {
  if (ok) {
    return `<div class="fb fb--ok"><span class="fb-icon">${ic('check')}</span><div><strong>${pick(PRAISE)}</strong><p><span class="fb-label">¿Por qué es correcta?</span> ${esc(item.why)}</p></div></div>`;
  }
  return `<div class="fb fb--ko"><span class="fb-icon">${ic('x')}</span><div><strong>${pick(ENCOURAGE)}</strong>
    <div class="fb-answer"><span class="fb-label">Respuesta correcta:</span> ${answerHTML}</div>
    ${item.fix ? `<p><span class="fb-label">Corrección:</span> ${esc(item.fix)}</p>` : ''}
    <p><span class="fb-label">Explicación:</span> ${esc(item.why)}</p>
    ${item.p ? `<button type="button" class="link-btn" data-p="${item.p}">Volver al párrafo ${item.p} de la lectura</button>` : ''}
  </div></div>`;
}

/* Opciones tipo botón (opción múltiple, V/F, detectar error) */
function choiceBuilder(labels, correctIdx, body, onChange, { cls = '', shuffleOpts = true, markHTML = true } = {}) {
  const order = shuffleOpts ? shuffle(labels.map((_, i) => i)) : labels.map((_, i) => i);
  let sel = null, locked = false;
  body.innerHTML = `<div class="opts ${cls}">${order.map((i) => `
    <button type="button" class="opt" data-idx="${i}">${markHTML ? `<span class="opt-mark">${ic('check')}</span>` : ''}<span>${esc(labels[i])}</span></button>`).join('')}</div>`;
  const btns = $$('.opt', body);
  btns.forEach((b) => b.addEventListener('click', () => {
    if (locked) return;
    btns.forEach((x) => { x.classList.remove('is-sel'); x.setAttribute('aria-pressed', 'false'); });
    b.classList.add('is-sel'); b.setAttribute('aria-pressed', 'true');
    sel = +b.dataset.idx;
    onChange();
  }));
  return {
    ready: () => sel !== null,
    selected: () => sel,
    check() {
      locked = true;
      btns.forEach((b) => {
        const i = +b.dataset.idx;
        b.disabled = true;
        b.classList.remove('is-sel');
        if (i === correctIdx) { b.classList.add('is-right'); }
        else if (i === sel) { b.classList.add('is-wrong'); $('.opt-mark', b) && ($('.opt-mark', b).innerHTML = ic('x')); }
      });
      return sel === correctIdx;
    }
  };
}

const BUILDERS = {
  mc(act, body, onChange) {
    const c = choiceBuilder(act.o, act.a, body, onChange);
    return { ready: c.ready, check: c.check, answer: () => esc(act.o[act.a]) };
  },

  tf(act, body, onChange) {
    const c = choiceBuilder(['Verdadero', 'Falso'], act.a ? 0 : 1, body, onChange, { cls: 'opts--tf', shuffleOpts: false });
    return { ready: c.ready, check: c.check, answer: () => (act.a ? 'Verdadero' : 'Falso') };
  },

  error(act, body, onChange) {
    const c = choiceBuilder(act.items, act.a, body, onChange, { cls: 'opts--error', shuffleOpts: false });
    return { ready: c.ready, check: c.check, answer: () => `El enunciado incorrecto es: «${esc(act.items[act.a])}»` };
  },

  short(act, body, onChange) {
    body.innerHTML = `<input type="text" class="short-input" placeholder="Tu respuesta…" autocomplete="off" maxlength="120" aria-label="Tu respuesta">`;
    const inp = $('input', body);
    inp.addEventListener('input', onChange);
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); const b = body.parentElement.querySelector('.act-check'); if (b && !b.disabled) b.click(); }
    });
    return {
      ready: () => inp.value.trim().length > 0,
      check() {
        const v = norm(inp.value);
        const ok = act.accept.some((a) => v.includes(norm(a)));
        inp.readOnly = true;
        inp.classList.add(ok ? 'is-right' : 'is-wrong');
        return ok;
      },
      answer: () => esc(act.answer)
    };
  },

  order(act, body, onChange) {
    const start = shuffleDifferent(act.items.map((_, i) => i));
    body.innerHTML = `<ol class="order-list">${start.map((i) => `
      <li class="order-item" draggable="true" data-idx="${i}">
        <span>${esc(act.items[i])}</span>
        <span class="order-btns">
          <button type="button" class="o-up" aria-label="Subir">${ic('up')}</button>
          <button type="button" class="o-down" aria-label="Bajar">${ic('down')}</button>
        </span>
      </li>`).join('')}</ol>`;
    const list = $('.order-list', body);
    let locked = false, dragEl = null, touched = false;
    const refresh = () => {
      const items = $$('.order-item', list);
      items.forEach((li, k) => {
        $('.o-up', li).disabled = locked || k === 0;
        $('.o-down', li).disabled = locked || k === items.length - 1;
      });
    };
    const moved = (li) => { touched = true; li.classList.remove('flash'); void li.offsetWidth; li.classList.add('flash'); refresh(); onChange(); };
    list.addEventListener('click', (e) => {
      if (locked) return;
      const up = e.target.closest('.o-up'), down = e.target.closest('.o-down');
      if (!up && !down) return;
      const li = e.target.closest('.order-item');
      if (up && li.previousElementSibling) list.insertBefore(li, li.previousElementSibling);
      if (down && li.nextElementSibling) list.insertBefore(li.nextElementSibling, li);
      moved(li);
    });
    // Arrastrar y soltar (computadora)
    list.addEventListener('dragstart', (e) => {
      if (locked) return e.preventDefault();
      dragEl = e.target.closest('.order-item');
      if (!dragEl) return;
      dragEl.classList.add('is-drag');
      try { e.dataTransfer.setData('text/plain', ''); } catch (err) { /* */ }
      e.dataTransfer.effectAllowed = 'move';
    });
    list.addEventListener('dragover', (e) => {
      if (!dragEl) return;
      e.preventDefault();
      const over = e.target.closest('.order-item');
      if (!over || over === dragEl) return;
      const rect = over.getBoundingClientRect();
      const after = e.clientY > rect.top + rect.height / 2;
      list.insertBefore(dragEl, after ? over.nextElementSibling : over);
    });
    list.addEventListener('dragend', () => { if (dragEl) { dragEl.classList.remove('is-drag'); moved(dragEl); dragEl = null; } });
    refresh();
    return {
      ready: () => touched,
      check() {
        locked = true;
        let ok = true;
        $$('.order-item', list).forEach((li, k) => {
          li.draggable = false;
          const good = +li.dataset.idx === k;
          if (!good) ok = false;
          li.classList.add(good ? 'is-right' : 'is-wrong');
        });
        refresh();
        return ok;
      },
      answer: () => `<ol>${act.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`
    };
  },

  match(act, body, onChange) {
    const rights = shuffle(act.pairs.map((_, i) => i));
    body.innerHTML = `<div class="match-list">${act.pairs.map((pr, i) => `
      <div class="match-row" data-i="${i}">
        <span class="match-left">${esc(pr[0])}</span>
        <select class="select" aria-label="Relación para ${esc(pr[0])}">
          <option value="">Elige una opción…</option>
          ${rights.map((j) => `<option value="${j}">${esc(act.pairs[j][1])}</option>`).join('')}
        </select>
      </div>`).join('')}</div>`;
    const sels = $$('select', body);
    sels.forEach((s) => s.addEventListener('change', onChange));
    return {
      ready: () => sels.every((s) => s.value !== ''),
      check() {
        let ok = true;
        sels.forEach((s, i) => {
          const good = +s.value === i;
          if (!good) ok = false;
          s.disabled = true;
          s.closest('.match-row').classList.add(good ? 'is-right' : 'is-wrong');
        });
        return ok;
      },
      answer: () => `<ul>${act.pairs.map((p) => `<li><b>${esc(p[0])}</b> → ${esc(p[1])}</li>`).join('')}</ul>`
    };
  },

  classify(act, body, onChange) {
    const order = shuffle(act.items.map((_, i) => i));
    const chosen = {};
    body.innerHTML = `<div class="class-list">${order.map((i) => `
      <div class="class-row" data-i="${i}">
        <span class="class-text">${esc(act.items[i][0])}</span>
        <div class="seg" role="group">${act.cats.map((c, ci) => `<button type="button" data-c="${ci}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>
      </div>`).join('')}</div>`;
    let locked = false;
    $$('.class-row', body).forEach((row) => {
      const i = +row.dataset.i;
      $$('.seg button', row).forEach((b) => b.addEventListener('click', () => {
        if (locked) return;
        $$('.seg button', row).forEach((x) => { x.classList.remove('is-sel'); x.setAttribute('aria-pressed', 'false'); });
        b.classList.add('is-sel'); b.setAttribute('aria-pressed', 'true');
        chosen[i] = +b.dataset.c;
        onChange();
      }));
    });
    return {
      ready: () => Object.keys(chosen).length === act.items.length,
      check() {
        locked = true;
        let ok = true;
        $$('.class-row', body).forEach((row) => {
          const i = +row.dataset.i;
          const good = chosen[i] === act.items[i][1];
          if (!good) ok = false;
          row.classList.add(good ? 'is-right' : 'is-wrong');
          $$('.seg button', row).forEach((b) => { b.disabled = true; });
        });
        return ok;
      },
      answer: () => `<ul>${act.items.map((it) => `<li>${esc(it[0])} → <b>${esc(act.cats[it[1]])}</b></li>`).join('')}</ul>`
    };
  },

  fill(act, body, onChange) {
    const parts = act.text.split(/\[\[(\d+)\]\]/);
    let html = '';
    parts.forEach((part, k) => {
      if (k % 2 === 0) { html += esc(part); return; }
      const bi = +part, bl = act.blanks[bi];
      const order = shuffle(bl.o.map((_, i) => i));
      html += `<select class="select" data-b="${bi}" aria-label="Espacio ${bi + 1}"><option value="">Elige…</option>${order.map((i) => `<option value="${i}">${esc(bl.o[i])}</option>`).join('')}</select>`;
    });
    body.innerHTML = `<p class="fill-text">${html}</p>`;
    const sels = $$('select', body);
    sels.forEach((s) => s.addEventListener('change', onChange));
    return {
      ready: () => sels.every((s) => s.value !== ''),
      check() {
        let ok = true;
        sels.forEach((s) => {
          const good = +s.value === act.blanks[+s.dataset.b].a;
          if (!good) ok = false;
          s.disabled = true;
          s.classList.add(good ? 'is-right' : 'is-wrong');
        });
        return ok;
      },
      answer: () => {
        const filled = act.text.replace(/\[\[(\d+)\]\]/g, (_, b) => `§${b}§`);
        return esc(filled).replace(/§(\d+)§/g, (_, b) => `<b><u>${esc(act.blanks[+b].o[act.blanks[+b].a])}</u></b>`);
      }
    };
  }
};

/* =========================================================
   9. EVALUACIÓN
   ========================================================= */
let EVAL = null;

function stepEvaluacion(r, el) {
  if (EVAL && EVAL.id === r.id) {
    if (EVAL.end) return renderResults(r, el);
    return renderEvalQuestion(r, el);
  }
  renderEvalIntro(r, el);
}

function renderEvalIntro(r, el) {
  const p = prog(r.id);
  const savedName = store.get('luralab_alumno', '');
  const skills = [...new Set(r.evaluacion.map((q) => q.s))];
  el.innerHTML = `
    <section class="eval-intro">
      <div class="eval-intro-top">
        <p class="kicker" style="color:var(--gold)">Paso 6 · Evalúate</p>
        <h2>Evaluación final</h2>
        <p>${esc(r.title)}</p>
      </div>
      <div class="eval-intro-body">
        <div class="eval-facts">
          <div class="eval-fact"><b>${r.evaluacion.length}</b><span>preguntas</span></div>
          <div class="eval-fact"><b>10</b><span>calificación máxima</span></div>
          <div class="eval-fact"><b>${skills.length}</b><span>habilidades evaluadas</span></div>
          <div class="eval-fact"><b>${p.best !== null && p.best !== undefined ? p.best.toFixed(1) : '—'}</b><span>tu mejor resultado</span></div>
        </div>
        <p style="color:var(--muted)">Se evalúan: ${skills.map((s) => `<span class="skill-tag s-${s}">${s}</span>`).join(' ')}. Después de cada respuesta verás una explicación. Puedes consultar la lectura cuando lo necesites.</p>
        <form id="nameForm" class="field" novalidate>
          <label for="studentName">Escribe tu nombre para comenzar</label>
          <input type="text" id="studentName" class="short-input" maxlength="60" autocomplete="off" placeholder="Nombre y apellido" value="${esc(savedName)}">
          <small>Solo se usa para mostrarlo en tu resultado. No se envía ni se comparte.</small>
          <p class="field-error" id="nameError" hidden>Escribe tu nombre (al menos 2 letras) para iniciar.</p>
          <button type="submit" class="btn btn--gold btn--lg btn--block" style="margin-top:18px">${ic('flag')} Iniciar evaluación</button>
        </form>
      </div>
    </section>`;
  $('#nameForm', el).addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#studentName', el).value.replace(/\s+/g, ' ').trim();
    if (name.replace(/[^A-Za-zÀ-ÿñÑ]/g, '').length < 2) {
      $('#nameError', el).hidden = false;
      $('#studentName', el).focus();
      return;
    }
    store.set('luralab_alumno', name);
    startEval(r, name);
    renderEvalQuestion(r, el);
  });
  el.appendChild(stepNav(r, 'evaluacion'));
}

function startEval(r, name) {
  EVAL = {
    id: r.id,
    name,
    start: Date.now(),
    end: null,
    cur: 0,
    items: r.evaluacion.map((q, i) => ({ i, pick: null, ok: null }))
  };
}

function renderEvalQuestion(r, el) {
  clearInterval(evalTimer);
  const total = EVAL.items.length;
  const st = EVAL.items[EVAL.cur];
  const q = r.evaluacion[st.i];
  el.innerHTML = `
    <div class="eval-top">
      <span class="eval-count">Pregunta ${EVAL.cur + 1} de ${total}</span>
      <span class="eval-timer" aria-label="Tiempo transcurrido">${ic('clock')} <span id="evTime">${fmtTime(Date.now() - EVAL.start)}</span></span>
    </div>
    <div class="progress" aria-hidden="true"><i style="width:${(EVAL.cur / total) * 100}%"></i></div>
    <article class="act" id="evalCard">
      <header class="act-head"><span class="act-num">${EVAL.cur + 1}</span><span class="skill-tag s-${q.s}">${q.s}</span></header>
      <h3 class="act-q">${esc(q.q)}</h3>
      <p class="act-hint">${q.tf ? 'Decide si el enunciado es verdadero o falso.' : 'Elige la respuesta correcta.'}</p>
      <div class="act-body"></div>
      <div class="act-actions"><button type="button" class="btn btn--primary" id="evAnswer" disabled>${ic('check')} Responder</button></div>
      <div class="feedback" hidden></div>
    </article>`;
  evalTimer = setInterval(() => { const t = $('#evTime'); if (t) t.textContent = fmtTime(Date.now() - EVAL.start); }, 1000);
  const card = $('#evalCard', el);
  const btn = $('#evAnswer', el);
  const choice = choiceBuilder(q.o, q.a, $('.act-body', card), () => { btn.disabled = false; }, { cls: q.tf ? 'opts--tf' : '', shuffleOpts: !q.tf });
  btn.addEventListener('click', () => {
    if (!choice.ready()) return;
    const ok = choice.check();
    st.pick = choice.selected();
    st.ok = ok;
    card.classList.add(ok ? 'is-ok' : 'is-ko');
    const fb = $('.feedback', card);
    fb.hidden = false;
    fb.innerHTML = feedbackHTML(ok, q, esc(q.o[q.a]));
    const last = EVAL.cur === total - 1;
    const actions = btn.parentElement;
    actions.innerHTML = `<button type="button" class="btn ${last ? 'btn--gold' : 'btn--primary'}" id="evNext">${last ? `${ic('award')} Ver mi resultado` : `Siguiente pregunta ${ic('right')}`}</button>`;
    card.appendChild(actions);
    $('.progress i', el).style.width = `${((EVAL.cur + 1) / total) * 100}%`;
    $('#evNext', el).addEventListener('click', () => {
      if (last) {
        EVAL.end = Date.now();
        clearInterval(evalTimer);
        finishEval(r);
        renderResults(r, el);
      } else {
        EVAL.cur++;
        renderEvalQuestion(r, el);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    $('#evNext', el).focus({ preventScroll: true });
  });
}

function computeResult() {
  const total = EVAL.items.length;
  const correct = EVAL.items.filter((x) => x.ok).length;
  const grade = (correct / total) * 10;
  return { total, correct, wrong: total - correct, grade, pct: Math.round((correct / total) * 100), time: EVAL.end - EVAL.start };
}

function finishEval(r) {
  const res = computeResult();
  const p = prog(r.id);
  p.attempts = (p.attempts || 0) + 1;
  if (p.best === null || p.best === undefined || res.grade > p.best) p.best = Math.round(res.grade * 10) / 10;
  p.steps.evaluacion = true;
  saveProg();
  const st = $('.step-btn[data-step="evaluacion"]');
  if (st) st.classList.add('is-done');
}

function renderResults(r, el) {
  const res = computeResult();
  const lv = levelFor(res.grade);
  const C = 2 * Math.PI * 80;
  const bySkill = {};
  EVAL.items.forEach((it) => {
    const s = r.evaluacion[it.i].s;
    bySkill[s] = bySkill[s] || { ok: 0, n: 0 };
    bySkill[s].n++;
    if (it.ok) bySkill[s].ok++;
  });
  const date = new Date(EVAL.end).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
  el.innerHTML = `
    <section class="results" id="results">
      <div class="results-top">
        <p class="results-brand">LURA<b> LAB</b> · COMPRENSIÓN LECTORA</p>
        <p class="results-name">${esc(EVAL.name)}</p>
        <p class="results-reading">${esc(r.title)}</p>
        <div class="ring">
          <svg viewBox="0 0 190 190" aria-hidden="true">
            <circle class="ring-bg" cx="95" cy="95" r="80"/>
            <circle class="ring-fg" cx="95" cy="95" r="80" stroke-dasharray="${C}" stroke-dashoffset="${C}"/>
          </svg>
          <div class="ring-val"><strong id="gradeNum">${res.grade.toFixed(1)}</strong><span>de 10</span></div>
        </div>
        <span class="level ${lv.cls}">${lv.label}</span>
        <p class="results-msg">${esc(lv.msg)}</p>
      </div>
      <div class="results-body">
        <div class="stats">
          <div class="stat">${ic('target')}<b>${res.pct}%</b><span>de aciertos</span></div>
          <div class="stat stat--ok">${ic('check')}<b>${res.correct}</b><span>respuestas correctas</span></div>
          <div class="stat stat--ko">${ic('x')}<b>${res.wrong}</b><span>respuestas incorrectas</span></div>
          <div class="stat">${ic('clock')}<b>${fmtTimeLong(res.time)}</b><span>tiempo empleado</span></div>
        </div>

        <div class="skills">
          <h3>${ic('trend')} Desempeño por habilidad</h3>
          ${Object.entries(bySkill).map(([s, v]) => `
            <div class="skill-row"><span>${s}</span><span>${v.ok}/${v.n}</span><span class="bar"><i style="width:0" data-w="${(v.ok / v.n) * 100}"></i></span></div>`).join('')}
        </div>

        <div class="review">
          <h3>${ic('search')} Revisión de respuestas</h3>
          ${EVAL.items.map((it, k) => {
            const q = r.evaluacion[it.i];
            return `<div class="review-item">
              <span class="ri-ic ${it.ok ? 'ri-ok' : 'ri-ko'}">${ic(it.ok ? 'check' : 'x')}</span>
              <div><p class="ri-q">${k + 1}. ${esc(q.q)}</p>
              <p class="ri-a">Tu respuesta: ${esc(q.o[it.pick])}</p>
              ${it.ok ? '' : `<p class="ri-a"><b>Correcta:</b> ${esc(q.o[q.a])}</p>`}</div>
            </div>`;
          }).join('')}
        </div>

        <div class="results-actions">
          <button class="btn btn--gold" id="retry">${ic('refresh')} Volver a realizar</button>
          <a class="btn btn--primary" href="#/lecturas">${ic('book')} Elegir otra lectura</a>
          <button class="btn btn--outline" id="printRes">${ic('printer')} Imprimir o guardar</button>
        </div>
        <p class="results-date">Calificación = (${res.correct} ÷ ${res.total}) × 10 = ${res.grade.toFixed(1)} · ${date} · Prof. Omar Alejandro Luna Rangel</p>
      </div>
    </section>`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const fg = $('.ring-fg', el);
    if (fg) fg.style.strokeDashoffset = String(C * (1 - res.grade / 10));
    $$('.skill-row i', el).forEach((i) => { i.style.width = `${i.dataset.w}%`; });
  }));
  $('#retry', el).addEventListener('click', () => {
    const name = EVAL.name;
    startEval(r, name);
    renderEvalQuestion(r, el);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#printRes', el).addEventListener('click', () => window.print());
}

/* =========================================================
   10. PANEL DE LECTURA, MODAL Y EVENTOS GLOBALES
   ========================================================= */
function openDrawer(p) {
  const d = $('#drawer');
  d.classList.add('is-open');
  d.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $$('.para.is-hl', d).forEach((x) => x.classList.remove('is-hl'));
  const body = $('#drawerBody');
  if (p) {
    const target = $(`#dpara-${p}`);
    if (target) {
      target.classList.add('is-hl');
      setTimeout(() => { body.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' }); }, 250);
    }
  } else {
    body.scrollTop = 0;
  }
  setTimeout(() => { const c = $('[data-close-drawer].icon-btn', d); if (c) c.focus({ preventScroll: true }); }, 50);
}
function closeDrawer() {
  const d = $('#drawer');
  if (!d || !d.classList.contains('is-open')) return;
  d.classList.remove('is-open');
  d.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function closeModal() {
  const m = $('#modal');
  if (!m) return;
  m.classList.remove('is-open');
  m.setAttribute('aria-hidden', 'true');
}

document.addEventListener('click', (e) => {
  const pBtn = e.target.closest('[data-p]');
  if (pBtn) {
    const p = +pBtn.dataset.p;
    // En el paso "Lee" se desplaza al párrafo dentro de la página
    const inPage = $(`#mpara-${p}`);
    if (inPage) {
      inPage.classList.add('is-hl');
      inPage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => inPage.classList.remove('is-hl'), 2200);
    } else {
      openDrawer(p);
    }
    return;
  }
  if (e.target.closest('[data-close-drawer]')) return closeDrawer();
  if (e.target.closest('[data-close-modal]')) return closeModal();
  const sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); return goScroll(sc.dataset.scroll); }
  if (e.target.closest('.main-nav a')) closeNav();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeDrawer(); closeModal(); closeNav(); }
});

function init() {
  const y = $('#year');
  if (y) y.textContent = String(new Date().getFullYear());
  const sl = $('[data-stat="lecturas"]'), sa = $('[data-stat="actividades"]');
  if (sl) sl.textContent = String(READINGS.length);
  if (sa) sa.textContent = String(countActivities());
  const toggle = $('#navToggle');
  toggle.addEventListener('click', () => {
    const nav = $('#mainNav');
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  window.addEventListener('hashchange', route);
  route();
}

document.addEventListener('DOMContentLoaded', init);
