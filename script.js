// =========================================
// script.js - Lógica Completa
// =========================================

// --- 1. Lógica del Audio y la Pantalla de Inicio ---
const btnEmpezar = document.getElementById('btn-empezar');
const pantallaInicio = document.getElementById('pantalla-inicio');
const musica = document.getElementById('musicaFondo');

btnEmpezar.addEventListener('click', () => {
    musica.play();
    pantallaInicio.classList.add('oculto');
});

// --- 2. Lógica del Efecto Máquina de Escribir ---

// El contenedor donde se escribirá el texto
const textoContainer = document.getElementById('texto-disculpa-maquina');

// *** ESCRIBE AQUÍ TU CARTA FINAL COMPLETA ***
// Usa '\n' para un salto de línea (enter)
const tuCartaFinal = "Mi vida,\n\nQuisiera decirte muchas cosas, pero sere lo mas breve y sincero posible. Escribirte esto es una forma de abrirte mi corazón por completo. Quiero empezar pidiéndote una disculpa sincera por mi error. Sé que te lastimé y eso es lo que más me duele de todo esto. Eres lo más importante que tengo, y mi intención nunca fue hacerte sentir mal. \n\nNo pondré ninguna excusa para lo que hice, fue un error que cometí el cual me arrepiento una y mil veces de hacerlo, pero si algo estoy claro que de arrepentimientos no se vive, Quisiera bajarte el cielos y las estrellas ahorita mismo pero se por lo que estas pasando que no quiero hacer peor tu sufrimiento, antes que todo quiero tu paz y tranquilidad y si eso significa el dejarme por mi error, por mas que me duela lo aceptare y lo entenderé. Se que también estas pasando por otro mal momento con tu familia y con lo mío, hice peor ese sufrimiento y como quisiera estar ahi para apoyarte y cuidarte en estos momentos difíciles, que se que te sentís sola, pero no lo estas pero por mi error no puedo acompañarte y solo empeorare las cosas, pero se que sos una mujer fuerte de carácter y vas a poder superar y salir adelante de todos tus problemas, que me gustaría estar ahi claro que si me encantaría, pero no se si me lo permitirías. \nHe estado pensando mucho sobre el tema el como puedo remediar mi error que se que es difícil pero no imposible si aun queda amor por ambos lados, y de este lado mi amor no disminuido ni un poquito, no quiero presionarte con esto, quiero que te tomes todo el tiempo que sea necesario para sanar y si después de eso aun quieres darme una oportunidad yo con gusto esperare y la aceptare y luchare por recuperar ese amor tan grande que me tenias y sobre todo la confianza, tengo varios cosas en mente pero no quiero hacerme ilusiones, 1ro quiero tu paz. Te estoy escribiendo estas palabras desde el fondo de mi corazón, con lagrimas en los ojos queriéndote abrazar y besar y sentirte a mi lado, pero no se puede, quisiera escribirte un libro entero ahorita de lo que siento, pero se que las palabras no son suficientes, si un día estas dispuesta perdonarme y hablar conmigo podes llamarme, no es que yo no quiera buscarte o llamarte, me muero por hacerlo pero estoy poniendo tu paz de 1ro para que te sientas bien y no entorpecer tu proceso de sanación.\nAunque si quieres que te busque luego igual lo hare con gusto, todo sea por recuperarte, y te decirte todo lo he pensado en estos días, para demostrarte con acciones que es lo importante, TE AMO DEMASIADO Priscila que me duele tanto lo que cause y solo pido que por mi error no se acabe esta historia bonita que estábamos escribiendo, \n\nRepasando nuestra historia en esta página, me doy cuenta de lo increíble que ha sido el camino que hemos recorrido juntos. Cada risa, cada viaje y cada momento a tu lado son tesoros para mí. Mi amor por ti no ha hecho más que crecer.\n\nGracias por tu paciencia, por tu amor incondicional y por ser quien eres. Espero que este pequeño detalle te demuestre lo mucho que me importas y lo mucho que quiero seguir construyendo nuestro futuro juntos.\n\nTe amo con todo mi ser.";

// Variables para el control de la escritura
let charIndex = 0;
let typingTimeout;
const velocidadEscritura = 50; // Milisegundos por letra (menor número = más rápido)

// Función que escribe el texto letra por letra
function escribirCarta() {
    if (charIndex < tuCartaFinal.length) {
        let char = tuCartaFinal.charAt(charIndex);

        // Manejo de saltos de línea (\n)
        if (char === '\n') {
            textoContainer.innerHTML += '<br>';
        } else {
            textoContainer.innerHTML += char;
        }

        charIndex++;
        // Llama a la función de nuevo después de un retraso
        typingTimeout = setTimeout(escribirCarta, velocidadEscritura);
    }
}


// --- 3. Lógica de las Animaciones de Scroll (IntersectionObserver) ---
const recuerdos = document.querySelectorAll('.recuerdo');
const seccionFinal = document.querySelector('.seccion-final');

// Bandera para asegurar que la carta solo se escriba una vez
let cartaYaEscrita = false;

const observadorOptions = {
    threshold: 0.15 // Gatillo cuando el 15% del elemento está visible
};

const observador = new IntersectionObserver((entradas, observador) => {
    entradas.forEach(entrada => {
        // Si el elemento entra en pantalla
        if (entrada.isIntersecting) {
            // Añadimos la clase para la animación de scroll (opacity y translate)
            entrada.target.classList.add('visible');

            // Si el elemento es la sección final Y la carta no se ha escrito aún...
            if (entrada.target.classList.contains('seccion-final') && !cartaYaEscrita) {
                cartaYaEscrita = true; // Marcamos como escrita
                // Iniciamos la máquina de escribir con un pequeño retraso
                setTimeout(escribirCarta, 800);
            }

            // Dejamos de observar este elemento para optimizar
            observador.unobserve(entrada.target);
        }
    });
}, observadorOptions);

// Ponemos a vigilar cada recuerdo
recuerdos.forEach(recuerdo => {
    observador.observe(recuerdo);
});

// Ponemos a vigilar la sección final de la carta
if (seccionFinal) {
    observador.observe(seccionFinal);
}