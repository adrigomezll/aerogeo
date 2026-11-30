
const mapa = document.getElementById('mapaBarcelona');
const investigador = document.getElementById('investigador');
const monumentos = document.querySelectorAll('.monumento');
const motor = document.getElementById('motor');

const personajes = {

    ramblas: {
        nombre: 'Montserrat Caballé',
        lugar: 'Las Ramblas',
        imagen: '/images/J2montserrat.png',
        orden: 0,
        dialogo: '¡Hola, investigador! Mientras ensayaba una de mis canciones, vi a alguien transportando una extraña pieza metálica. Se dirigía hacia un parque lleno de mosaicos de colores y donde vive una famosa salamandra.',
        dialogoAlternativo: '¡Hola! Estoy ensayando para mi próximo concierto.'
    },

    parcguell: {
        nombre: 'Pablo Picasso',
        lugar: 'Parc Güell',
        imagen: '/images/J2picasso.png',
        orden: 1,
        dialogo: '¡Vaya, un investigador! Estaba buscando inspiración para mi próximo cuadro cuando vi pasar esa pieza. La llevaron hacia una enorme basílica con torres que parecen tocar el cielo.',
        dialogoAlternativo: 'Estoy buscando inspiración para mi próximo cuadro. Por ahora no he visto nada extraño.'
    },

    sagradafamilia: {
        nombre: 'Antoni Gaudí',
        lugar: 'Sagrada Familia',
        imagen: '/images/J2gaudi.png',
        orden: 2,
        dialogo: '¡Bienvenido, investigador! He examinado esa pieza y pertenece a una máquina voladora. La última vez que la vi se dirigía hacia una gran plaza con dos torres venecianas y una antigua plaza de toros.',
        dialogoAlternativo: 'Estoy trabajando en mi gran obra arquitectónica. ¿Un motor perdido? No tengo información sobre eso.'
    },

    plazaespana: {
        nombre: 'Casteller',
        lugar: 'Plaza España',
        imagen: '/images/J2casteller.png',
        orden: 3,
        dialogo: '¡Visca els castells! Estábamos construyendo una torre humana cuando vimos pasar el motor. Desde lo más alto pudimos ver que lo llevaban hacia dos grandes torres situadas junto al mar.',
        dialogoAlternativo: '¡Hola! Estamos preparando nuestro próximo castell. Necesitamos mucha fuerza, equilibrio y trabajo en equipo.'
    },

    torresmapfre: {
        nombre: 'Lionel Messi',
        lugar: 'Torres Mapfre',
        imagen: '/images/J2messi.png',
        orden: 4,
        dialogo: '¡Qué grande! Llegaste hasta acá. Encontré el motor perdido cerca de la playa y lo dejé en el puerto, junto a los barcos. ¡Andá a buscarlo y podrás volver a poner ese avión en marcha!',
        dialogoAlternativo: '¡Hola, investigador! Estoy entrenando un rato. ¿Un motor perdido? No sé nada de eso. Quizás alguien más de la ciudad pueda ayudarte.'
    }

};

