
/* =====================================
   MUSEO DIGITAL - NEXO
===================================== */


/* COLECCIÓN DE OBRAS DE DEMOSTRACIÓN */

const obras = [

    // BIOSFERA

    {
        titulo: "Raíces del mañana",
        autor: "Elena Martín",
        proyecto: "biosfera",
        nombreProyecto: "BIOSFERA",
        descripcion: "Una exploración visual de la relación entre los organismos vivos y los ecosistemas.",
        imagen: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1100"
    },
    {
        titulo: "Formas orgánicas",
        autor: "Lucas Romero",
        proyecto: "biosfera",
        nombreProyecto: "BIOSFERA",
        descripcion: "Un estudio de las estructuras naturales y sus patrones de crecimiento.",
        imagen: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1100"
    },
    {
        titulo: "Materia viva",
        autor: "Irene Vidal",
        proyecto: "biosfera",
        nombreProyecto: "BIOSFERA",
        descripcion: "Una mirada a las texturas, colores y formas que construyen la naturaleza.",
        imagen: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1100"
    },
    {
        titulo: "Ecosistemas",
        autor: "Marcos Gil",
        proyecto: "biosfera",
        nombreProyecto: "BIOSFERA",
        descripcion: "Una composición inspirada en el equilibrio entre las distintas formas de vida.",
        imagen: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1100"
    },
    {
        titulo: "Jardín secreto",
        autor: "Carla Méndez",
        proyecto: "biosfera",
        nombreProyecto: "BIOSFERA",
        descripcion: "Una interpretación artística de los pequeños mundos que existen en la naturaleza.",
        imagen: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1100"
    },


    // FRECUENCIAS

    {
        titulo: "Pulso invisible",
        autor: "Clara Sánchez",
        proyecto: "frecuencias",
        nombreProyecto: "FRECUENCIAS",
        descripcion: "Una representación gráfica de los ritmos y las vibraciones que nos rodean.",
        imagen: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1100"
    },
    {
        titulo: "Ondas en movimiento",
        autor: "Daniel Torres",
        proyecto: "frecuencias",
        nombreProyecto: "FRECUENCIAS",
        descripcion: "Una composición experimental que transforma el sonido en formas visuales.",
        imagen: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1100"
    },
    {
        titulo: "Ritmo espacial",
        autor: "Sofía Martín",
        proyecto: "frecuencias",
        nombreProyecto: "FRECUENCIAS",
        descripcion: "Una exploración de las relaciones entre movimiento, luz y sonido.",
        imagen: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1100"
    },
    {
        titulo: "Resonancia",
        autor: "Hugo Pérez",
        proyecto: "frecuencias",
        nombreProyecto: "FRECUENCIAS",
        descripcion: "Una interpretación visual de las conexiones invisibles entre frecuencias.",
        imagen: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1100"
    },
    {
        titulo: "Luz sonora",
        autor: "Paula Ríos",
        proyecto: "frecuencias",
        nombreProyecto: "FRECUENCIAS",
        descripcion: "Una investigación visual sobre la relación entre luz, ritmo y percepción.",
        imagen: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1100"
    },


    // NUEVOS HORIZONTES

    {
        titulo: "Ciudades posibles",
        autor: "Marta López",
        proyecto: "horizontes",
        nombreProyecto: "NUEVOS HORIZONTES",
        descripcion: "Una propuesta sobre cómo podrían ser los espacios habitables del futuro.",
        imagen: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1100"
    },
    {
        titulo: "Arquitecturas futuras",
        autor: "Pablo García",
        proyecto: "horizontes",
        nombreProyecto: "NUEVOS HORIZONTES",
        descripcion: "Un ejercicio de imaginación sobre nuevas formas de construir y convivir.",
        imagen: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1100"
    },
    {
        titulo: "Espacios suspendidos",
        autor: "Alicia Romero",
        proyecto: "horizontes",
        nombreProyecto: "NUEVOS HORIZONTES",
        descripcion: "Una investigación visual sobre espacios, geometría y nuevas posibilidades.",
        imagen: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1100"
    },
    {
        titulo: "Un nuevo paisaje",
        autor: "Diego Navarro",
        proyecto: "horizontes",
        nombreProyecto: "NUEVOS HORIZONTES",
        descripcion: "Una visión experimental de los paisajes que podríamos habitar.",
        imagen: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1100"
    },
    {
        titulo: "Materia y espacio",
        autor: "Julia Ortega",
        proyecto: "horizontes",
        nombreProyecto: "NUEVOS HORIZONTES",
        descripcion: "Una exploración de las formas y los materiales en nuevos entornos.",
        imagen: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1100"
    },


    // OTRAS REALIDADES

    {
        titulo: "Realidad fragmentada",
        autor: "Nora Fernández",
        proyecto: "realidades",
        nombreProyecto: "OTRAS REALIDADES",
        descripcion: "Una composición digital que juega con la percepción y los límites de lo real.",
        imagen: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1100"
    },
    {
        titulo: "Universos paralelos",
        autor: "Álex Ruiz",
        proyecto: "realidades",
        nombreProyecto: "OTRAS REALIDADES",
        descripcion: "Una interpretación visual de mundos imaginarios y espacios alternativos.",
        imagen: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1100"
    },
    {
        titulo: "Entre dimensiones",
        autor: "Eva Castillo",
        proyecto: "realidades",
        nombreProyecto: "OTRAS REALIDADES",
        descripcion: "Una exploración artística de los espacios que existen entre distintas realidades.",
        imagen: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1100"
    },
    {
        titulo: "Paisajes imaginados",
        autor: "Adrián Vega",
        proyecto: "realidades",
        nombreProyecto: "OTRAS REALIDADES",
        descripcion: "Una colección de paisajes que mezclan imaginación, tecnología y naturaleza.",
        imagen: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1100"
    },
    {
        titulo: "Más allá de lo visible",
        autor: "Inés Castro",
        proyecto: "realidades",
        nombreProyecto: "OTRAS REALIDADES",
        descripcion: "Una propuesta visual que invita a imaginar otros modos de percibir el mundo.",
        imagen: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1100"
    }

];


