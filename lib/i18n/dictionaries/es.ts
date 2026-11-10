import type { Dictionary } from '../types';

/** Neutral Spanish, written to read naturally in Spain and Latin America. */
export const es: Dictionary = {
    localeName: 'Español',

    nav: {
        main: 'Navegación principal',
        skipToMain: 'Ir al contenido principal',
        home: 'Inicio de Sudokuzz',
        language: 'Idioma',
        languageHint: 'Elegir el idioma del sitio',
        fullscreen: 'Pantalla completa',
        exitFullscreen: 'Salir de pantalla completa',
        openSettings: 'Abrir ajustes',
        settings: 'Ajustes',
        categories: {
            classic: 'Clásico',
            killer: 'Killer',
            diagonal: 'Diagonal',
            alphabet: 'Letras',
            windoku: 'Windoku',
            samurai: 'Samurai',
        },
    },

    game: {
        time: 'Tiempo',
        pause: 'Pausa',
        resume: 'Reanudar',
        paused: 'Pausado',
        gamePaused: 'Partida pausada',
        mistakes: 'Errores',
        empty: 'Vacías',
        undo: 'Deshacer',
        redo: 'Rehacer',
        erase: 'Borrar',
        notes: 'Notas',
        hint: 'Pista',
        settings: 'Ajustes',
        ad: 'Anuncio',
        noteOn: 'ON',
        undoTitle: 'Deshacer (Ctrl+Z)',
        redoTitle: 'Rehacer (Ctrl+Y)',
        eraseTitle: 'Borrar (Supr)',
        notesTitle: 'Notas (N)',
        hintTitle: 'Pista (H)',
        hintSponsorTitle: 'Visitar patrocinador',
        newGame: '＋ Nueva partida',
        gridSize: 'Tamaño',
        difficulty: 'Dificultad',
        puzzleOptions: 'Opciones del puzzle',
        categoryLabel: 'Variante',
        difficultyLabel: 'Dificultad',
        gridSizeLabel: 'Tamaño de cuadrícula',
        padNumbers: 'Números',
        padAlphabet: 'Letras',
        fiveGrid: '5 cuadrículas',
        cellLabel: 'Casilla de fila y columna {index}',
        cellValue: ', {value}',
        cellEmpty: ', vacía',
        sudokuPuzzle: 'Sudoku',
        preparingPuzzle: 'Preparando tu puzzle…',
        solved: '¡Sudoku resuelto!',
        playAgain: 'Jugar otra vez',
        solvedSummary: '{size} · {difficulty} · resuelto en {time} con {mistakes} errores.',
        hintLine: { move: 'mover', fill: 'rellenar', erase: 'borrar', notes: 'notas', hint: 'pista' },
    },

    difficulty: {
        easy: 'Fácil',
        medium: 'Medio',
        hard: 'Difícil',
        expert: 'Experto',
    },

    loading: {
        preparing: 'Preparando tu puzzle de {name}',
    },

    settings: {
        title: 'Ajustes',
        dialogLabel: 'Ajustes del juego',
        close: 'Cerrar ajustes',
        theme: 'Tema',
        boardStyle: 'Estilo de tablero',
        themes: { dark: 'Oscuro', light: 'Claro' },
        styles: { classic: 'Clásico', rounded: 'Redondeado', minimal: 'Minimalista', bold: 'Marcado', paper: 'Papel' },
    },

    themeToggle: {
        lightTheme: 'Tema claro',
        darkTheme: 'Tema oscuro',
        light: 'Claro',
        dark: 'Oscuro',
    },

    guard: {
        eyebrow: 'PARTIDA EN CURSO',
        title: '¿Salir de la partida actual?',
        body: 'Ya has empezado este puzzle. Si sales ahora, perderás tu progreso.',
        keepPlaying: 'Seguir jugando',
        leaveGame: 'Salir de la partida',
    },

    ad: {
        sponsored: 'Patrocinado',
        rewardReady: 'Recompensa lista',
        rewardIn: 'Recompensa en {seconds} s',
        close: 'Cerrar anuncio',
        countdown: 'Cuenta atrás de la recompensa',
        hintTitle: '¿Necesitas ayuda?',
        hintBody: 'Descubre SwipePost. En un momento se revelará una pista en tu puzzle.',
        mistakeTitle: 'Sigue con tu puzzle',
        mistakeBody: 'Descubre SwipePost. En un momento se añadirán automáticamente tres oportunidades de error extra.',
        yourReward: 'Tu recompensa',
        extraChances: '+3 oportunidades de error',
        oneHint: '1 pista revelada',
        hintSuccess: '¡Pista mostrada!',
        chancesSuccess: '¡3 oportunidades extra añadidas!',
        visitWebsite: 'Visitar sitio web',
        adTag: 'Anuncio',
        swipePostTitle: 'SwipePost — crea carruseles increíbles',
        swipePostBody: 'Crea fácilmente bonitas publicaciones de carrusel para Instagram.',
        tryNow: 'Probar ahora ↗',
    },

    footer: {
        blurb: 'Seis formas de jugar al Sudoku: clásico, Killer, Diagonal, Letras, Windoku y Samurai. Un poco de concentración. Una mirada nueva.',
        chips: ['6 variantes', '4 dificultades', 'Cuadrículas 4×4 – 16×16', '2 temas'],
        play: 'Jugar',
        learn: 'Aprender',
        company: 'Compañía',
        languages: 'Idiomas',
        playAria: 'Jugar a una variante',
        learnAria: 'Aprender Sudoku',
        companyAria: 'Páginas de la empresa y legales',
        atAGlance: 'En resumen',
        links: {
            classic: 'Clásico',
            killer: 'Killer',
            diagonal: 'Diagonal',
            alphabet: 'Letras',
            windoku: 'Windoku',
            samurai: 'Samurai',
            howToPlay: 'Cómo jugar',
            facts: 'Datos de la variante',
            controls: 'Controles y atajos',
            faq: 'Preguntas frecuentes',
            explore: 'Explorar variantes',
            about: 'Sobre nosotros',
            privacy: 'Privacidad',
            terms: 'Términos del servicio',
            cookies: 'Política de cookies',
            contact: 'Contáctanos',
        },
        copyright: 'Sudokuzz · © {year} · Juega, aprende y mira la cuadrícula de otra manera.',
        backToPuzzle: 'Volver al puzzle',
    },

    guide: {
        overline: 'UN POCO DE LÓGICA. UNA MENTE MÁS CLARA.',
        homeHeading: 'Juega al Sudoku online.',
        homeHeadingSub: 'Entiende la lógica detrás de cada jugada.',
        variantHeading: {
            classic: 'Sudoku clásico.',
            killer: 'Sudoku Killer.',
            diagonal: 'Sudoku diagonal.',
            alphabet: 'Sudoku de letras.',
            windoku: 'Windoku.',
            samurai: 'Sudoku Samurai.',
        },
        variantHeadingSub: 'Aprende las reglas y descubre las posibilidades.',
        homeIntro:
            'Encuentra tu concentración con seis formas de jugar al Sudoku. Empieza con el puzzle clásico de arriba o descubre jaulas, diagonales, letras, ventanas y cuadrículas conectadas. Esta guía ilustrada empieza con las tres reglas que hacen funcionar cualquier Sudoku clásico.',
        backToPuzzle: 'Volver al puzzle',
        exploreRules: 'Descubrir las reglas',
        ruleNutshell: 'La regla en resumen',
        followHighlight: 'SIGUE EL RESALTADO',
        howToPlay: 'Cómo jugar al Sudoku {name}',
        howToPlaySub: 'Tres ideas, ilustradas en la cuadrícula. Una jugada a la vez.',
        ruleLabel: 'LA REGLA',
        tipLabel: 'Útil tenerlo en cuenta',
        factsKicker: 'PEQUEÑOS DETALLES, GRAN CONJUNTO',
        factsTitle: 'Algunos datos del Sudoku {name}',
        footnoteDefault: 'Estos ejemplos y cifras describen una cuadrícula estándar de 9×9, salvo que se indique lo contrario.',
        footnoteAlphabet: 'Los símbolos disponibles dependen del tamaño de cuadrícula que elijas.',
        footnoteSamurai: 'Estas cifras describen la disposición Samurai clásica de cinco cuadrículas.',
        strategiesKicker: 'DEL PRIMER MOVIMIENTO AL ÚLTIMO',
        strategiesTitle: 'Estrategias que funcionan en todas las variantes',
        strategiesIntro:
            'Todo Sudoku se resuelve con los mismos tres hábitos. No necesitan cálculo ni adivinación: solo mirar con atención qué puede ir todavía en cada casilla.',
        strategies: [
            {
                name: 'Revisa filas, columnas y cajas',
                text: 'Elige un número y recorre la cuadrícula. Donde ya aparece, no puede repetirse en esa fila, esa columna ni esa caja. Tres copias colocadas suelen dejar una sola casilla libre para la cuarta.',
            },
            {
                name: 'Busca casillas con un único candidato',
                text: 'Busca una casilla en la que solo quepa un símbolo. Una fila o una caja casi completa es el sitio más rápido para encontrarla, y cada símbolo colocado reduce las opciones de las casillas vecinas.',
            },
            {
                name: 'Anota candidatos y elimina',
                text: 'Cuando queden dos o tres posibilidades, activa las notas y escríbelas. Tacha candidatos en cuanto se complete una casilla vecina. Si un número solo cabe en una casilla de un grupo, esa casilla es suya.',
            },
        ],
        controlsKicker: 'MENOS FRICCIÓN, MÁS CONCENTRACIÓN',
        controlsTitle: 'Siéntete cómodo en la cuadrícula.',
        controlsBody:
            'Elige una casilla, escribe un símbolo y sigue jugando. Usa las notas para las posibilidades, Deshacer para revisar una jugada y Pista cuando necesites ayuda. Cambia el tema visual sin cambiar de partida.',
        shortcuts: {
            move: 'Moverte entre casillas',
            enterLetter: 'Escribir una letra permitida',
            enterNumber: 'Escribir un número; usa el teclado en pantalla para símbolos grandes',
            undo: 'Deshacer la última jugada',
            erase: 'Borrar tu entrada',
        },
        faqKicker: 'BUENAS PREGUNTAS',
        faqTitle: 'El Sudoku {name}, explicado.',
        faqSub: 'Algunas cosas que quizá te estés preguntando.',
        exploreKicker: 'LA MISMA PASIÓN POR LA LÓGICA. UNA MIRADA NUEVA.',
        exploreTitle: 'Encuentra tu próximo tipo de Sudoku.',
        taglines: {
            classic: 'El reto original de filas, columnas y cajas.',
            killer: 'Añade las sumas de jaulas a tu lógica.',
            diagonal: 'Sigue dos reglas extra en diagonal.',
            alphabet: 'La misma lógica, con letras en lugar de números.',
            windoku: 'Atiende cuatro ventanas adicionales.',
            samurai: 'Conecta tus deducciones en cinco cuadrículas superpuestas.',
        },
        breadcrumbLabel: 'Ruta de navegación',
        breadcrumbHome: 'Inicio',
    },

    meta: {
        home: {
            title: 'Juega al Sudoku gratis online | Sudokuzz',
            description:
                'Juega al Sudoku gratis online: clásico, Killer, Diagonal, Letras, Windoku y Samurai. Reglas ilustradas, consejos para empezar, notas, pistas y cinco tamaños de cuadrícula, sin registro.',
        },
        categories: {
            classic: {
                title: 'Sudoku clásico gratis online — reglas y consejos | Sudokuzz',
                description:
                    'Juega al Sudoku clásico gratis online en cinco tamaños de cuadrícula. Aprende las reglas de filas, columnas y cajas con ejemplos resaltados, consejos y preguntas frecuentes.',
            },
            killer: {
                title: 'Sudoku Killer gratis online — reglas de jaulas | Sudokuzz',
                description:
                    'Juega al Sudoku Killer gratis online y aprende las reglas de las sumas de jaulas. Ejemplos ilustrados, consejos de combinaciones, filas y cajas, y preguntas frecuentes.',
            },
            diagonal: {
                title: 'Sudoku diagonal (Sudoku X) gratis online | Sudokuzz',
                description:
                    'Juega al Sudoku diagonal, también llamado Sudoku X, gratis online. Descubre cómo funcionan las dos diagonales con cuadrículas resaltadas, consejos y preguntas frecuentes.',
            },
            alphabet: {
                title: 'Sudoku de letras gratis online — reglas | Sudokuzz',
                description:
                    'Juega al Sudoku de letras gratis online, con letras en lugar de números. Filas, columnas y cajas explicadas según el tamaño de cuadrícula, con ejemplos resaltados y consejos.',
            },
            windoku: {
                title: 'Windoku gratis online — reglas del Sudoku ventana | Sudokuzz',
                description:
                    'Juega al Windoku (Sudoku ventana) gratis online. Conoce las cuatro ventanas adicionales con cuadrículas resaltadas, consejos para empezar y respuestas a dudas habituales.',
            },
            samurai: {
                title: 'Sudoku Samurai gratis online — cinco cuadrículas | Sudokuzz',
                description:
                    'Juega al Sudoku Samurai gratis online: cinco cuadrículas 9×9 superpuestas y 369 casillas jugables. Descubre cómo las cajas compartidas conectan los puzzles, con ejemplos y FAQ.',
            },
        },
        ogImageAlt: 'Sudokuzz — puzzles de Sudoku gratis online',
        siteDescription:
            'Sudoku gratis online en seis variantes — clásico, Killer, Diagonal, Letras, Windoku y Samurai — con reglas ilustradas, pistas y notas.',
    },
};
