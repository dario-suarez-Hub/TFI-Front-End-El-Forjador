const catalogoProductos =
[
    {
        id: 1,
        nombre: 'Silla de Comedor "Aves de Nogal"',
        descripcion: 'Silla ergonómica de nogal con tapicería celeste ilustrada con aves y ramas.',
        precio: 420000,
        imagen: './images/silla_gorriones.jfif'},
    {
        id: 2,
        nombre: 'Sillón Individual "Venteveo" en Nogal Escultórico',
        descripcion: 'Sillón escultórico de nogal tallado a mano con tapizado inspirado en el venteveo.',
        precio: 780000,
        imagen: './images/sillon_venteveos.jfif'},
    {
        id: 3,
        nombre: 'Sofá de 3 Plazas en Nogal "Hornero"',
        descripcion: 'Sofá de nogal con almacenamiento integrado y tapicería inspirada en el hornero.',
        precio: 2199000,
        imagen: './images/sillon_3_plazas_horneros.jfif'},
    {
        id: 4,
        nombre: 'Mesa Auxiliar Escultórica "Cúpula Dual"',
        descripcion: 'Mesa auxiliar de roble y cerezo con diseño geométrico y detalles celestes.',
        precio: 639000,
        imagen: './images/mesa_auxiliar_cupula_dual.jfif'},
    {
        id: 5,
        nombre: 'Mesa de Comedor "Infinity Ceibo"',
        descripcion: 'Mesa escultórica de nogal y roble con base infinita y relieves de ceibo.',
        precio: 1039000,
        imagen: './images/mesa_ceibo_infinito.jfif'}
];

function escucharBotonAgregar()
{
    const botonesAgregar = document.querySelectorAll(".boton-agregar");

    if (botonesAgregar.length === 0)
        return;

    for (const boton of botonesAgregar)
        {
            boton.addEventListener("click", () => {
                const idProducto = parseInt(boton.getAttribute("data-id"), 10);
                agregarProductoCarrito(idProducto);
        });
    }
}

/*Si se hace click o tap en los botones de carrito.html se lanza la función apropiada*/
function escucharBotonesCarrito()
{
    const listaCarritoElemento = document.getElementById("lista-carrito");
    const botonVaciarElemento = document.getElementById("vaciar-carrito");
    const finalizarCompraBtnElemento = document.getElementById("finalizar-compra");

    if (listaCarritoElemento)
    {
        listaCarritoElemento.addEventListener("click", evento => {
            let boton = evento.target;

            if (boton.tagName !== "BUTTON" && boton.parentElement && boton.parentElement.tagName === "BUTTON") {
                boton = boton.parentElement;
            }

            if (boton.tagName !== "BUTTON") return;

            const idProducto = parseInt(boton.getAttribute("data-id"), 10);

            if (!idProducto) return;

            if (boton.classList.contains("boton-sumar")) {
                modificarCantidadProducto(idProducto, 1);
            }
            else if (boton.classList.contains("boton-restar")) {
                modificarCantidadProducto(idProducto, -1);
            }
            else if (boton.classList.contains("boton-eliminar")) {
                eliminarProductoCarrito(idProducto);
            }
        });
    }

    if (botonVaciarElemento)
    {
        botonVaciarElemento.addEventListener("click", () => {
            vaciarCarrito();
        });
    }

    if (finalizarCompraBtnElemento)
    {
        finalizarCompraBtnElemento.addEventListener("click", () => {
            finalizarCompra();
        });
    }
}

function escucharFormularioContacto()
{
    const formulario = document.querySelector("#contacto form");

    if (!formulario)

        return;

    const nombreFormulario = document.getElementById("nombre");
    const emailFormulario = document.getElementById("email");
    const mensajeFormulario = document.getElementById("form-mensaje");

    formulario.addEventListener("submit", evento => {
        const nombre = nombreFormulario ? nombreFormulario.value.trim() : "";
        const email = emailFormulario ? emailFormulario.value.trim() : "";
        const mensaje = mensajeFormulario ? mensajeFormulario.value.trim() : "";

        if (nombre.length < 4) {
            evento.preventDefault();
            mostrarMensajeValidacion("Por favor, ingresá tu nombre y apellido (mínimo 4 caracteres).", false);

            return;
        }

        if (email === "" || email.indexOf("@") === -1 || email.indexOf(".", email.indexOf("@")) === -1) {
            evento.preventDefault();
            mostrarMensajeValidacion("Por favor, ingresá un correo electrónico válido.", false);

            return;
        }

        if (mensaje.length < 24) {
            evento.preventDefault();
            mostrarMensajeValidacion("Por favor, escribí un mensaje válido de al menos 24 caracteres.", false);

            return;
        }

        mostrarMensajeValidacion("¡Tu consulta fue enviada con éxito!", true);
    });
}

function guardarCarrito(carrito)
{
    localStorage.setItem("carritoElForjador", JSON.stringify(carrito));

    actualizarContadorIconoCarrito(carrito);
}

function traerCarrito()
{
    const datosCarrito = localStorage.getItem("carritoElForjador");

    return datosCarrito ? JSON.parse(datosCarrito) : [];
}

function actualizarContadorIconoCarrito(carrito = traerCarrito())
{

    const contadorElemento = document.getElementById("contador-carrito");
    if (!contadorElemento)
        
        return;

    let cantidadTotal = 0;
    for (const producto of carrito) {
        cantidadTotal += producto.cantidad;
    }

    contadorElemento.textContent = cantidadTotal;
}

