
/* =========================================
   PERFIL - NEXO
   Gestión del perfil personal
========================================= */

const CLAVE_CUENTAS = "nexo_cuentas";
const CLAVE_SESION = "nexo_sesion";
const CLAVE_PUBLICACIONES = "nexo_publicaciones";
const CLAVE_NOMBRE = "nexo_nombre_usuario";

const perfilNombre = document.getElementById("perfilNombre");
const perfilEmail = document.getElementById("perfilEmail");
const perfilBiografia = document.getElementById("perfilBiografia");
const perfilAvatar = document.getElementById("perfilAvatar");
const perfilFecha = document.getElementById("perfilFecha");

const formPerfil = document.getElementById("formPerfil");
const mensajePerfil = document.getElementById("mensajePerfil");

const editarNombre = document.getElementById("editarNombre");
const editarBiografia = document.getElementById("editarBiografia");
const editarDisciplinas = document.getElementById("editarDisciplinas");
const editarIntereses = document.getElementById("editarIntereses");

const listaDisciplinas = document.getElementById("listaDisciplinas");
const listaIntereses = document.getElementById("listaIntereses");

const misPublicaciones = document.getElementById("misPublicaciones");
const sinPublicacionesPerfil = document.getElementById("sinPublicacionesPerfil");


/* =========================================
   COMPROBAR SESIÓN
========================================= */

function obtenerSesion() {

    try {
        return JSON.parse(localStorage.getItem(CLAVE_SESION));
    } catch (error) {
        return null;
    }

}

const sesion = obtenerSesion();

if (!sesion || !sesion.cuentaId) {

    window.location.href = "cuenta.html";

}


/* =========================================
   CARGAR CUENTAS
========================================= */

function obtenerCuentas() {

    try {

        const cuentas = JSON.parse(
            localStorage.getItem(CLAVE_CUENTAS)
        );

        return Array.isArray(cuentas) ? cuentas : [];

    } catch (error) {

        return [];

    }

}

let cuentas = obtenerCuentas();

let cuentaActual = cuentas.find(
    cuenta => cuenta.id === sesion.cuentaId
);

if (!cuentaActual) {

    localStorage.removeItem(CLAVE_SESION);

    window.location.href = "cuenta.html";

}


/* =========================================
   GUARDAR CUENTAS
========================================= */

function guardarCuentas() {

    localStorage.setItem(
        CLAVE_CUENTAS,
        JSON.stringify(cuentas)
    );

}


/* =========================================
   ESCAPAR TEXTO HTML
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
   INICIALES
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
   MOSTRAR PERFIL
========================================= */

function mostrarPerfil() {

    perfilNombre.textContent = cuentaActual.nombre;

    perfilEmail.textContent = cuentaActual.email;

    perfilAvatar.textContent = obtenerIniciales(cuentaActual.nombre);

    perfilBiografia.textContent =
        cuentaActual.biografia ||
        "Todavía no has añadido una biografía.";

    perfilFecha.textContent =
        "MIEMBRO DE NEXO DESDE " + cuentaActual.fechaRegistro;

    editarNombre.value = cuentaActual.nombre;

    editarBiografia.value = cuentaActual.biografia || "";

    editarDisciplinas.value =
        (cuentaActual.disciplinas || []).join(", ");

    editarIntereses.value =
        (cuentaActual.intereses || []).join(", ");

    mostrarEtiquetas(
        listaDisciplinas,
        cuentaActual.disciplinas || []
    );

    mostrarEtiquetas(
        listaIntereses,
        cuentaActual.intereses || []
    );

    document.getElementById("totalDisciplinas").textContent =
        (cuentaActual.disciplinas || []).length;

    document.getElementById("totalIntereses").textContent =
        (cuentaActual.intereses || []).length;

    mostrarMisPublicaciones();

}


/* =========================================
   MOSTRAR ETIQUETAS
========================================= */

function mostrarEtiquetas(contenedor, elementos) {

    contenedor.innerHTML = "";

    if (!elementos.length) {

        contenedor.textContent = "Todavía no has añadido nada.";

        return;

    }

    elementos.forEach(elemento => {

        const etiqueta = document.createElement("span");

        etiqueta.className = "etiqueta-perfil";

        etiqueta.textContent = elemento;

        contenedor.appendChild(etiqueta);

    });

}


