@extends('app')

@section('content')
    <section id="juegoAdri" class="bg-slate-100 px-5 py-10">

        <div class="mx-auto max-w-7xl">

            <!-- Título del juego -->
            <div class="mb-8 text-center">

                <span class="text-sm font-bold uppercase tracking-widest text-[#0072CE]">
                    Misión 02 · Barcelona
                </span>

                <h1 class="mt-2 text-4xl font-extrabold text-[#002B49]">
                    Búsqueda del motor perdido
                </h1>

                <p class="mt-3 text-lg text-slate-600">
                    Explora Barcelona, descubre las pistas
                    y recupera el motor del avión.
                </p>

            </div>

            <!-- Contenedor del juego -->
            <div class="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">

                <!-- Encabezado del mapa -->
                <div class="mb-4 flex items-center justify-between">

                    <span class="rounded-full bg-[#FFD100] px-5 py-2 font-bold text-[#002B49]">
                        Nivel 1
                    </span>

                </div>

                <!-- Mapa -->
                <div id="mapaBarcelona" class="relative w-full overflow-hidden rounded-2xl">

                    <!-- Fondo -->
                    <img src="{{ asset('images/J2MapaFondo.jpg') }}" alt="Mapa de Barcelona" class="block h-auto w-full"
                        draggable="false">

                    <!-- Park Güell -->
                    <img src="{{ asset('images/J2parcguell.png') }}" id="parcguell" class="monumento absolute"
                        style="top: 28%; left: 57%; width: 20%;" draggable="false">

                    <!-- Sagrada Familia -->
                    <img src="{{ asset('images/J2sagradafamilia.png') }}" id="sagradafamilia" class="monumento absolute"
                        style="top: 32%; left: 36%; width: 22%;" draggable="false">

                    <!-- Plaza de España -->
                    <img src="{{ asset('images/J2plzespaña.png') }}" id="plazaespana" class="monumento absolute"
                        style="top: 55%; left: 8%; width: 22%;" draggable="false">

                    <!-- Las Ramblas -->
                    <img src="{{ asset('images/J2ramblas.png') }}" id="ramblas" class="monumento absolute"
                        style="top: 55%; left: 44%; width: 18%;" draggable="false">

                    <!-- Torres Mapfre -->
                    <img src="{{ asset('images/J2torresmapfre.png') }}" id="torresmapfre" class="monumento absolute"
                        style="top: 45%; left: 80%; width: 15%;" draggable="false">

                    <!-- Investigador -->
                    <img src="{{ asset('images/J2personaje.png') }}" id="investigador" class="absolute"
                        style="top: 59%; left: 73%; width: 8%;" alt="Investigador" draggable="false">

                    <img src="{{ asset('images/J2motor.png') }}" id="motor" class="absolute hidden"
                        style="top: 76%; left: 53%; width: 10%;" alt="Motor perdido" draggable="false">

                    <div id="ventanaDialogo" class="hidden">

                        <div id="contenidoDialogo">

                            <button id="cerrarDialogo">✕</button>

                            <div id="cuerpoDialogo">

                                <img id="imagenPersonaje" src="{{ asset('images/J2personaje.png') }}" alt="Personaje">

                                <div id="informacionDialogo">

                                    <h2 id="nombrePersonaje">Nombre del personaje</h2>

                                    <p id="lugarDialogo">Nombre del monumento</p>

                                    <p id="textoDialogo">
                                        Aquí aparecerá el diálogo del personaje.
                                    </p>

                                    <button id="continuarDialogo">
                                        Continuar
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div id="ventanaVictoria" class="hidden" >

                        <div id="contenidoVictoria">

                            <h2 id="tituloVictoria">
                                ¡Juego completado!
                            </h2>

                            <img id="imagenVictoria" src="{{ asset('images/J2motor.png') }}" alt="Motor recuperado">

                            <h3>¡Motor recuperado!</h3>

                            <p id="textoVictoria">
                                Has recorrido Barcelona, seguido todas las pistas
                                y recuperado el motor del avión.
                                ¡Estamos un paso más cerca de continuar nuestro viaje!
                            </p>

                            <p id="resumenVictoria">
                                5 de 5 pistas descubiertas
                            </p>

                            <button id="siguienteNivel">
                                Siguiente juego →
                            </button>

                        </div>

                    </div>

                </div>

                <!-- Instrucciones -->
                <div class="mt-4 rounded-xl bg-sky-50 p-4 text-[#002B49]">

                    <p>
                        <strong>Instrucciones:</strong>
                        Arrastra al investigador hacia los monumentos
                        para descubrir nuevas pistas.
                    </p>

                </div>

            </div>

        </div>

    </section>
