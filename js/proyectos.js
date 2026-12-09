/* =====================================
   NEXO - FILTROS DE PROYECTOS
===================================== */

const filtros = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".proyecto-card");
const buscador = document.getElementById("buscarProyecto");
const mensajeSinResultados = document.getElementById("sinResultados");

let filtroActual = "todos";


/* =====================================
   FILTRAR PROYECTOS
===================================== */

function filtrarProyectos() {

    const textoBusqueda = buscador.value
        .toLowerCase()
        .trim();

    let proyectosVisibles = 0;

    tarjetas.forEach((tarjeta) => {

        const categorias = tarjeta.dataset.categorias
            .toLowerCase()
            .split(" ");

        const contenido = tarjeta.textContent.toLowerCase();

        const coincideCategoria =
            filtroActual === "todos" ||
            categorias.includes(filtroActual);

        const coincideBusqueda =
            contenido.includes(textoBusqueda);

        if (coincideCategoria && coincideBusqueda) {

            tarjeta.classList.remove("oculto");
            proyectosVisibles++;

        } else {

            tarjeta.classList.add("oculto");

        }

    });

    /* Mostrar mensaje si no hay resultados */

    if (proyectosVisibles === 0) {

        mensajeSinResultados.classList.add("visible");

    } else {

        mensajeSinResultados.classList.remove("visible");

    }

}


/* =====================================
   BOTONES DE FILTRO
===================================== */

filtros.forEach((boton) => {

    boton.addEventListener("click", () => {

        /* Guardar la categoría seleccionada */

        filtroActual = boton.dataset.filtro;

        /* Quitar la clase activo de todos los botones */

        filtros.forEach((filtro) => {
            filtro.classList.remove("activo");
        });

        /* Activar el botón seleccionado */

        boton.classList.add("activo");

        /* Actualizar las tarjetas */

        filtrarProyectos();

    });

});


/* =====================================
   BUSCADOR
===================================== */

buscador.addEventListener("input", () => {

    filtrarProyectos();

});


/* =====================================
   ESTADO INICIAL
===================================== */

filtrarProyectos();