// ELEMENTOS DEL HTML

const galeria = document.getElementById("galeriaMuseo");
const filtros = document.getElementById("filtrosMuseo");
const sinResultados = document.getElementById("sinResultados");


// MOSTRAR LAS OBRAS

function mostrarObras(listaObras) {

    galeria.innerHTML = "";

    if (listaObras.length === 0) {
        sinResultados.hidden = false;
        return;
    }

    sinResultados.hidden = true;

    listaObras.forEach((obra, indice) => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "obra-card";

        const imagenContenedor = document.createElement("div");
        imagenContenedor.className = "obra-imagen";

        const imagen = document.createElement("img");
        imagen.src = obra.imagen;
        imagen.alt = obra.titulo;
        imagen.loading = "lazy";

        const informacion = document.createElement("div");
        informacion.className = "obra-informacion";

        const proyecto = document.createElement("div");
        proyecto.className = "obra-proyecto";
        proyecto.textContent = obra.nombreProyecto;

        const titulo = document.createElement("h3");
        titulo.className = "obra-titulo";
        titulo.textContent = obra.titulo;

        const autor = document.createElement("div");
        autor.className = "obra-autor";
        autor.textContent = "Por " + obra.autor;

        const descripcion = document.createElement("p");
        descripcion.className = "obra-descripcion";
        descripcion.textContent = obra.descripcion;

        imagenContenedor.appendChild(imagen);

        informacion.appendChild(proyecto);
        informacion.appendChild(titulo);
        informacion.appendChild(autor);
        informacion.appendChild(descripcion);

        tarjeta.appendChild(imagenContenedor);
        tarjeta.appendChild(informacion);

        galeria.appendChild(tarjeta);

    });

}


// FILTROS POR PROYECTO

filtros.addEventListener("click", function(evento) {

    const boton = evento.target.closest(".filtro-museo");

    if (!boton) {
        return;
    }

    document.querySelectorAll(".filtro-museo").forEach(filtro => {
        filtro.classList.remove("activo");
    });

    boton.classList.add("activo");

    const filtroSeleccionado = boton.dataset.filtro;

    if (filtroSeleccionado === "todos") {
        mostrarObras(obras);
        return;
    }

    const obrasFiltradas = obras.filter(obra => {
        return obra.proyecto === filtroSeleccionado;
    });

    mostrarObras(obrasFiltradas);

});


// ACTUALIZAR ENLACE DE CUENTA

function actualizarCabecera() {

    const enlaceCuenta = document.getElementById("enlaceCuenta");

    if (!enlaceCuenta) {
        return;
    }

    try {

        const sesion = JSON.parse(localStorage.getItem("nexo_sesion"));
        const cuentas = JSON.parse(localStorage.getItem("nexo_cuentas")) || [];

        if (sesion && sesion.cuentaId) {

            const cuentaActual = cuentas.find(cuenta => {
                return cuenta.id === sesion.cuentaId;
            });

            if (cuentaActual) {
                enlaceCuenta.textContent = "MI PERFIL";
                enlaceCuenta.href = "perfil.html";
                return;
            }

        }

    } catch (error) {
        console.warn("No se ha podido comprobar la sesión.");
    }

    enlaceCuenta.textContent = "CREAR CUENTA";
    enlaceCuenta.href = "cuenta.html";

}


// INICIALIZACIÓN

mostrarObras(obras);
actualizarCabecera();
