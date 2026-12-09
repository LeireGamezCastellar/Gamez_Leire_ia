
/* =========================================
   COMUNIDAD - NEXO
   Publicaciones, búsqueda, respuestas y cuentas
========================================= */

const CLAVE_PUBLICACIONES = "nexo_publicaciones";
const CLAVE_NOMBRE = "nexo_nombre_usuario";
const CLAVE_CUENTAS = "nexo_cuentas";
const CLAVE_SESION = "nexo_sesion";

/* =========================================
   ELEMENTOS HTML
========================================= */

const formPublicacion = document.getElementById("formPublicacion");
const nombreAutor = document.getElementById("nombreAutor");
const tituloPublicacion = document.getElementById("tituloPublicacion");
const textoPublicacion = document.getElementById("textoPublicacion");
const categoriaPublicacion = document.getElementById("categoriaPublicacion");

const listaPublicaciones = document.getElementById("listaPublicaciones");
const buscarPublicaciones = document.getElementById("buscarPublicaciones");
const filtrosCategorias = document.getElementById("filtrosCategorias");

const contadorPublicaciones = document.getElementById("contadorPublicaciones");
const sinPublicaciones = document.getElementById("sinPublicaciones");
const mensajePublicacion = document.getElementById("mensajePublicacion");

const enlaceCuenta = document.getElementById("enlaceCuenta");

/* =========================================
   COMPROBAR CUENTA Y SESIÓN
========================================= */

function obtenerCuentaActual() {
    try {
        const sesion = JSON.parse(localStorage.getItem(CLAVE_SESION));
        const cuentas = JSON.parse(localStorage.getItem(CLAVE_CUENTAS)) || [];

        if (!sesion || !sesion.cuentaId || !Array.isArray(cuentas)) {
            return null;
        }

        return cuentas.find(cuenta =>
            String(cuenta.id) === String(sesion.cuentaId)
        ) || null;

    } catch (error) {
        console.error("No se ha podido comprobar la sesión.", error);
        return null;
    }
}

let cuentaActual = obtenerCuentaActual();

/* =========================================
   ACTUALIZAR ENLACE DE LA CABECERA
========================================= */

function actualizarCabecera() {
    if (!enlaceCuenta) return;

    cuentaActual = obtenerCuentaActual();

    if (cuentaActual) {
        enlaceCuenta.textContent = "MI PERFIL";
        enlaceCuenta.href = "perfil.html";
    } else {
        enlaceCuenta.textContent = "CREAR CUENTA";
        enlaceCuenta.href = "cuenta.html";
    }
}

/* =========================================
   OBTENER NOMBRE DEL USUARIO
========================================= */

function obtenerNombreUsuario() {
    cuentaActual = obtenerCuentaActual();

    if (!cuentaActual) {
        return "";
    }

    return cuentaActual.nombre || "";
}

/* =========================================
   PUBLICACIONES INICIALES
========================================= */