@endsection

<style>

    /* ========================================
       1. MONUMENTOS
    ======================================== */

    .monumento {
        filter:
            drop-shadow(1px 0 0 white)
            drop-shadow(-1px 0 0 white)
            drop-shadow(0 1px 0 white)
            drop-shadow(0 -1px 0 white);

        transition: transform 0.2s ease;
    }

    .monumento:hover {
        transform: scale(1.08);
        z-index: 5;
    }


    /* ========================================
       2. INVESTIGADOR
    ======================================== */

    #investigador {
        z-index: 10;
        cursor: grab;
        user-select: none;

        filter:
            drop-shadow(1px 0 0 white)
            drop-shadow(-1px 0 0 white)
            drop-shadow(0 1px 0 white)
            drop-shadow(0 -1px 0 white);
    }

    #investigador:active {
        cursor: grabbing;
    }


    /* ========================================
       3. VENTANA DE DIÁLOGO
    ======================================== */

    #ventanaDialogo {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.55);
        z-index: 20;
        align-items: center;
        justify-content: center;
    }

    #ventanaDialogo:not(.hidden) {
        display: flex;
    }

    #contenidoDialogo {
        position: relative;
        background: #002B49;
        color: white;
        border: 2px solid #FFD100;
        border-radius: 20px;
        padding: 25px;
        width: 85%;
        max-width: 650px;
        max-height: 95%;
        overflow-y: auto;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    #cuerpoDialogo {
        display: flex;
        align-items: center;
        gap: 25px;
    }

    #imagenPersonaje {
        width: 30%;
        max-height: 250px;
        object-fit: contain;
        flex-shrink: 0;
    }

    #informacionDialogo {
        flex: 1;
        min-width: 0;
    }

    #nombrePersonaje {
        color: #FFD100;
        font-size: 26px;
        font-weight: bold;
        margin-bottom: 5px;
        padding-right: 20px;
    }

    #lugarDialogo {
        color: #b4cbdc;
        font-size: 14px;
        margin-bottom: 20px;
    }

    #textoDialogo {
        font-size: 17px;
        line-height: 1.6;
        margin-bottom: 20px;
    }


    /* ========================================
       4. BOTONES DEL DIÁLOGO
    ======================================== */

    #cerrarDialogo {
        position: absolute;
        top: 12px;
        right: 18px;
        color: white;
        font-size: 22px;
        cursor: pointer;
        transition: color 0.2s ease;
    }

    #cerrarDialogo:hover {
        color: #FFD100;
    }

    #continuarDialogo {
        background: #FFD100;
        color: #002B49;
        font-weight: bold;
        padding: 10px 24px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s ease;
    }

    #continuarDialogo:hover {
        background: #FFE04D;
        transform: scale(1.05);
    }


    /* ========================================
       5. MOTOR PERDIDO
    ======================================== */

    #motor {
        z-index: 8;
        user-select: none;

        filter:
            drop-shadow(1px 0 0 white)
            drop-shadow(-1px 0 0 white)
            drop-shadow(0 1px 0 white)
            drop-shadow(0 -1px 0 white);
    }


    /* ========================================
       6. VENTANA DE VICTORIA
    ======================================== */

    #ventanaVictoria {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.65);
        z-index: 30;
        align-items: center;
        justify-content: center;
    }

    #ventanaVictoria:not(.hidden) {
        display: flex;
    }

    #contenidoVictoria {
        background: #002B49;
        color: white;
        border: 2px solid #FFD100;
        border-radius: 20px;
        padding: 30px;
        width: 85%;
        max-width: 550px;
        max-height: 95%;
        overflow-y: auto;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }

    #tituloVictoria {
        color: #FFD100;
        font-size: 30px;
        font-weight: bold;
        margin-bottom: 15px;
    }

    #imagenVictoria {
        display: block;
        width: 40%;
        max-width: 180px;
        margin: 15px auto;
        object-fit: contain;
    }

    #contenidoVictoria h3 {
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 15px;
    }

    #textoVictoria {
        font-size: 16px;
        line-height: 1.6;
        margin-bottom: 20px;
    }

    #resumenVictoria {
        color: #FFD100;
        font-weight: bold;
        margin-bottom: 20px;
    }


    /* ========================================
       7. BOTÓN DEL SIGUIENTE NIVEL
    ======================================== */

    #siguienteNivel {
        background: #FFD100;
        color: #002B49;
        font-weight: bold;
        padding: 12px 30px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.2s ease;
    }

    #siguienteNivel:hover {
        background: #FFE04D;
        transform: scale(1.05);
    }

</style>