/* =========================================
   EDITAR PERFIL
========================================= */

formPerfil.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombreAnterior = cuentaActual.nombre;

    const nuevoNombre = editarNombre.value.trim();

    const nuevaBiografia = editarBiografia.value.trim();

    const nuevasDisciplinas = editarDisciplinas.value
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    const nuevosIntereses = editarIntereses.value
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    if (!nuevoNombre) {

        mensajePerfil.textContent = "El nombre no puede estar vacío.";

        return;

    }

    cuentaActual.nombre = nuevoNombre;

    cuentaActual.biografia = nuevaBiografia;

    cuentaActual.disciplinas = nuevasDisciplinas;

    cuentaActual.intereses = nuevosIntereses;

    guardarCuentas();

    /* Actualizar el nombre guardado para la comunidad */

    localStorage.setItem(
        CLAVE_NOMBRE,
        nuevoNombre
    );

    /* Actualizar el nombre en publicaciones anteriores */

    actualizarNombrePublicaciones(nombreAnterior, nuevoNombre);

    mostrarPerfil();

    mensajePerfil.textContent = "Tu perfil se ha actualizado correctamente.";

});


/* =========================================
   ACTUALIZAR NOMBRE EN PUBLICACIONES
========================================= */

function actualizarNombrePublicaciones(nombreAnterior, nuevoNombre) {

    try {

        const publicaciones = JSON.parse(
            localStorage.getItem(CLAVE_PUBLICACIONES)
        ) || [];

        publicaciones.forEach(publicacion => {

            if (publicacion.autor === nombreAnterior) {

                publicacion.autor = nuevoNombre;

            }

            if (Array.isArray(publicacion.respuestas)) {

                publicacion.respuestas.forEach(respuesta => {

                    if (respuesta.autor === nombreAnterior) {

                        respuesta.autor = nuevoNombre;

                    }

                });

            }

        });

        localStorage.setItem(
            CLAVE_PUBLICACIONES,
            JSON.stringify(publicaciones)
        );

    } catch (error) {

        console.error("No se pudieron actualizar las publicaciones.", error);

    }

}


/* =========================================
   MOSTRAR PUBLICACIONES DEL USUARIO
========================================= */

function mostrarMisPublicaciones() {

    let publicaciones = [];

    try {

        publicaciones = JSON.parse(
            localStorage.getItem(CLAVE_PUBLICACIONES)
        ) || [];

    } catch (error) {

        publicaciones = [];

    }

    const publicacionesUsuario = publicaciones.filter(
        publicacion => publicacion.autor === cuentaActual.nombre
    );

    misPublicaciones.innerHTML = "";

    document.getElementById("totalPublicaciones").textContent =
        publicacionesUsuario.length;

    sinPublicacionesPerfil.style.display =
        publicacionesUsuario.length ? "none" : "block";

    publicacionesUsuario.forEach(publicacion => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta-perfil-publicacion";

        const numeroRespuestas = Array.isArray(publicacion.respuestas)
            ? publicacion.respuestas.length
            : 0;

        tarjeta.innerHTML = `

            <span>${escaparHTML(publicacion.categoria)}</span>

            <h3>${escaparHTML(publicacion.titulo)}</h3>

            <p>${escaparHTML(publicacion.texto)}</p>

            <small>
                ${numeroRespuestas}
                ${numeroRespuestas === 1 ? "respuesta" : "respuestas"}
                · ${escaparHTML(publicacion.fecha)}
            </small>

        `;

        misPublicaciones.appendChild(tarjeta);

    });

}


/* =========================================
   CERRAR SESIÓN
========================================= */

document.getElementById("cerrarSesion").addEventListener(
    "click",
    function() {

        localStorage.removeItem(CLAVE_SESION);

        localStorage.removeItem(CLAVE_NOMBRE);

        window.location.href = "cuenta.html";

    }
);


/* =========================================
   INICIAR PERFIL
========================================= */

mostrarPerfil();