const publicacionesIniciales = [
    {
        id: 1,
        autor: "Laura M.",
        categoria: "Colaboración",
        titulo: "Busco personas para crear una revista digital experimental",
        texto: "Estoy desarrollando una idea de revista que mezcle fotografía, diseño editorial y pequeños textos sobre cultura visual. Me gustaría encontrar personas interesadas en colaborar y aportar ideas.",
        fecha: "Hace 2 horas",
        respuestas: [
            {
                autor: "Álex R.",
                texto: "Me interesa participar. Tengo algunas ideas relacionadas con fotografía y composición editorial."
            },
            {
                autor: "Marta G.",
                texto: "¡Qué buena idea! También me gustaría colaborar desde la ilustración."
            }
        ]
    },
    {
        id: 2,
        autor: "Daniel R.",
        categoria: "Pregunta",
        titulo: "¿Qué programas utilizáis para crear ilustraciones digitales?",
        texto: "Estoy empezando a experimentar con ilustración digital y me gustaría conocer qué herramientas utilizáis y cuáles recomendaríais para empezar.",
        fecha: "Hace 5 horas",
        respuestas: [
            {
                autor: "Claudia P.",
                texto: "Yo utilizo Krita para ilustración. Es una opción interesante para empezar."
            }
        ]
    },
    {
        id: 3,
        autor: "Sofía L.",
        categoria: "Inspiración",
        titulo: "Referencias visuales para proyectos sobre naturaleza",
        texto: "Estoy recopilando referencias de fotografía, arte y diseño inspirados en la naturaleza. Me interesan especialmente las texturas, las formas orgánicas y los patrones que encontramos en los ecosistemas.",
        fecha: "Ayer",
        respuestas: [
            {
                autor: "Pablo N.",
                texto: "Podrías investigar la biomímesis. Hay referencias muy interesantes de diseño inspirado en estructuras naturales."
            }
        ]
    },
    {
        id: 4,
        autor: "Marcos V.",
        categoria: "Debate",
        titulo: "¿La tecnología hace que el arte sea más accesible?",
        texto: "Las herramientas digitales permiten crear y compartir obras de formas que antes eran más difíciles. Pero también me pregunto si tanta tecnología puede hacer que perdamos otras formas de experimentar el arte. ¿Qué pensáis?",
        fecha: "Ayer",
        respuestas: []
    },
    {
        id: 5,
        autor: "Elena C.",
        categoria: "Recursos",
        titulo: "He encontrado una colección de archivos de dominio público",
        texto: "Estoy organizando recursos para proyectos visuales y he estado investigando colecciones de imágenes y documentos de dominio público. ¿Conocéis otros archivos interesantes que podamos compartir?",
        fecha: "Hace 2 días",
        respuestas: []
    }
];

/* =========================================
   INICIALIZAR PUBLICACIONES
========================================= */

function obtenerPublicaciones() {
    const datosGuardados = localStorage.getItem(CLAVE_PUBLICACIONES);

    if (datosGuardados) {
        try {
            const publicaciones = JSON.parse(datosGuardados);

            if (Array.isArray(publicaciones)) {
                return publicaciones;
            }
        } catch (error) {
            console.error("No se pudieron leer las publicaciones guardadas.", error);
        }
    }

    localStorage.setItem(
        CLAVE_PUBLICACIONES,
        JSON.stringify(publicacionesIniciales)
    );

    return [...publicacionesIniciales];
}

let publicaciones = obtenerPublicaciones();
let categoriaActiva = "Todas";

/* =========================================
   GUARDAR PUBLICACIONES
========================================= */

function guardarPublicaciones() {
    localStorage.setItem(
        CLAVE_PUBLICACIONES,
        JSON.stringify(publicaciones)
    );
}

/* =========================================
   ESCAPAR HTML
========================================= */

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caracter => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caracter];
    });
}

/* =========================================
   INICIALES DEL NOMBRE
========================================= */

function obtenerIniciales(nombre) {
    return nombre
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(palabra => palabra.charAt(0).toUpperCase())
        .join("");
}

/* =========================================
   FECHA
========================================= */

function obtenerFecha() {
    return new Date().toLocaleString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}

/* =========================================
   MOSTRAR PUBLICACIONES
========================================= */

