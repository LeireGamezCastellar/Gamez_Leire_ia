
/* =========================================
   CUENTA - NEXO
   Registro e inicio de sesión
========================================= */

const CLAVE_CUENTAS = "nexo_cuentas";
const CLAVE_SESION = "nexo_sesion";
const CLAVE_NOMBRE = "nexo_nombre_usuario";

const formRegistro = document.getElementById("formRegistro");
const formLogin = document.getElementById("formLogin");

const mensajeRegistro = document.getElementById("mensajeRegistro");
const mensajeLogin = document.getElementById("mensajeLogin");

const pestañas = document.querySelectorAll(".cuenta-tab");
const formularios = document.querySelectorAll(".form-cuenta");


/* =========================================
   OBTENER CUENTAS
========================================= */

function obtenerCuentas() {

    try {
        const guardadas = JSON.parse(
            localStorage.getItem(CLAVE_CUENTAS)
        );

        return Array.isArray(guardadas) ? guardadas : [];

    } catch (error) {
        return [];
    }

}


/* =========================================
   GUARDAR CUENTAS
========================================= */

function guardarCuentas(cuentas) {

    localStorage.setItem(
        CLAVE_CUENTAS,
        JSON.stringify(cuentas)
    );

}


/* =========================================
   CAMBIAR ENTRE REGISTRO E INICIO
========================================= */

function mostrarFormulario(nombre) {

    pestañas.forEach(pestaña => {

        pestaña.classList.toggle(
            "activa",
            pestaña.dataset.formulario === nombre
        );

    });

    formularios.forEach(formulario => {

        formulario.classList.toggle(
            "activo",
            formulario.id === (
                nombre === "registro"
                    ? "formRegistro"
                    : "formLogin"
            )
        );

    });

    mensajeRegistro.textContent = "";
    mensajeLogin.textContent = "";

    mensajeRegistro.classList.remove("error");
    mensajeLogin.classList.remove("error");

}

pestañas.forEach(pestaña => {

    pestaña.addEventListener("click", function() {

        mostrarFormulario(pestaña.dataset.formulario);

    });

});


document.querySelector("[data-ir-login]").addEventListener(
    "click",
    function() {
        mostrarFormulario("login");
    }
);


document.querySelector("[data-ir-registro]").addEventListener(
    "click",
    function() {
        mostrarFormulario("registro");
    }
);


/* =========================================
   MOSTRAR MENSAJES
========================================= */

function mostrarMensaje(elemento, texto, esError = false) {

    elemento.textContent = texto;

    elemento.classList.toggle("error", esError);

}


/* =========================================
   REGISTRO
========================================= */

formRegistro.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("registroNombre")
        .value.trim();

    const email = document.getElementById("registroEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("registroPassword")
        .value;

    const password2 = document.getElementById("registroPassword2")
        .value;

    if (!nombre || !email || !password || !password2) {

        mostrarMensaje(
            mensajeRegistro,
            "Completa todos los campos.",
            true
        );

        return;
    }

    if (password.length < 6) {

        mostrarMensaje(
            mensajeRegistro,
            "La contraseña debe tener al menos 6 caracteres.",
            true
        );

        return;
    }

    if (password !== password2) {

        mostrarMensaje(
            mensajeRegistro,
            "Las contraseñas no coinciden.",
            true
        );

        return;
    }

    const cuentas = obtenerCuentas();

    const correoExiste = cuentas.some(
        cuenta => cuenta.email === email
    );

    if (correoExiste) {

        mostrarMensaje(
            mensajeRegistro,
            "Ya existe una cuenta con ese correo electrónico.",
            true
        );

        return;
    }

    const nuevaCuenta = {

        id: Date.now(),

        nombre: nombre,

        email: email,

        password: password,

        biografia: "",

        disciplinas: [],

        intereses: [],

        fechaRegistro: new Date().toLocaleDateString("es-ES")

    };

    cuentas.push(nuevaCuenta);

    guardarCuentas(cuentas);

    iniciarSesion(nuevaCuenta);

});


/* =========================================
   INICIAR SESIÓN
========================================= */

function iniciarSesion(cuenta) {

    const sesion = {
        cuentaId: cuenta.id
    };

    localStorage.setItem(
        CLAVE_SESION,
        JSON.stringify(sesion)
    );

    localStorage.setItem(
        CLAVE_NOMBRE,
        cuenta.nombre
    );

    window.location.href = "perfil.html";

}


/* =========================================
   LOGIN
========================================= */

formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword")
        .value;

    const cuentas = obtenerCuentas();

    const cuenta = cuentas.find(item => {

        return item.email === email &&
               item.password === password;

    });

    if (!cuenta) {

        mostrarMensaje(
            mensajeLogin,
            "El correo o la contraseña no son correctos.",
            true
        );

        return;
    }

    iniciarSesion(cuenta);

});
