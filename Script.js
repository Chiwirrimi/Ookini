function calcularPrecio(precioUnitario, cantidad) {
const total = precioUnitario * cantidad;
return total;
}
function puedeReservar(cantidad) {
    return cantidad > 0;
}
//const botonReservar = document.querySelector("#boton-reservar");

//botonReservar.addEventListener('click', function() {
//    console.log("El usuario ha hecho clic en el botón de reservar.");
//});


const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contadornumerico");

botonReservar.addEventListener("click", function() {
    const tazasActuales = Number(contadorTazas.textContent);

    if (puedeReservar(tazasActuales)) {
        const nuevasTazas = tazasActuales - 1;
        contadorTazas.textContent = nuevasTazas;

        if (nuevasTazas === 0) {
            botonReservar.textContent = "Sin cupos";
            botonReservar.disabled = true;
        }
    }
});