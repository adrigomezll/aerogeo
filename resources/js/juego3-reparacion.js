/*
 * Este archivo controla el funcionamiento del juego.
 * Aqui se guardan las piezas, los niveles, las preguntas y los tiempos.
 * Lo he separado en funciones para que sea mas facil encontrar cada parte.
 */
(function () {
    'use strict';

    var COLOR_NAMES = { red: 'rojo', green: 'verde', blue: 'azul', yellow: 'amarillo' };

    var PIECE_TYPES = [
        { shape: 'square', label: 'Cuadrada', symbol: '◼' },
        { shape: 'circle', label: 'Redonda', symbol: '●' }
    ];

    var levels = [
        {
            piecesNeeded: 3, time: 0, placementTime: 0,
            title: 'Nivel 1 – Reparación del motor',
            instructions: 'Abre un cofre, responde la pregunta, elige una pieza y colócala en su hueco del motor. Tómate tu tiempo.'
        },
        {
            piecesNeeded: 3, time: 90, placementTime: 0,
            title: 'Nivel 2 – ¡El avión despega pronto!',
            instructions: '¡Date prisa! El avión tiene que despegar. Tienes 90 segundos para colocar 3 piezas.'
        },
        {
            piecesNeeded: 2, time: 0, placementTime: 10,
            title: 'Nivel 3 – ¡No se te caiga!',
            instructions: 'Tienes 10 segundos para colocar cada pieza después de conseguirla, o se te caerá.'
        }
    ];

    var questions = [
        { q: '¿Cómo se llama la famosa iglesia diseñada por Antoni Gaudí?', a: ['La Sagrada Familia', 'La Catedral de Girona', 'El Camp Nou'], correct: 0 },
        { q: '¿En qué año comenzaron las obras de la Sagrada Familia?', a: ['1882', '1920', '1750'], correct: 0 },
        { q: '¿Qué arquitecto diseñó el Park Güell?', a: ['Antoni Gaudí', 'Salvador Dalí', 'Pablo Picasso'], correct: 0 },
        { q: '¿Cómo se llama la famosa calle peatonal del centro de Barcelona?', a: ['La Rambla', 'Paseo de Gracia', 'Diagonal'], correct: 0 },
        { q: '¿Qué equipo de fútbol juega en el Camp Nou?', a: ['FC Barcelona', 'Real Betis', 'Valencia CF'], correct: 0 },
        { q: '¿Qué mar baña las playas de Barcelona?', a: ['Mar Mediterráneo', 'Mar Cantábrico', 'Mar Negro'], correct: 0 },
        { q: '¿En qué sierra se encuentra el Tibidabo?', a: ['Sierra de Collserola', 'Montserrat', 'Los Pirineos'], correct: 0 },
        { q: '¿Qué barrio histórico está en el centro de Barcelona?', a: ['Barrio Gótico', 'Malasaña', 'Albaicín'], correct: 0 },
        { q: '¿Qué edificio modernista diseñó Gaudí en el Paseo de Gracia?', a: ['Casa Batlló', 'Palacio Real', 'Torre Glòries'], correct: 0 },
        { q: '¿Cómo se llama el estadio del FC Barcelona?', a: ['Camp Nou', 'Santiago Bernabéu', 'Mestalla'], correct: 0 },
        { q: '¿Qué montaña sagrada está cerca de Barcelona?', a: ['Montserrat', 'Teide', 'Aneto'], correct: 0 },
        { q: '¿En qué año se celebraron los Juegos Olímpicos en Barcelona?', a: ['1992', '1980', '2008'], correct: 0 },
        { q: '¿Cuál es la capital de Cataluña?', a: ['Barcelona', 'Tarragona', 'Lleida'], correct: 0 },
        { q: '¿Cuántas provincias tiene Cataluña?', a: ['4', '3', '5'], correct: 0 },
        { q: '¿Qué lenguas se hablan oficialmente en Cataluña?', a: ['Catalán, castellano y aranés', 'Solo catalán', 'Catalán e inglés'], correct: 0 },
        { q: '¿Cómo se llama la montaña más alta de Cataluña?', a: ['Pica d’Estats', 'Tibidabo', 'Montserrat'], correct: 0 },
        { q: '¿Qué río atraviesa la ciudad de Girona?', a: ['Río Onyar', 'Río Ebro', 'Río Llobregat'], correct: 0 },
        { q: '¿En qué provincia se encuentra la ciudad de Tarragona?', a: ['Tarragona', 'Barcelona', 'Girona'], correct: 0 },
        { q: '¿Qué famoso monasterio se encuentra en Montserrat?', a: ['Monasterio de Montserrat', 'Monasterio de Poblet', 'Monasterio de Santes Creus'], correct: 0 },
        { q: '¿Qué animal aparece en la leyenda de Sant Jordi?', a: ['Un dragón', 'Un león', 'Un caballo'], correct: 0 },
        { q: '¿Qué se regala tradicionalmente en Sant Jordi?', a: ['Una rosa y un libro', 'Un pastel y flores', 'Un juguete y una carta'], correct: 0 },
        { q: '¿En qué fecha se celebra Sant Jordi?', a: ['23 de abril', '25 de diciembre', '1 de mayo'], correct: 0 },
        { q: '¿Qué baile tradicional es típico de Cataluña?', a: ['La sardana', 'El flamenco', 'La jota aragonesa'], correct: 0 },
        { q: '¿Cómo se llama la fiesta popular donde se construyen torres humanas?', a: ['Castells', 'Carnaval', 'Fallas'], correct: 0 },
        { q: '¿Cómo se llaman las personas que forman torres humanas?', a: ['Castellers', 'Gegants', 'Diables'], correct: 0 },
        { q: '¿Qué dulce típico se come en Cataluña por Todos los Santos?', a: ['Panellets', 'Churros', 'Torrijas'], correct: 0 },
        { q: '¿Qué se suele comer en Cataluña durante la Castanyada?', a: ['Castañas y panellets', 'Helados y pizza', 'Uvas y melón'], correct: 0 },
        { q: '¿Cómo se llama el famoso parque de atracciones situado en el Tibidabo?', a: ['Parque de Atracciones Tibidabo', 'PortAventura', 'Parque Warner'], correct: 0 },
        { q: '¿Qué famoso mercado se encuentra cerca de La Rambla?', a: ['Mercado de la Boquería', 'Mercado de San Miguel', 'Mercado Central de Valencia'], correct: 0 },
        { q: '¿Qué monumento de Colón se encuentra al final de La Rambla?', a: ['El Monumento a Colón', 'La Torre Eiffel', 'La Estatua de la Libertad'], correct: 0 },
        { q: '¿Cómo se llama la montaña donde se encuentra el castillo de Montjuïc?', a: ['Montjuïc', 'Tibidabo', 'Pedralbes'], correct: 0 },
        { q: '¿Qué edificio tiene forma de vela y está junto al mar en Barcelona?', a: ['Hotel W Barcelona', 'Casa Milà', 'Palau Sant Jordi'], correct: 0 },
        { q: '¿Qué arquitecto diseñó la Casa Milà, también llamada La Pedrera?', a: ['Antoni Gaudí', 'Lluís Domènech i Montaner', 'Josep Puig i Cadafalch'], correct: 0 },
        { q: '¿Cómo se llama la gran avenida que atraviesa Barcelona en diagonal?', a: ['Avenida Diagonal', 'La Rambla', 'Calle Aragón'], correct: 0 },
        { q: '¿Qué río desemboca cerca de Barcelona?', a: ['Río Llobregat', 'Río Tajo', 'Río Duero'], correct: 0 },
        { q: '¿Qué parque de Barcelona es famoso por sus mosaicos de colores?', a: ['Park Güell', 'Parque de la Ciutadella', 'Parque del Retiro'], correct: 0 },
        { q: '¿Qué monumento se encuentra en la plaza de España de Barcelona?', a: ['Las Torres Venecianas', 'La Torre de Pisa', 'La Puerta de Alcalá'], correct: 0 },
        { q: '¿Cómo se llama la gran fuente situada en Montjuïc?', a: ['Fuente Mágica', 'Fuente de Cibeles', 'Fuente de Neptuno'], correct: 0 },
        { q: '¿Qué equipo de fútbol comparte la ciudad de Barcelona con el Barça?', a: ['RCD Espanyol', 'Sevilla FC', 'Athletic Club'], correct: 0 },
        { q: '¿En qué localidad catalana se encuentra PortAventura?', a: ['Salou y Vila-seca', 'Figueres', 'Manresa'], correct: 0 },
        { q: '¿Qué pintor famoso nació en Figueres?', a: ['Salvador Dalí', 'Pablo Picasso', 'Joan Miró'], correct: 0 },
        { q: '¿Cómo se llama el museo dedicado a Salvador Dalí en Figueres?', a: ['Teatro-Museo Dalí', 'Museo Picasso', 'Museo del Prado'], correct: 0 },
        { q: '¿Qué famoso artista catalán pintó el mural del aeropuerto de Barcelona?', a: ['Joan Miró', 'Salvador Dalí', 'Antoni Tàpies'], correct: 0 },
        { q: '¿Qué provincia catalana tiene como capital la ciudad de Lleida?', a: ['Lleida', 'Girona', 'Tarragona'], correct: 0 },
        { q: '¿Qué fiesta tradicional catalana incluye gigantes y cabezudos?', a: ['Fiestas Mayores', 'Halloween', 'Nochevieja'], correct: 0 },
        { q: '¿Qué comida catalana consiste en pan tostado con tomate?', a: ['Pa amb tomàquet', 'Gazpacho', 'Tortilla francesa'], correct: 0 },
        { q: '¿Qué salsa típica catalana se prepara con tomate, frutos secos y ñora?', a: ['Salsa romesco', 'Mayonesa', 'Salsa barbacoa'], correct: 0 },
        { q: '¿Qué animal es el protagonista de la tradición del Tió de Nadal?', a: ['Un tronco de madera', 'Un reno', 'Un conejo'], correct: 0 },
        { q: '¿Qué se celebra el 11 de septiembre en Cataluña?', a: ['La Diada de Cataluña', 'Sant Jordi', 'La Castanyada'], correct: 0 },
        { q: '¿Qué ciudad catalana es famosa por sus casas de colores junto al río Onyar?', a: ['Girona', 'Reus', 'Mataró'], correct: 0 },
        { q: '¿Cómo se llama la catedral más famosa de Barcelona?', a: ['Catedral de Barcelona', 'Catedral de Santiago', 'Catedral de Sevilla'], correct: 0 },
        { q: '¿Qué famoso edificio modernista está situado en el Hospital de Sant Pau?', a: ['Recinto Modernista de Sant Pau', 'Casa Batlló', 'Palau Güell'], correct: 0 },
        { q: '¿Qué colores tiene la bandera de Cataluña?', a: ['Rojo y amarillo', 'Azul y blanco', 'Verde y negro'], correct: 0 },
        { q: '¿Cómo se llama la playa más conocida de Barcelona?', a: ['La Barceloneta', 'La Concha', 'Playa del Silencio'], correct: 0 },
        { q: '¿Qué transporte público circula bajo tierra por Barcelona?', a: ['El metro', 'El tranvía aéreo', 'El tren de montaña'], correct: 0 },
        { q: '¿Qué famoso parque está junto al Arco de Triunfo de Barcelona?', a: ['Parque de la Ciutadella', 'Park Güell', 'Parque del Retiro'], correct: 0 },
        { q: '¿De qué material están hechas principalmente las torres humanas de los castellers?', a: ['Personas', 'Madera', 'Piedra'], correct: 0 },
        { q: '¿Qué instrumento se utiliza tradicionalmente para acompañar la sardana?', a: ['La cobla', 'La guitarra eléctrica', 'El piano'], correct: 0 },
        { q: '¿Qué ciudad catalana es conocida por sus playas y su festival de cine fantástico?', a: ['Sitges', 'Vic', 'Olot'], correct: 0 },
        { q: '¿Qué famoso arquitecto diseñó el Palau de la Música Catalana?', a: ['Lluís Domènech i Montaner', 'Antoni Gaudí', 'Salvador Dalí'], correct: 0 },
        { q: '¿Qué montaña se puede ver desde muchos puntos de Barcelona?', a: ['Tibidabo', 'Mulhacén', 'Monte Perdido'], correct: 0 },
        { q: '¿Qué ciudad catalana es famosa por sus playas y su barrio judío medieval?', a: ['Girona', 'Terrassa', 'Igualada'], correct: 0 },
        { q: '¿Cómo se llama la mascota de los Juegos Olímpicos de Barcelona 1992?', a: ['Cobi', 'Naranjito', 'Curro'], correct: 0 },
        { q: '¿En qué zona de Barcelona se encuentra el estadio olímpico?', a: ['Montjuïc', 'Gràcia', 'Barceloneta'], correct: 0 },
        { q: '¿Qué famoso arco se encuentra cerca del Parque de la Ciutadella?', a: ['Arco de Triunfo', 'Arco del Sol', 'Arco Romano de Tarragona'], correct: 0 },
        { q: '¿Qué ciudad catalana es famosa por sus ruinas romanas?', a: ['Tarragona', 'Sabadell', 'Granollers'], correct: 0 },
        { q: '¿Cómo se llama la costa situada al norte de Cataluña?', a: ['Costa Brava', 'Costa del Sol', 'Costa Dorada'], correct: 0 },
        { q: '¿Qué animal aparece en el escudo del FC Barcelona?', a: ['Ninguno, aparecen una cruz y franjas', 'Un león', 'Un águila'], correct: 0 },
        { q: '¿Qué significa la palabra "Bon dia" en castellano?', a: ['Buenos días', 'Buenas noches', 'Hasta luego'], correct: 0 },
        { q: '¿Cómo se dice "gracias" en catalán?', a: ['Gràcies', 'Adéu', 'Si us plau'], correct: 0 },
        { q: '¿Cómo se dice "hasta luego" en catalán?', a: ['Fins després', 'Bon profit', 'Bon dia'], correct: 0 },
        { q: '¿Qué famoso dulce catalán se come durante la Cuaresma?', a: ['Buñuelos de Cuaresma', 'Roscón de Reyes', 'Turrón de Alicante'], correct: 0 },
        { q: '¿Qué celebración marca el final del año?', a: ['Nochevieja', 'Sant Jordi', 'La Diada'], correct: 0 },
        { q: '¿Qué se suele hacer en Cataluña durante la verbena de San Juan?', a: ['Encender hogueras y tirar petardos', 'Comer panellets', 'Regalar libros'], correct: 0 },
        { q: '¿Qué ciudad catalana es conocida por sus fábricas de chocolate y su arquitectura modernista?', a: ['Reus', 'Cádiz', 'Toledo'], correct: 0 },
        { q: '¿Qué famoso museo de Barcelona está dedicado a Pablo Picasso?', a: ['Museo Picasso', 'Museo Dalí', 'Museo del Prado'], correct: 0 },
        { q: '¿Qué deporte se practica utilizando una tabla y las olas del mar?', a: ['Surf', 'Baloncesto', 'Ciclismo'], correct: 0 },
        { q: '¿Qué montaña forma parte del paisaje del Parque Natural de la Zona Volcánica de la Garrotxa?', a: ['Volcán Santa Margarida', 'Tibidabo', 'Aneto'], correct: 0 },
        { q: '¿Qué animal es conocido por ser el símbolo de la ciudad de Barcelona en algunas leyendas?', a: ['El dragón', 'El pingüino', 'El camello'], correct: 0 },
        { q: '¿Qué famoso edificio de Barcelona tiene una fachada ondulada y balcones de hierro?', a: ['La Pedrera', 'La Torre Eiffel', 'El Palacio Real'], correct: 0 }
    ];

    /*
     * ESTADO DEL JUEGO
     * Estas variables guardan lo que está pasando en cada momento:
     * las piezas que ya hemos colocado, las que tenemos y el nivel actual.
     * Se reinician cuando empezamos un nivel nuevo.
     */
    var levelIndex = 0;
    var placed = {};
    var placedCount = 0;
    var availablePieces = [];

    var selectedPieceId = null;
    var activePlacementPieceId = null;
    var usedQuestions = [];

    var seconds = 0;
    var placementSeconds = 0;
    var timerInterval = null;
    var placementInterval = null;
    var toastTimeout = null;

    var questionLocked = false;
    var currentChestColor = null;
    var gameEnded = false;

    function $(id) { return document.getElementById(id); }
    function keyOf(color, shape) { return color + '-' + shape; }
    function currentLevel() { return levels[levelIndex]; }

    /*
     * Mezcla las respuestas para que no salga siempre la correcta en
     * la misma posición. Se usa al mostrar las opciones de cada pregunta.
     */
    function shuffle(array) {
        for (var i = array.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = array[i];
            array[i] = array[j];
            array[j] = tmp;
        }
        return array;
    }

    function inInventory(k) {
        return availablePieces.some(function (p) { return p.key === k; });
    }

    /*
     * Comprueba si una pieza sigue disponible en el cofre.
     * Si ya la hemos colocado o está en el inventario, no se puede volver
     * a conseguir. Así evitamos tener piezas repetidas.
     */
    function isAvailable(color, shape) {
        var k = keyOf(color, shape);
        return !placed[k] && !inInventory(k);
    }

    function chestHasPieces(color) {
        return PIECE_TYPES.some(function (t) { return isAvailable(color, t.shape); });
    }

    function showToast(message, type) {
        var toast = $('toast');
        toast.textContent = message;
        toast.className = 'toast show' + (type ? ' ' + type : '');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(function () { toast.classList.remove('show'); }, 2300);
    }

    // ---------- INTERFAZ ----------
    function updateHints() {
        document.querySelectorAll('.drop-zone').forEach(function (zone) {
            zone.classList.remove('hint');
        });

        if (!selectedPieceId) return;

        var piece = availablePieces.filter(function (p) { return p.id === selectedPieceId; })[0];
        if (!piece) return;

        var zone = document.querySelector('.drop-zone[data-color="' + piece.color + '"][data-shape="' + piece.shape + '"]');
        if (zone && !zone.classList.contains('filled')) zone.classList.add('hint');
    }

    /*
     * Actualiza los textos y el estado de los cofres.
     * Por ejemplo, si un cofre ya no tiene piezas se muestra como vacío.
     */
    function updateInterface() {
        var level = currentLevel();

        $('level-title').textContent = level.title;
        $('instructions').textContent = level.instructions;
        $('progress').textContent = placedCount + '/' + level.piecesNeeded;

        document.querySelectorAll('.chest-slot').forEach(function (slot) {
            var color = slot.dataset.color;
            var hasPieces = chestHasPieces(color);
            var button = slot.querySelector('.chest-open');

            slot.classList.toggle('empty', !hasPieces);
            button.disabled = !hasPieces || gameEnded;

            if (!hasPieces) {
                button.textContent = 'Cofre vacío';
            } else {
                button.textContent = 'Abrir cofre';
            }
        });

        updateHints();
    }

    function updateTimer() {
        var timer = $('timer');
        var level = currentLevel();

        if (level.time > 0) {
            timer.textContent = seconds + ' segundos';
            timer.classList.toggle('danger', seconds <= 15);
        } else if (level.placementTime > 0 && activePlacementPieceId !== null) {
            timer.textContent = placementSeconds + ' segundos';
            timer.classList.add('danger');
        } else {
            timer.textContent = 'Sin límite';
            timer.classList.remove('danger');
        }
    }

    /*
     * Empieza o reinicia el nivel actual.
     * Primero paramos los temporizadores anteriores y despues borramos
     * las piezas y los datos del nivel para empezar desde cero.
     */
    function startLevel() {
        clearInterval(timerInterval);
        clearInterval(placementInterval);
        clearTimeout(toastTimeout);

        var level = currentLevel();

        gameEnded = false;
        placed = {};
        placedCount = 0;
        availablePieces = [];
        selectedPieceId = null;
        activePlacementPieceId = null;
        usedQuestions = [];
        seconds = level.time;
        placementSeconds = 0;
        questionLocked = false;
        currentChestColor = null;

        document.querySelectorAll('.drop-zone').forEach(function (zone) {
            zone.classList.remove('filled', 'drag-over', 'hint');
        });

        $('question-modal').classList.remove('show');
        $('end-modal').classList.remove('show');
        $('toast').classList.remove('show');
        $('question-phase').style.display = 'block';
        $('piece-choice').classList.remove('show');
        $('feedback').textContent = '';
        $('instructions').textContent = level.instructions;

        renderPieces();
        updateInterface();
        updateTimer();

        if (level.time > 0) {
            showToast('⏱ ¡El avión tiene que despegar pronto!', 'warn');
            timerInterval = setInterval(function () {
                seconds--;
                updateTimer();

                if (seconds <= 0) {
                    clearInterval(timerInterval);
                    showEnd(false);
                }
            }, 1000);
        }
    }

    /*
     * Abre el cofre del color que hemos pulsado y escoge una pregunta
     * aleatoria. Las preguntas usadas se guardan para intentar que no
     * se repitan hasta que se hayan mostrado todas.
     */
    function openChest(color) {
        if (gameEnded || questionLocked) return;

        if (activePlacementPieceId !== null) {
            showToast('Primero coloca la pieza que tienes en la mano.', 'warn');
            return;
        }

        if (!chestHasPieces(color)) {
            showToast('Este cofre ya está vacío.', 'warn');
            return;
        }

        currentChestColor = color;

        var pool = [];

        for (var i = 0; i < questions.length; i++) {
            if (usedQuestions.indexOf(i) === -1) pool.push(i);
        }

        if (pool.length === 0) {
            usedQuestions = [];
            for (var j = 0; j < questions.length; j++) pool.push(j);
        }

        var qIndex = pool[Math.floor(Math.random() * pool.length)];
        usedQuestions.push(qIndex);

        var question = questions[qIndex];

        $('modal-title').textContent = '🔐 Cofre ' + COLOR_NAMES[color] + ' bloqueado';
        $('question-phase').style.display = 'block';
        $('piece-choice').classList.remove('show');
        $('question-text').textContent = question.q;
        $('feedback').textContent = '';

        var answersBox = $('answers');
        answersBox.innerHTML = '';

        var answers = shuffle(question.a.map(function (text, index) {
            return { text: text, index: index };
        }));

        answers.forEach(function (answer) {
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'answer';
            button.textContent = answer.text;

            button.addEventListener('click', function () {
                answerQuestion(answer.index === question.correct, button);
            });

            answersBox.appendChild(button);
        });

        $('question-modal').classList.add('show');
    }

    /*
     * Comprueba la respuesta elegida.
     * Si es correcta deja pasar a la seleccion de pieza; si falla,
     * desactiva solo esa respuesta para poder probar otra.
     */
    function answerQuestion(isCorrect, clickedButton) {
        if (questionLocked) return;

        var feedback = $('feedback');

        if (isCorrect) {
            questionLocked = true;
            feedback.textContent = '¡Correcto! El cofre se abre…';
            feedback.style.color = '#72e69a';
            clickedButton.classList.add('correct');

            document.querySelectorAll('.answer').forEach(function (b) {
                b.disabled = true;
            });

            setTimeout(showPieceChoice, 700);
        } else {
            feedback.textContent = 'Incorrecto. El cofre sigue cerrado, prueba otra respuesta.';
            feedback.style.color = '#ff7777';
            clickedButton.classList.add('wrong');
            clickedButton.disabled = true;
        }
    }

    function showPieceChoice() {
        if (!currentChestColor) return;

        $('modal-title').textContent = '🧰 Cofre ' + COLOR_NAMES[currentChestColor] + ' abierto';
        $('question-phase').style.display = 'none';

        var row = $('choice-row');
        row.innerHTML = '';

        PIECE_TYPES.forEach(function (type) {
            if (!isAvailable(currentChestColor, type.shape)) return;

            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'choice-btn ' + currentChestColor + ' shape-' + type.shape;

            var symbol = document.createElement('span');
            symbol.style.fontSize = '28px';
            symbol.textContent = type.symbol;

            var label = document.createElement('span');
            label.textContent = type.label;

            button.appendChild(symbol);
            button.appendChild(label);

            button.addEventListener('click', function () {
                selectPieceFromChest(type.shape);
            });

            row.appendChild(button);
        });

        $('piece-choice').classList.add('show');
    }

    /*
     * Cuando acertamos, elegimos si queremos la pieza cuadrada o redonda.
     * Se añade al inventario y queda seleccionada para poder colocarla.
     */
    function selectPieceFromChest(shape) {
        if (!currentChestColor || !questionLocked) return;

        var color = currentChestColor;
        if (!isAvailable(color, shape)) return;

        var type = PIECE_TYPES.filter(function (t) {
            return t.shape === shape;
        })[0];

        var piece = {
            id: Date.now() + '-' + Math.random(),
            key: keyOf(color, shape),
            color: color,
            shape: shape,
            symbol: type.symbol
        };

        availablePieces.push(piece);
        selectedPieceId = piece.id;

        $('question-modal').classList.remove('show');
        $('piece-choice').classList.remove('show');
        $('question-phase').style.display = 'block';

        currentChestColor = null;
        questionLocked = false;

        if (currentLevel().placementTime > 0) {
            startPlacementTimer(piece.id);
        }

        renderPieces();
        updateInterface();
        showToast('¡Pieza conseguida! Llévala a su hueco del motor.');
    }

    function cancelQuestion() {
        if (questionLocked) return;

        $('question-modal').classList.remove('show');
        currentChestColor = null;
    }

    // ---------- INVENTARIO ----------
    function renderPieces() {
        var container = $('pieces');
        container.innerHTML = '';

        if (availablePieces.length === 0) {
            container.innerHTML = '<span class="empty-msg">Todavía no tienes ninguna pieza. Abre un cofre.</span>';
            updateHints();
            return;
        }

        availablePieces.forEach(function (piece) {
            var el = document.createElement('div');
            el.className = 'piece ' + piece.color + ' shape-' + piece.shape;
            el.dataset.id = piece.id;
            el.draggable = true;
            el.textContent = piece.symbol;

            if (piece.id === selectedPieceId) el.classList.add('selected');
            if (piece.id === activePlacementPieceId && placementSeconds > 0) el.classList.add('expiring');

            el.addEventListener('dragstart', function (event) {
                if (gameEnded) {
                    event.preventDefault();
                    return;
                }

                selectedPieceId = piece.id;
                event.dataTransfer.setData('text/plain', piece.id);
                event.dataTransfer.effectAllowed = 'move';
                updateHints();
            });

            el.addEventListener('click', function () {
                if (gameEnded) return;

                selectedPieceId = piece.id;
                renderPieces();
            });

            container.appendChild(el);
        });

        updateHints();
    }

    /*
     * En el nivel 3 la pieza tiene un tiempo limitado para colocarla.
     * Si llega a cero, la quitamos del inventario y vuelve a estar
     * disponible en el cofre del que salió.
     */
    function startPlacementTimer(pieceId) {
        clearInterval(placementInterval);

        activePlacementPieceId = pieceId;
        placementSeconds = currentLevel().placementTime;

        updateTimer();
        updateInterface();
        renderPieces();

        placementInterval = setInterval(function () {
            placementSeconds--;
            updateTimer();

            if (placementSeconds <= 0) {
                clearInterval(placementInterval);

                availablePieces = availablePieces.filter(function (p) {
                    return p.id !== pieceId;
                });

                activePlacementPieceId = null;
                selectedPieceId = null;

                showToast('¡Se te ha caído la pieza! Ha vuelto al cofre.', 'error');
                $('instructions').textContent = '¡Se te ha caído la pieza! Vuelve a abrir el cofre.';

                renderPieces();
                updateTimer();
                updateInterface();
            } else {
                renderPieces();
            }
        }, 1000);
    }

    /*
     * Esta funcion comprueba que la pieza y el hueco sean del mismo color
     * y tengan la misma forma. Si coinciden, marca el hueco como ocupado
     * y suma una pieza al progreso del nivel.
     */
    function placePiece(id, targetColor, targetShape) {
        if (gameEnded) return;

        var piece = availablePieces.filter(function (p) {
            return p.id === id;
        })[0];

        if (!piece) return;

        if (piece.color !== targetColor || piece.shape !== targetShape) {
            showToast('¡Esa pieza no va ahí! Busca el hueco de su color y su forma.', 'error');
            return;
        }

        clearInterval(placementInterval);
        placementSeconds = 0;
        activePlacementPieceId = null;

        availablePieces = availablePieces.filter(function (p) {
            return p.id !== id;
        });

        placed[piece.key] = true;
        placedCount++;
        selectedPieceId = null;

        var zone = document.querySelector('.drop-zone[data-color="' + targetColor + '"][data-shape="' + targetShape + '"]');

        if (zone) {
            zone.classList.remove('drag-over', 'hint');
            zone.classList.add('filled');
        }

        renderPieces();
        updateInterface();
        updateTimer();

        if (placedCount >= currentLevel().piecesNeeded) {
            clearInterval(timerInterval);
            showToast('¡Última pieza colocada!');
            setTimeout(function () {
                showEnd(true);
            }, 800);
        } else {
            showToast('¡Pieza colocada correctamente!');

            if (currentLevel().placementTime > 0) {
                $('instructions').textContent = '¡Bien colocada! Consigue la siguiente pieza.';
            }
        }
    }

    /*
     * Muestra el resultado del nivel.
     * Si hemos colocado todas las piezas se puede pasar al siguiente;
     * si se acaba el tiempo, el boton permite volver a intentarlo.
     */
    function showEnd(won) {
        if (gameEnded) return;

        gameEnded = true;

        clearInterval(timerInterval);
        clearInterval(placementInterval);

        $('question-modal').classList.remove('show');

        $('end-title').textContent = won ? '🎉 ¡Motor reparado!' : '⏰ ¡Se ha acabado el tiempo!';
        $('end-text').textContent = won
            ? 'Has completado el nivel ' + (levelIndex + 1) + '. ¡Buen trabajo!'
            : 'No has conseguido reparar el motor a tiempo. ¡Inténtalo de nuevo!';

        var button = $('next-button');

        button.textContent = won
            ? (levelIndex >= levels.length - 1 ? 'Terminar juego' : 'Siguiente nivel')
            : 'Reintentar';

        button.dataset.won = won ? 'true' : 'false';

        updateInterface();
        $('end-modal').classList.add('show');
    }

    /*
     * Aqui conectamos los botones con sus funciones.
     * Tambien se preparan las zonas del motor para poder soltar una pieza
     * arrastrandola o seleccionandola primero y pulsando el hueco.
     */
    function initEvents() {
        document.querySelectorAll('.chest-slot').forEach(function (slot) {
            slot.querySelectorAll('button').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    openChest(slot.dataset.color);
                });
            });
        });

        document.querySelectorAll('.drop-zone').forEach(function (zone) {
            zone.addEventListener('dragover', function (event) {
                if (gameEnded) return;

                event.preventDefault();
                zone.classList.add('drag-over');
            });

            zone.addEventListener('dragleave', function () {
                zone.classList.remove('drag-over');
            });

            zone.addEventListener('drop', function (event) {
                event.preventDefault();
                zone.classList.remove('drag-over');

                var id = event.dataTransfer.getData('text/plain');
                placePiece(id, zone.dataset.color, zone.dataset.shape);
            });

            zone.addEventListener('click', function () {
                if (selectedPieceId !== null) {
                    placePiece(selectedPieceId, zone.dataset.color, zone.dataset.shape);
                } else {
                    showToast('Primero consigue una pieza abriendo un cofre.', 'warn');
                }
            });
        });

        $('btn-cancel').addEventListener('click', cancelQuestion);

        $('btn-restart').addEventListener('click', function () {
            if (confirm('¿Quieres reiniciar este nivel?')) startLevel();
        });

        $('next-button').addEventListener('click', function () {
            var result = this.dataset.won;
            $('end-modal').classList.remove('show');

            if (result === 'final') {
                levelIndex = 0;
                startLevel();
                return;
            }

            if (result !== 'true') {
                startLevel();
                return;
            }

            if (levelIndex >= levels.length - 1) {
                $('end-title').textContent = '🏆 ¡Avión reparado!';
                $('end-text').textContent = '¡Enhorabuena! Has superado los tres niveles y has reparado el motor del avión.';
                this.textContent = 'Volver a jugar';
                this.dataset.won = 'final';
                $('end-modal').classList.add('show');
                return;
            }

            levelIndex++;
            startLevel();
        });
    }

    initEvents();
    startLevel();
})();