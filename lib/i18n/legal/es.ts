import type { LegalContent } from './types';

/** Copia en español de las páginas estáticas (Sobre nosotros, Privacidad, Términos, Cookies, Contacto). */
export const esLegal: LegalContent = {
    pages: {
        about: {
            title: 'Sobre nosotros — El equipo detrás de Sudokuzz | Sudokuzz',
            description:
                'Conoce Sudokuzz: un juego de sudoku en línea gratuito con seis variantes, reglas ilustradas e pistas. Quiénes somos, qué construimos y por qué nos encanta la cuadrícula.',
            heading: 'Sobre Sudokuzz',
            intro:
                'Sudokuzz es un juego de sudoku en línea gratuito construido en torno a una idea: un poco de concentración y una mirada nueva llegan muy lejos. Convertimos la cuadrícula clásica de 9×9 en seis variantes jugables y acompañamos cada puzzle con reglas ilustradas, para que juegues y aprendas al mismo tiempo.',
            sections: [
                {
                    heading: 'Qué es Sudokuzz',
                    paragraphs: [
                        'Sudokuzz es un juego de sudoku directamente en el navegador. No hay nada que instalar ni cuentas que crear: abre el sitio, elige una variante y empieza a rellenar celdas. Tu puzzle, el temporizador y los ajustes permanecen en tu dispositivo, así que una partida en curso sobrevive a una recarga de la página.',
                        'El sitio está disponible en cinco idiomas — inglés, alemán, francés, español y japonés — con los mismos puzzles, reglas y atajos en cada uno.',
                    ],
                },
                {
                    heading: 'Seis variantes, una misma forma de pensar',
                    paragraphs: [
                        'Clásico, Killer, Diagonal, Letras, Windoku y Samurai: cada variante conserva la lógica de filas, columnas y cajas y añade una idea nueva — sumas de jaulas, diagonales, letras, ventanas extra o cinco cuadrículas superpuestas.',
                        'Cada variante tiene cuatro dificultades y tamaños de cuadrícula de 4×4 a 16×16, con notas, deshacer/rehacer, pistas y temporizador. La guía ilustrada bajo cada tablero explica las reglas con ejemplos resaltados.',
                    ],
                },
                {
                    heading: 'Cómo lo construimos',
                    paragraphs: [
                        'Mantenemos el juego rápido y privado por diseño: los puzzles se generan y comprueban localmente en tu navegador y no se necesitan datos personales para jugar. El sitio es de código abierto y solo medimos el uso con cookies analíticas anónimas — y solo si las aceptas.',
                    ],
                },
                {
                    heading: 'Para quién es',
                    paragraphs: [
                        'Para cualquiera que disfrute los juegos de lógica: principiantes que aprenden la primera regla, jugadores habituales que agudizan la vista para los candidatos únicos y expertos que buscan su próximo reto en el tablero Samurai. Si puedes tocar una celda, puedes jugar.',
                    ],
                },
            ],
        },
        privacy: {
            title: 'Política de privacidad — Cómo Sudokuzz trata tus datos | Sudokuzz',
            description:
                'Lee la política de privacidad de Sudokuzz: qué recopilamos (solo cookies analíticas anónimas con tu consentimiento), qué nunca recopilamos y cómo controlar tus datos.',
            heading: 'Política de privacidad',
            intro:
                'Esta política de privacidad explica qué información recopila Sudokuzz, por qué y qué control tienes sobre ella. La versión corta: puedes jugar todo el juego sin darnos ningún dato personal, y las únicas cookies que usamos son cookies analíticas anónimas que solo se cargan si las aceptas.',
            sections: [
                {
                    heading: 'Lo que nunca recopilamos',
                    paragraphs: [
                        'Sudokuzz no tiene cuentas, así que nunca pedimos tu nombre, correo electrónico ni contraseña para jugar. Los puzzles se generan y resuelven en tu navegador, y tu progreso, temporizador, notas y ajustes se guardan solo en el almacenamiento local de tu navegador, en tu dispositivo.',
                        'Si usas el formulario de contacto, el mensaje que escribes se nos envía a través de nuestro proveedor de formularios (Web3Forms) únicamente para poder responderte. Nunca lo vendemos ni lo compartimos.',
                    ],
                },
                {
                    heading: 'Cookies y analítica',
                    paragraphs: [
                        'Con tu consentimiento cargamos Google Analytics 4 con modo de consentimiento, que usa cookies analíticas para medir de forma anónima el juego y el uso del sitio — por ejemplo qué variantes se juegan y dónde se atascan los jugadores. Sin consentimiento, no se colocan cookies analíticas ni se ejecutan scripts de seguimiento.',
                        'Puedes cambiar tu elección en cualquier momento mediante el enlace «Configuración de cookies» del pie de página. Tu elección se guarda localmente en tu navegador.',
                    ],
                },
                {
                    heading: 'Publicidad',
                    paragraphs: [
                        'Las pistas y las oportunidades extra de error se pueden desbloquear mediante anuncios recompensados de nuestra red de patrocinadores. Los socios publicitarios pueden colocar sus propias cookies cuando se muestra un anuncio; estas se rigen por la política del propio socio, no por Sudokuzz. Puedes rechazar las cookies analíticas en cualquier momento, y siempre es posible jugar sin ver anuncios.',
                    ],
                },
                {
                    heading: 'Cuánto tiempo conservamos los datos',
                    paragraphs: [
                        'Los datos analíticos anónimos los conserva Google Analytics según su propia configuración de retención (14 meses por defecto) y nunca se vinculan con tu identidad. Los datos del juego locales permanecen en tu dispositivo hasta que borres el almacenamiento del navegador.',
                    ],
                },
                {
                    heading: 'Tus derechos y contacto',
                    paragraphs: [
                        'Según dónde vivas (incluidos la UE/EEE, el Reino Unido y otras regiones con leyes similares), puede que tengas derecho a acceder, corregir o eliminar los datos personales que tengamos sobre ti, y a retirar tu consentimiento en cualquier momento. Para ejercer cualquiera de estos derechos o si tienes alguna pregunta de privacidad, usa el formulario de nuestra página «Contáctanos».',
                    ],
                },
            ],
        },
        terms: {
            title: 'Términos del servicio — Reglas para usar Sudokuzz | Sudokuzz',
            description:
                'Los términos del servicio de Sudokuzz: uso justo del juego gratuito, sin cuentas ni garantías, anuncios y servicios de terceros, y cómo puede cambiar el sitio.',
            heading: 'Términos del servicio',
            intro:
                'Estos términos rigen tu uso del sitio web de Sudokuzz. Al jugar en Sudokuzz, los aceptas. Si no estás de acuerdo con alguna parte de estos términos, por favor no uses el sitio.',
            sections: [
                {
                    heading: 'Usar el juego',
                    paragraphs: [
                        'Sudokuzz se ofrece de forma gratuita para entretenimiento personal y no comercial. Puedes jugar, aprender y compartir enlaces al sitio libremente. Aceptas no hacer un uso indebido del sitio — por ejemplo intentar interrumpirlo, extraerlo a gran escala o usarlo con fines ilícitos.',
                    ],
                },
                {
                    heading: 'Sin cuentas, sin garantías',
                    paragraphs: [
                        'El sitio se proporciona «tal cual» y «según disponibilidad», sin garantías de ningún tipo, expresas o implícitas. No prometemos que el sitio esté siempre disponible, ininterrumpido o libre de errores, y el progreso del juego guardado en tu navegador puede perderse si borras los datos del navegador.',
                    ],
                },
                {
                    heading: 'Propiedad intelectual',
                    paragraphs: [
                        'El nombre Sudokuzz, el logotipo, el diseño y los textos originales son propiedad del titular del sitio y están protegidos por la ley aplicable. Los propios puzzles de sudoku son objetos matemáticos y no pertenecen a nadie; eres libre de disfrutarlos.',
                    ],
                },
                {
                    heading: 'Servicios de terceros',
                    paragraphs: [
                        'Algunas funciones dependen de terceros: Google Analytics (medición anónima del uso, solo con tu consentimiento), anuncios recompensados de nuestra red de patrocinadores y Web3Forms para entregar los mensajes del formulario de contacto. Estos servicios se rigen por sus propios términos y políticas de privacidad, que te animamos a leer.',
                    ],
                },
                {
                    heading: 'Cambios en estos términos',
                    paragraphs: [
                        'Podemos actualizar estos términos de vez en cuando. La versión vigente siempre está publicada en esta página, y la fecha de «última actualización» de abajo indica cuándo cambió. Si sigues usando el sitio después de un cambio, aceptas los términos actualizados.',
                        'Última actualización: 10 de noviembre de 2026.',
                    ],
                },
            ],
        },
        cookies: {
            title: 'Política de cookies — Qué cookies usa Sudokuzz | Sudokuzz',
            description:
                'Política de cookies de Sudokuzz: las únicas cookies propias son cookies opcionales de Google Analytics con consentimiento, además del almacenamiento local de tu partida. Gestiona todo cuando quieras.',
            heading: 'Política de cookies',
            intro:
                'Esta política de cookies explica qué cookies y tecnologías similares usa Sudokuzz, por qué y cómo puedes controlarlas. En Sudokuzz lo mantenemos deliberadamente reducido: sin cookies publicitarias propias, sin seguimiento entre sitios y analítica solo con tu consentimiento.',
            sections: [
                {
                    heading: 'Qué cookies usamos',
                    paragraphs: [
                        'Cookies analíticas (Google Analytics 4): solo se colocan después de pulsar «Aceptar análisis» en el banner de consentimiento y sirven para contar de forma anónima las páginas vistas y los eventos de juego para mejorar el sitio. Se eliminan si eliges «Rechazar» o retiras tu consentimiento más adelante.',
                        'Almacenamiento local (no cookies): tu elección de tema, el estilo del tablero, el progreso de la partida, el temporizador y tu consentimiento de cookies se guardan en el almacenamiento local de tu navegador para que el juego recuerde tus ajustes. Estos datos nunca salen de tu dispositivo.',
                    ],
                },
                {
                    heading: 'Cookies de terceros',
                    paragraphs: [
                        'Cuando se muestra un anuncio recompensado, el socio publicitario puede colocar sus propias cookies para medir y limitar la entrega de anuncios. Estas se rigen por la política del socio. Si rechazas el consentimiento analítico, no se colocan cookies analíticas, pero el socio puede usar cookies estrictamente necesarias cuando elijas ver voluntariamente un anuncio recompensado.',
                    ],
                },
                {
                    heading: 'Gestionar las cookies',
                    paragraphs: [
                        'Puedes cambiar tu elección analítica en cualquier momento con el enlace «Configuración de cookies» del pie de página, que vuelve a abrir el banner de consentimiento. También puedes borrar las cookies y el almacenamiento local en la configuración de tu navegador; el juego seguirá funcionando, solo que empezarás con los ajustes predeterminados y sin consentimiento.',
                    ],
                },
            ],
        },
        contact: {
            title: 'Contáctanos — Escribe al equipo de Sudokuzz | Sudokuzz',
            description:
                'Contacta con el equipo de Sudokuzz: informa de un error, pregunta sobre el juego, la privacidad o la publicidad, o envía tus comentarios. Usa el formulario: los mensajes se entregan mediante Web3Forms.',
            heading: 'Contáctanos',
            intro:
                'Preguntas, informes de errores, comentarios o solicitudes de privacidad: nos encantaría saber de ti. Envíanos un mensaje con el formulario de abajo y te responderemos en cuanto podamos.',
            sections: [
                {
                    heading: 'Qué incluir',
                    paragraphs: [
                        'Para informes de errores, dinos qué variante, tamaño de cuadrícula y dificultad estabas jugando, qué esperabas y qué ocurrió en su lugar. Para preguntas de privacidad, indica a qué página o función se refieren. Cuanto más detalle compartas, más rápido podremos ayudarte.',
                    ],
                },
                {
                    heading: 'Cómo se trata tu mensaje',
                    paragraphs: [
                        'El formulario se entrega a través de Web3Forms, un servicio de formularios de terceros, para que podamos recibir tu mensaje por correo electrónico. Solo se envían los campos que rellenas, y usamos tu dirección de correo únicamente para responderte. Consulta nuestra Política de privacidad para más detalles.',
                    ],
                },
                {
                    heading: 'Tiempo de respuesta',
                    paragraphs: [
                        'Somos un equipo pequeño, así que te pedimos que esperes unos días laborables para recibir respuesta. Los informes de errores que bloquean un puzzle tienen prioridad.',
                    ],
                },
            ],
        },
    },
    contactForm: {
        nameLabel: 'Tu nombre',
        namePlaceholder: 'p. ej. Alex',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'tu@ejemplo.com',
        subjectLabel: 'Asunto',
        subjectPlaceholder: 'p. ej. Error en Sudoku Killer',
        messageLabel: 'Mensaje',
        messagePlaceholder: 'Cuéntanos qué pasó o qué te gustaría saber…',
        submit: 'Enviar mensaje',
        sending: 'Enviando…',
        requiredNote: 'El nombre, el correo y el mensaje son obligatorios.',
        successTitle: '¡Mensaje enviado!',
        successBody: 'Gracias por escribirnos: responderemos a tu correo en cuanto podamos.',
        errorTitle: 'Algo salió mal',
        errorBody: 'No se pudo enviar tu mensaje. Inténtalo de nuevo en un momento o comprueba que todos los campos obligatorios estén rellenos.',
    },
};
