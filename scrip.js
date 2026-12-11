/* ====== FORMULARIO DE GUSTOS ====== */
/* document.getElementById debe coincidir con el id del formulario */
const form = document.getElementById("formularioGustos");

/* addEventListener permite detectar acciones
"submit" es el evento que se dispara al enviar el formulario */
form.addEventListener("submit", function (evento) {

/* preventDefault evita que la página se recargue al enviar el formulario */
evento.preventDefault();

/* Buscamos el elemento que tiene el id="nombre"
.value nos permite obtener el valor del input (lo que se escribe) */
const nombre = document.getElementById("nombre").value;

/* alert muestra un mensaje en pantalla
Se muestra el nombre ingresado */
alert("Gracias por participar, " + nombre + "!");

});
/* =========== CARRITO DE COMPRAS =========== */

document.addEventListener("DOMContentLoaded", function () {

    const tarjeta = document.getElementById("tarjetaProducto") ||
                    document.getElementById("TarjetaProducto");

    const seleccionar = document.getElementById("seleccionarProducto") ||
                        document.getElementById("seleccionarProductos");

    const retirar = document.getElementById("retirarProducto");

    const mensaje = document.getElementById("mensajeProducto") ||
                    document.getElementById("mensaje producto");

    const listaCarrito = document.getElementById("listaCarrito");
    const contadorCarrito = document.getElementById("contadorCarrito");
    const totalCarrito = document.getElementById("totalCarrito");
    const carritoVacio = document.getElementById("carritoVacio");

    const precioProducto = 2500;

    function actualizarCarrito() {

        const cantidad = listaCarrito.children.length;

        contadorCarrito.textContent = cantidad;

        totalCarrito.textContent = (cantidad * precioProducto)
            .toLocaleString("es-MX", {
                style: "currency",
                currency: "MXN"
            });

        carritoVacio.style.display = cantidad === 0 ? "block" : "none";

        if (cantidad > 0) {

            tarjeta.classList.add("border", "border-success", "border-3");

        } else {

            tarjeta.classList.remove("border", "border-success", "border-3");

        }

    }

    /* AGREGAR PRODUCTO */

    seleccionar.addEventListener("click", function (evento) {

        evento.preventDefault();

        const producto = document.createElement("li");

        producto.textContent = "GTA VI Special Edition - $2,500.00";

        producto.classList.add(
            "list-group-item",
            "list-group-item-success"
        );

        listaCarrito.appendChild(producto);

        mensaje.textContent = "¡Producto agregado correctamente!";

        mensaje.classList.remove("text-danger");
        mensaje.classList.add("text-success");
        mensaje.style.display = "block";

        actualizarCarrito();

    });

    /* RETIRAR PRODUCTO */

    retirar.addEventListener("click", function (evento) {

        evento.preventDefault();

        if (listaCarrito.lastElementChild) {

            listaCarrito.lastElementChild.remove();

            mensaje.textContent = "Producto retirado correctamente.";

        } else {

            mensaje.textContent = "Tu carrito está vacío.";

        }

        mensaje.classList.remove("text-success");
        mensaje.classList.add("text-danger");
        mensaje.style.display = "block";

        actualizarCarrito();

    });

    actualizarCarrito();

});

/* =========== GALERÍA INTERACTIVA =========== */

/* Seleccionamos nuestro campo de entrada,
el botón y el contenedor de imágenes. */

const urlImagen = document.getElementById("urlImagen");
const agregarImagen = document.getElementById("agregarImagen");
const galeria = document.getElementById("contenedorGaleria");