if (mapa && investigador) {
    const ventanaDialogo = document.getElementById('ventanaDialogo');
    const imagenPersonaje = document.getElementById('imagenPersonaje');
    const nombrePersonaje = document.getElementById('nombrePersonaje');
    const lugarDialogo = document.getElementById('lugarDialogo');
    const textoDialogo = document.getElementById('textoDialogo');
    const cerrarDialogo = document.getElementById('cerrarDialogo');
    const continuarDialogo = document.getElementById('continuarDialogo');
    const ventanaVictoria = document.getElementById('ventanaVictoria');

    function abrirDialogo(idMonumento) {

        const personaje = personajes[idMonumento];
        personajeActual = personaje;

        imagenPersonaje.src = personaje.imagen;
        nombrePersonaje.textContent = personaje.nombre;
        lugarDialogo.textContent = personaje.lugar;

        if (personaje.orden <= progresoInvestigacion) {
            textoDialogo.textContent = personaje.dialogo;
        } else {
            textoDialogo.textContent = personaje.dialogoAlternativo;
        }
        ventanaDialogo.classList.remove('hidden');

    }

    function ocultarDialogo() {
        ventanaDialogo.classList.add('hidden');
    }

    function completarInvestigacion() {

        motor.classList.remove('hidden');


        console.log('¡Investigación completada!');
        console.log('¡Motor localizado!');
    }

    function recogerMotor() {
        motorRecuperado = true;

        motor.classList.add('hidden');

        console.log('¡Motor recuperado correctamente!');

        mostrarVictoria();
    }

    function mostrarVictoria() {

        ventanaVictoria.classList.remove('hidden');

    }

    cerrarDialogo.addEventListener('click', function () {
        ocultarDialogo();
    })

    continuarDialogo.addEventListener('click', function () {

        if (personajeActual !== null &&
            personajeActual.orden === progresoInvestigacion) {

            progresoInvestigacion++;

            console.log('Progreso:', progresoInvestigacion);

            if (progresoInvestigacion === Object.keys(personajes).length) {
                completarInvestigacion();
            }
        }

        ocultarDialogo();
    })

    let arrastrando = false;
    let offsetX = 0;
    let offsetY = 0;
    let progresoInvestigacion = 0;
    let personajeActual = null;
    let motorRecuperado = false;


    investigador.addEventListener('pointerdown', function (event) {
        arrastrando = true;

        const rectInvestigador = investigador.getBoundingClientRect();

        offsetX = event.clientX - rectInvestigador.left;
        offsetY = event.clientY - rectInvestigador.top;

    })

    document.addEventListener('pointermove', function (event) {
        if (arrastrando) {

            const rectMapa = mapa.getBoundingClientRect();

            let nuevaX = event.clientX - rectMapa.left - offsetX;
            let nuevaY = event.clientY - rectMapa.top - offsetY;

            const anchoInvestigador = investigador.offsetWidth;
            const altoInvestigador = investigador.offsetHeight;

            // Limitar el movimiento dentro del mapa
            nuevaX = Math.max(0, Math.min(nuevaX, rectMapa.width - anchoInvestigador));
            nuevaY = Math.max(0, Math.min(nuevaY, rectMapa.height - altoInvestigador));

            // Actualizamos la posición
            investigador.style.left = (nuevaX / rectMapa.width) * 100 + '%';
            investigador.style.top = (nuevaY / rectMapa.height) * 100 + '%';

        }
    })

    document.addEventListener('pointerup', function () {
        if (arrastrando) {
            arrastrando = false;

            const rectInvestigador = investigador.getBoundingClientRect();

            if (!motor.classList.contains('hidden') && !motorRecuperado) {

                const rectMotor = motor.getBoundingClientRect();

                const colisionMotor =
                    rectInvestigador.right > rectMotor.left &&
                    rectInvestigador.left < rectMotor.right &&
                    rectInvestigador.bottom > rectMotor.top &&
                    rectInvestigador.top < rectMotor.bottom;

                if (colisionMotor) {
                    recogerMotor();
                    return;
                }

            }

            let monumentoVisitado = null;
            let mayorArea = 0;

            monumentos.forEach(function (monumento) {

                const rectMonumento = monumento.getBoundingClientRect();

                const colision =
                    rectInvestigador.right > rectMonumento.left &&
                    rectInvestigador.left < rectMonumento.right &&
                    rectInvestigador.bottom > rectMonumento.top &&
                    rectInvestigador.top < rectMonumento.bottom;

                if (colision) {
                    const anchoColision =
                        Math.min(rectInvestigador.right, rectMonumento.right) -
                        Math.max(rectInvestigador.left, rectMonumento.left);

                    const altoColision =
                        Math.min(rectInvestigador.bottom, rectMonumento.bottom) -
                        Math.max(rectInvestigador.top, rectMonumento.top);

                    const areaColision = anchoColision * altoColision;


                    if (areaColision > mayorArea) {
                        mayorArea = areaColision;
                        monumentoVisitado = monumento;
                    }

                }

            });

            if (monumentoVisitado !== null) {
                abrirDialogo(monumentoVisitado.id)
            }
        }
    });



}
