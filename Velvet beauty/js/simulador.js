console.log("Bienvenida a Velvet Beauty");

alert(
    "🎄 VELVET BEAUTY 🎄\n\n" +
    "¡Llegaron las fiestas!\n\n" +
    "10% OFF en compras desde $200.000\n" +
    "15% OFF en compras desde $300.000\n\n" +
    "¡Aprovechá nuestra promoción especial!"
);


let totalCompra = 0;
let seguirComprando = "si";

const precioLabial = 95500;
const precioRubor = 105500;
const precioMascara = 145000;


function seleccionarProducto(opcion, precioLabial, precioRubor, precioMascara) {

    if (opcion === "1") {
        return { nombre: "Labial", precio: precioLabial };

    } else if (opcion === "2") {
        return { nombre: "Rubor", precio: precioRubor };

    } else if (opcion === "3") {
        return { nombre: "Máscara de pestañas", precio: precioMascara };

    } else {
        return null;
    }
}


const calcularSubtotal = (precio, cantidad) => {

    let subtotal = precio * cantidad;

    return subtotal;
};


function calcularDescuento(totalCompra) {

    let descuento = 0;

    if (totalCompra >= 300000) {
        descuento = totalCompra * 0.15;

    } else if (totalCompra >= 200000) {
        descuento = totalCompra * 0.10;

    } else {
        descuento = 0;
    }

    return descuento;
}


function mostrarResumen(totalCompra, descuento, totalFinal) {

    console.log("===== VELVET BEAUTY =====");
    console.log("Total de compra: $" + totalCompra);
    console.log("Descuento aplicado: $" + descuento);
    console.log("Total final: $" + totalFinal);

    alert(
        "¡Gracias por comprar en Velvet Beauty! 💗\n\n" +
        "Total de compra: $" + totalCompra + "\n" +
        "Descuento: $" + descuento + "\n" +
        "TOTAL A PAGAR: $" + totalFinal
    );
}


while (seguirComprando === "si") {

    let opcion = prompt(
        "¡Bienvenida a Velvet Beauty!\n\n" +
        "Elegí tu producto:\n" +
        "1 - Labial: $" + precioLabial + "\n" +
        "2 - Rubor: $" + precioRubor + "\n" +
        "3 - Máscara de pestañas: $" + precioMascara + "\n\n" +
        "Ingresá el número del producto:"
    );

    if (opcion === null) {
        break;
    }

    let productoElegido = seleccionarProducto(
        opcion,
        precioLabial,
        precioRubor,
        precioMascara
    );

    if (productoElegido === null) {

        alert("La opción ingresada no es válida.");

    } else {

        let cantidad = parseInt(
            prompt("¿Cuántas unidades de " + productoElegido.nombre + " querés comprar?")
        );

        if (!isNaN(cantidad) && cantidad > 0) {

            
            let subtotal = calcularSubtotal(
                productoElegido.precio,
                cantidad
            );

            totalCompra = totalCompra + subtotal;

            console.log("Producto: " + productoElegido.nombre);
            console.log("Cantidad: " + cantidad);
            console.log("Subtotal: $" + subtotal);

            alert("Agregaste " + cantidad + " unidad/es de " + productoElegido.nombre);

        } else {

            alert("La cantidad ingresada no es válida.");
        }
    }

    seguirComprando = prompt(
        "¿Querés seguir comprando?\nEscribí SI para continuar o NO para finalizar."
    );

    if (seguirComprando !== null) {
        seguirComprando = seguirComprando.toLowerCase();
    } else {
        seguirComprando = "no";
    }
}


let descuento = calcularDescuento(totalCompra);

let totalFinal = totalCompra - descuento;

mostrarResumen(totalCompra, descuento, totalFinal);