function agregarProductoCarrito(idProducto)
{
    const productoCatalogo = catalogoProductos.find(producto => producto.id === idProducto);
    
    if (!productoCatalogo)
        return;

    const carrito = traerCarrito();
    const productoCarrito = carrito.find(producto => producto.id === idProducto);

    if (productoCarrito)
    {
        productoCarrito.cantidad += 1;
    }
    else
    {
        carrito.push(
            {
                id: productoCatalogo.id,
                nombre: productoCatalogo.nombre,
                precio: productoCatalogo.precio,
                imagen: productoCatalogo.imagen,
                cantidad: 1
            });
    }

    guardarCarrito(carrito);
    mostrarMensajeToast(idProducto);
}

function modificarCantidadProducto(idProducto, cantidad)
{
    const carrito = traerCarrito();
    const producto = carrito.find(item => item.id === idProducto);

    if (!producto) return;

    const cantidadFinal = producto.cantidad + cantidad;

    if (cantidadFinal <= 0) {
        const carritoActualizado = [];

        for (const item of carrito) {
            if (item.id !== idProducto) {
                carritoActualizado.push(item);
            }
        }

        guardarCarrito(carritoActualizado);
    }
    else {
        producto.cantidad = cantidadFinal;
        guardarCarrito(carrito);
    }

    mostrarCarrito();
}

function eliminarProductoCarrito(productoID)
{
    const carrito = traerCarrito();
    const carritoActualizado = [];

    for (const producto of carrito) {
        if (producto.id !== productoID) {
            carritoActualizado.push(producto);
        }
    }

    guardarCarrito(carritoActualizado);
    mostrarCarrito();
}

function vaciarCarrito()
{
    const mensajeCompra = document.getElementById("mensaje-compra");
    
    if (mensajeCompra) {
        mensajeCompra.textContent = "";
        mensajeCompra.className = "";
    }

    guardarCarrito([]);
    mostrarCarrito();
}

function mostrarCarrito() {
    const listaCarritoElemento = document.getElementById("lista-carrito");
    const totalCarritoElemento = document.getElementById("total-carrito");

    if (!listaCarritoElemento)
        return;

    listaCarritoElemento.innerHTML = "";

    const carrito = traerCarrito();

    if (carrito.length === 0) {
        listaCarritoElemento.innerHTML = "<li>Tu carrito está vacío.</li>";
        if (totalCarritoElemento) {
            totalCarritoElemento.textContent = "Total: $0";
        }

        return;
    }

    let totalCarrito = 0;

    for (const producto of carrito) {
        const subtotal = producto.precio * producto.cantidad;
        totalCarrito += subtotal;

        const item = document.createElement("li");

        item.className = "producto-carrito";

        item.innerHTML =
            '<img src="' + producto.imagen + '" alt="' + producto.nombre + '" class="imagen-carrito">' +
            '<span>' + producto.nombre + '</span>' +
            '<span>Precio: $' + formatearPrecio(producto.precio) + '</span>' +
            '<span>Cantidad: ' + producto.cantidad + '</span>' +
            '<span>Subtotal: $' + formatearPrecio(subtotal) + '</span>' +
            '<button type="button" class="boton-eliminar" data-id="' + producto.id + '">Eliminar</button>' +
            '<button type="button" class="boton-restar" data-id="' + producto.id + '">-</button>' +
            '<button type="button" class="boton-sumar" data-id="' + producto.id + '">+</button>';

        listaCarritoElemento.appendChild(item);
    }

    if (totalCarritoElemento) {
        totalCarritoElemento.textContent = "Total: $" + formatearPrecio(totalCarrito);
    }
}

function finalizarCompra()
{
    const carrito = traerCarrito();
    const mensajeCompra = document.getElementById("mensaje-compra");

    if (carrito.length === 0) {
        if (mensajeCompra) {
            mensajeCompra.textContent = "No se puede proseguir con la compra porque tu carrito está vacío.";
        }

        return;
    }

    let total = 0;
    for (const producto of carrito) {
        total += producto.precio * producto.cantidad;
    }

    guardarCarrito([]);
    mostrarCarrito();

    if (mensajeCompra) {
        mensajeCompra.textContent = "¡Compra finalizada con éxito! Tu pedido ha sido registrado. Gracias por elegir El Forjador.";
    }
}

function formatearPrecio(numero) {

    return Number(numero).toLocaleString("es-AR");
}

function mostrarMensajeValidacion(mensaje, validez)
{
    const mensajeValidacionFormulario = document.getElementById("mensaje-validacion-formulario");

    if (!mensajeValidacionFormulario)

        return;

    mensajeValidacionFormulario.textContent = mensaje;
    mensajeValidacionFormulario.className = validez ? "validacion-ok" : "validacion-error";
}

function mostrarMensajeToast(idProducto)
{
    const boton = document.querySelector('.boton-agregar[data-id="' + idProducto + '"]');

    if (!boton || !boton.parentElement)
        return;

    const toastElemento = boton.parentElement.querySelector(".toast-mensaje-productos");

    if (!toastElemento)
        return;

    toastElemento.textContent = "¡PRODUCTO AGREGADO!";
    toastElemento.classList.remove("toast");
    void toastElemento.offsetWidth;
    toastElemento.classList.add("toast");
    

    if (toastElemento.dataset.timerId) {
        clearTimeout(Number(toastElemento.dataset.timerId));
    }

    const timerId = setTimeout(() => {
        toastElemento.textContent = "";
        toastElemento.classList.remove("toast");
        delete toastElemento.dataset.timerId;
    }, 3000);

    toastElemento.dataset.timerId = String(timerId);
}

document.addEventListener("DOMContentLoaded", () =>{
    escucharBotonAgregar();
    escucharBotonesCarrito();
    escucharFormularioContacto()
    mostrarCarrito();
    actualizarContadorIconoCarrito();
});