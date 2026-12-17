
console.log("¡Bienvenida a Velvet Beauty!");

const nombre = prompt("¡Bienvenida a Velvet Beauty! ¿Cómo te llamás?");

const edadIngresada = prompt("¿Cuántos años tenés?");

const productoFavorito = prompt("¿Cuál es tu producto de maquillaje favorito?");

const edad = parseInt(edadIngresada);

const anioActual = new Date().getFullYear();
const anioNacimiento = anioActual - edad;

if (
    nombre !== null &&
    nombre.trim() !== "" &&
    productoFavorito !== null &&
    productoFavorito.trim() !== "" &&
    !isNaN(edad) &&
    edad > 0
) {

    const mensaje = "¡Hola " + nombre + "! Tenés aproximadamente " +
    edad + " años y naciste en " + anioNacimiento +
    ". Tu producto de maquillaje favorito es " + productoFavorito +
    ". ¡Gracias por visitar Velvet Beauty!";

    console.log(mensaje);

    alert(mensaje);

} else {

    alert("Los datos ingresados no son válidos. ¡Intentá nuevamente!");

}