function mostrarPublicaciones() {
    const busqueda = buscarPublicaciones.value.trim().toLowerCase();

    const publicacionesFiltradas = publicaciones.filter(publicacion => {
        const coincideCategoria =
            categoriaActiva === "Todas" ||
            publicacion.categoria === categoriaActiva;

        const contenido = (
            publicacion.autor + " " +
            publicacion.titulo + " " +
            publicacion.texto + " " +
            publicacion.categoria
        ).toLowerCase();

        const coincideBusqueda = contenido.includes(busqueda);

        return coincideCategoria && coincideBusqueda;
    });

    contadorPublicaciones.textContent =
        `${publicacionesFiltradas.length} PUBLICACIONES`;

    listaPublicaciones.innerHTML = "";

    sinPublicaciones.hidden = publicacionesFiltradas.length > 0;

    publicacionesFiltradas.forEach(publicacion => {
        const tarjeta = document.createElement("article");

        tarjeta.className = "publicacion";
        tarjeta.dataset.id = publicacion.id;

        const respuestas = Array.isArray(publicacion.respuestas)
            ? publicacion.respuestas
            : [];

        const iniciales = obtenerIniciales(publicacion.autor);

        const respuestasHTML = respuestas.map(respuesta => {
            return `
                <div class="respuesta">
                    <strong>${escaparHTML(respuesta.autor)}</strong>
                    <p>${escaparHTML(respuesta.texto)}</p>
                </div>
            `;
        }).join("");

        tarjeta.innerHTML = `
            <div class="publicacion-cabecera">

                <div class="publicacion-autor">
                    <div class="avatar-publicacion">
                        ${escaparHTML(iniciales)}
                    </div>

                    <div>
                        <strong>${escaparHTML(publicacion.autor)}</strong>
                        <small>${escaparHTML(publicacion.fecha)}</small>
                    </div>
                </div>

                <span class="etiqueta-publicacion">
                    ${escaparHTML(publicacion.categoria)}
                </span>

            </div>

            <h4>${escaparHTML(publicacion.titulo)}</h4>

            <p class="publicacion-texto">
                ${escaparHTML(publicacion.texto)}
            </p>

            <div class="publicacion-pie">

                <span class="numero-respuestas">
                    ${respuestas.length}
                    ${respuestas.length === 1 ? "RESPUESTA" : "RESPUESTAS"}
                </span>

                <button
                    class="boton-responder"
                    type="button"
                    data-accion="responder"
                    data-id="${publicacion.id}"
                >
                    RESPONDER ↗
                </button>

            </div>

            <div class="zona-respuestas" id="respuestas-${publicacion.id}">

                <div class="lista-respuestas">
                    ${respuestasHTML}
                </div>

                <form class="form-respuesta" data-id="${publicacion.id}">
                    <input
                        type="text"
                        name="texto"
                        placeholder="Escribe una respuesta..."
                        maxlength="500"
                        required
                    >

                    <button type="submit">ENVIAR ↗</button>

                    <p class="mensaje-respuesta" aria-live="polite"></p>
                </form>

            </div>
        `;

        listaPublicaciones.appendChild(tarjeta);
    });
}

/* =========================================
   MENSAJE PARA USUARIOS SIN SESIÓN
========================================= */

function mostrarAvisoInicioSesion(mensaje) {
    mensajePublicacion.textContent = mensaje;

    if (!obtenerCuentaActual()) {
        mensajePublicacion.innerHTML =
            'Para participar necesitas <a href="cuenta.html">iniciar sesión o crear una cuenta</a>.';
    }
}

/* =========================================
   CREAR UNA PUBLICACIÓN
========================================= */

formPublicacion.addEventListener("submit", function(event) {
    event.preventDefault();

    cuentaActual = obtenerCuentaActual();

    if (!cuentaActual) {
        mostrarAvisoInicioSesion(
            "Necesitas iniciar sesión para publicar."
        );
        return;
    }

    const autor = cuentaActual.nombre.trim();
    const titulo = tituloPublicacion.value.trim();
    const texto = textoPublicacion.value.trim();
    const categoria = categoriaPublicacion.value;

    if (!autor || !titulo || !texto) {
        mensajePublicacion.textContent =
            "Completa todos los campos antes de publicar.";
        return;
    }

    const nuevaPublicacion = {
        id: Date.now(),
        autor: autor,
        categoria: categoria,
        titulo: titulo,
        texto: texto,
        fecha: "Publicado el " + obtenerFecha(),
        respuestas: []
    };

    publicaciones.unshift(nuevaPublicacion);

    guardarPublicaciones();

    formPublicacion.reset();
    nombreAutor.value = autor;

    categoriaActiva = "Todas";
    buscarPublicaciones.value = "";

    actualizarFiltros();
    mostrarPublicaciones();

    mensajePublicacion.textContent =
        "Tu publicación se ha añadido correctamente.";

    document.getElementById("muro").scrollIntoView({
        behavior: "smooth"
    });
});

