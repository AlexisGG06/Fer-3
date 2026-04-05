const texto = `Hola...

Soy yo, Drago 🐾

Sé que a veces me buscas
y que mi ausencia duele.

Pero quiero que sepas
que estoy bien.

Gracias por cada caricia,
por cada paseo,
y por cada momento contigo.

Siempre serás mi persona favorita.

Se que en este momento estas sufriendo por mi ausencia pero sabes que yo estoy bien,
te cuido desde el cielo y aunque ya no este contigo, no quiero que llores mi muerte.

Se que te esfuerzas cada dia, asi como yo me esforce por hacerte feliz, hoy eh cumplido mi
mision pero se que en algun futuro, nos volveremos a ver, por lo mientras

Diviertete, juega y sonrie, la vida no acaba por mi, yo se lo fuerte que eres y que
podras seguir sin mi a pesar de todo.`;

let i = 0;

function escribirTexto(){

if(i < texto.length){

document.getElementById("mensaje").innerHTML += texto.charAt(i);

i++;

setTimeout(escribirTexto,40);

}

}

function mostrarMensaje(){

// ocultar botón
document.getElementById("botonMensaje").style.display = "none";

// mostrar contenido
document.getElementById("contenido").style.display = "block";

// reproducir música
document.getElementById("musica").play();

// empezar texto
escribirTexto();

}