agregarImagen.addEventListener("click", function() {

    /* value obtiene el contenido escrito en el input.
    trim elimina los espacios innecesarios. */

    const url = urlImagen.value.trim();

    /* Verificamos que el usuario escriba
    una dirección web válida. */

    if (url === "" || !urlImagen.checkValidity() ||
        !/^https?:\/\//i.test(url)) {

        alert("Escribe una URL válida.");
        return;

    }

    /* Creamos un nuevo elemento de imagen. */

    const imagen = document.createElement("img");

    imagen.alt = "Imagen de mi galería";

    /* Agregamos los estilos de CSS y Bootstrap. */

    imagen.classList.add("imagen-galeria", "shadow-sm");

    /* Creamos una columna para nuestra rejilla. */

    const columna = document.createElement("div");

    columna.classList.add("col");

    /* Agregamos la imagen dentro de la columna. */

    columna.appendChild(imagen);

    /* Agregamos la columna a nuestra galería. */

    galeria.appendChild(columna);

    /* Si la imagen no carga, eliminamos su columna
    y mostramos un mensaje al usuario. */

    imagen.addEventListener("error", function() {

        columna.remove();

        alert("No se pudo cargar la imagen.");

    });

    /* src indica la dirección de nuestra imagen. */

    imagen.src = url;

    /* Limpiamos el campo para agregar otra imagen. */

    urlImagen.value = "";

});

/* =========== LISTA INTERACTIVA DE PENDIENTES =========== */

/* Chicos, seleccionamos los elementos
que vamos a manipular desde JavaScript. */

const nuevaTarea = document.getElementById("nuevaTarea");
const agregarTarea = document.getElementById("agregarTarea");
const eliminarTarea = document.getElementById("eliminarTarea");
const listaTareas = document.getElementById("listaTareas");

/* Utilizamos let porque este número cambiará.
Comenzamos en 4 porque ya tenemos tres tareas. */

let numeroTarea = 4;


/* =========== AGREGAR PENDIENTE =========== */

agregarTarea.addEventListener("click", function() {

    /* Obtenemos el texto escrito por el usuario. */

    const texto = nuevaTarea.value.trim();

    /* Evitamos agregar una tarea vacía. */

    if (texto === "") {

        alert("Escribe un pendiente.");
        return;

    }

    /* Creamos un nuevo elemento li. */

    const tarea = document.createElement("li");

    tarea.textContent = texto;

    /* Asignamos un identificador único
    a cada nueva tarea. */

    tarea.id = "tarea" + numeroTarea;

    /* ++ aumenta el número en una unidad. */

    numeroTarea++;

    /* Agregamos las clases de Bootstrap. */

    tarea.classList.add(
        "list-group-item",
        "list-group-item-success"
    );

    /* Incorporamos la tarea a nuestra lista. */

    listaTareas.appendChild(tarea);

    /* Limpiamos el campo de texto. */

    nuevaTarea.value = "";

});


/* =========== ELIMINAR PENDIENTE =========== */

eliminarTarea.addEventListener("click", function() {

    /* firstElementChild selecciona el primer
    elemento que se encuentra dentro de la lista. */

    const primeraTarea = listaTareas.firstElementChild;

    /* Verificamos que todavía existan pendientes. */

    if (primeraTarea) {

        /* Eliminamos el elemento del DOM. */

        primeraTarea.remove();

    } else {

        alert("Ya no tienes pendientes.");

    }

});

/* =========== INDICACIONES PARA PERSONALIZAR SU TIENDA =========== */

/* Chicos, recuerden que cada uno está desarrollando una página
con una temática diferente, por lo tanto, deberán adaptar
este código de acuerdo con sus propios productos.

1. Modifiquen el precio del producto en la constante
   llamada precioProducto.

2. Dentro de la función agregarProducto(), cambien el nombre
   y el precio que aparecen en producto.textContent,
   de acuerdo con el producto que están vendiendo.

3. Verifiquen que los id de su HTML coincidan con los
   identificadores que estamos utilizando en JavaScript.

4. Este ejemplo permite agregar varias unidades de un mismo
   producto y calcular automáticamente el total de la compra.

5. Si su tienda tiene diferentes productos, deberán asignar
   un nombre, un precio y un identificador único a cada uno
   de ellos, así como conectar sus respectivos botones
   mediante addEventListener.

6. En caso de manejar diferentes precios, deberán adaptar
   la función actualizarCarrito(), para que sume los precios
   de cada producto agregado, en lugar de multiplicar
   la cantidad de productos por un precio fijo.

7. Recuerden que también pueden personalizar los colores,
   mensajes e iconos de acuerdo con el diseño de su página*/