/* =========================================
   ABRIR Y CERRAR RESPUESTAS
========================================= */

listaPublicaciones.addEventListener("click", function(event) {
    const boton = event.target.closest('[data-accion="responder"]');

    if (!boton) {
        return;
    }

    const id = boton.dataset.id;
    const zona = document.getElementById(`respuestas-${id}`);

    if (!zona) {
        return;
    }

    zona.classList.toggle("abierta");

    boton.textContent = zona.classList.contains("abierta")
        ? "CERRAR RESPUESTAS ↑"
        : "RESPONDER ↗";
});

/* =========================================
   AÑADIR UNA RESPUESTA
========================================= */

listaPublicaciones.addEventListener("submit", function(event) {
    if (!event.target.classList.contains("form-respuesta")) {
        return;
    }

    event.preventDefault();

    cuentaActual = obtenerCuentaActual();

    const formulario = event.target;
    const mensaje = formulario.querySelector(".mensaje-respuesta");

    if (!cuentaActual) {
        mensaje.textContent = "Inicia sesión para poder responder.";
        return;
    }

    const id = Number(formulario.dataset.id);
    const autor = cuentaActual.nombre.trim();
    const texto = formulario.elements.texto.value.trim();

    if (!autor || !texto) {
        return;
    }

    const publicacion = publicaciones.find(item => item.id === id);

    if (!publicacion) {
        return;
    }

    if (!Array.isArray(publicacion.respuestas)) {
        publicacion.respuestas = [];
    }

    publicacion.respuestas.push({
        autor: autor,
        texto: texto
    });

    guardarPublicaciones();
    mostrarPublicaciones();

    const zona = document.getElementById(`respuestas-${id}`);

    if (zona) {
        zona.classList.add("abierta");

        const boton = document.querySelector(
            `[data-accion="responder"][data-id="${id}"]`
        );

        if (boton) {
            boton.textContent = "CERRAR RESPUESTAS ↑";
        }
    }
});

/* =========================================
   FILTRAR POR CATEGORÍA
========================================= */

function actualizarFiltros() {
    const botones = filtrosCategorias.querySelectorAll("button");

    botones.forEach(boton => {
        const activo = boton.dataset.categoria === categoriaActiva;

        boton.classList.toggle("filtro-activo", activo);
    });
}

filtrosCategorias.addEventListener("click", function(event) {
    const boton = event.target.closest("button[data-categoria]");

    if (!boton) {
        return;
    }

    categoriaActiva = boton.dataset.categoria;

    actualizarFiltros();
    mostrarPublicaciones();
});

/* =========================================
   FILTRAR DESDE LA COLUMNA LATERAL
========================================= */

document.querySelectorAll("[data-categoria-lateral]").forEach(boton => {
    boton.addEventListener("click", function() {
        categoriaActiva = boton.dataset.categoriaLateral;

        actualizarFiltros();
        mostrarPublicaciones();

        document.getElementById("muro").scrollIntoView({
            behavior: "smooth"
        });
    });
});

/* =========================================
   BUSCADOR
========================================= */

buscarPublicaciones.addEventListener("input", function() {
    mostrarPublicaciones();
});

/* =========================================
   INICIAR PÁGINA
========================================= */

function iniciarComunidad() {
    actualizarCabecera();

    cuentaActual = obtenerCuentaActual();

    if (cuentaActual) {
        nombreAutor.value = cuentaActual.nombre;
        nombreAutor.placeholder = "";
    } else {
        nombreAutor.value = "";
        nombreAutor.placeholder = "Inicia sesión para publicar";
    }

    mostrarPublicaciones();
}

iniciarComunidad();
