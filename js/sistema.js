
/* =========================================
   NEXO — SISTEMA SOLAR INTERACTIVO
   Universo ampliado
========================================= */

const canvas = document.getElementById("sistemaSolar");
const contenedor = document.querySelector(".escena-contenedor");
const ctx = canvas.getContext("2d");

/* =========================================
   CONFIGURACIÓN
========================================= */

let ancho = 0;
let alto = 0;
let centroX = 0;
let centroY = 0;

let rotacionY = -0.35;
let rotacionX = 0.65;

// Tamaño inicial ampliado
let zoom = 1.2;

let arrastrando = false;
let movimientoReal = false;
let inicioX = 0;
let inicioY = 0;

let planetaHover = null;
let ultimoTiempo = 0;

/* =========================================
   PLANETAS
========================================= */

const planetas = [
    {
        nombre: "DESCUBRIR",
        pagina: "descubrir.html",
        radio: 105,
        tamano: 12,
        color: "#b1c9b8",
        brillo: "#789985",
        sombra: "#263d30",
        velocidad: 0.45,
        angulo: 0.5
    },
    {
        nombre: "PROYECTOS",
        pagina: "proyectos.html",
        radio: 165,
        tamano: 19,
        color: "#a7b9aa",
        brillo: "#6d8976",
        sombra: "#25392d",
        velocidad: 0.29,
        angulo: 2.4
    },
    {
        nombre: "COMUNIDAD",
        pagina: "comunidad.html",
        radio: 230,
        tamano: 25,
        color: "#b8c8bd",
        brillo: "#829b89",
        sombra: "#293d32",
        velocidad: 0.19,
        angulo: 4.1
    },
    {
        nombre: "MUSEO DIGITAL",
        pagina: "museo.html",
        radio: 300,
        tamano: 16,
        color: "#c0c9bd",
        brillo: "#899888",
        sombra: "#354238",
        velocidad: 0.13,
        angulo: 5.2
    }
];

/* =========================================
   ESTRELLAS
========================================= */

const estrellas = [];

for (let i = 0; i < 130; i++) {
    estrellas.push({
        x: Math.random(),
        y: Math.random(),
        tamano: Math.random() * 1.1 + 0.2,
        opacidad: Math.random() * 0.25 + 0.05
    });
}

/* =========================================
   AJUSTAR CANVAS
========================================= */

function ajustarCanvas() {
    const rect = contenedor.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    ancho = rect.width;
    alto = rect.height;

    canvas.width = ancho * pixelRatio;
    canvas.height = alto * pixelRatio;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    centroX = ancho / 2;
    centroY = alto / 2;
}

window.addEventListener("resize", ajustarCanvas);
ajustarCanvas();

/* =========================================
   PROYECCIÓN 3D
========================================= */

function proyectar(x, y, z) {
    const x1 =
        x * Math.cos(rotacionY) -
        z * Math.sin(rotacionY);

    const z1 =
        x * Math.sin(rotacionY) +
        z * Math.cos(rotacionY);

    const y2 =
        y * Math.cos(rotacionX) -
        z1 * Math.sin(rotacionX);

    const z2 =
        y * Math.sin(rotacionX) +
        z1 * Math.cos(rotacionX);

    const perspectiva = 900 / (900 + z2);
    const escala = zoom * perspectiva;

    return {
        x: centroX + x1 * escala,
        y: centroY + y2 * escala,
        z: z2,
        escala: escala
    };
}

/* =========================================
   FONDO DE ESTRELLAS
========================================= */

function dibujarEstrellas() {
    estrellas.forEach(estrella => {
        const x = estrella.x * ancho;
        const y = estrella.y * alto;

        ctx.beginPath();
        ctx.arc(x, y, estrella.tamano, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(190, 215, 198, ${estrella.opacidad})`;
        ctx.fill();
    });
}

/* =========================================
   DIBUJAR ÓRBITAS
========================================= */

function dibujarOrbitas() {
    planetas.forEach(planeta => {
        ctx.beginPath();

        const segmentos = 220;

        for (let i = 0; i <= segmentos; i++) {
            const angulo = (i / segmentos) * Math.PI * 2;

            const x = Math.cos(angulo) * planeta.radio;
            const z = Math.sin(angulo) * planeta.radio * 0.78;

            const punto = proyectar(x, 0, z);

            if (i === 0) {
                ctx.moveTo(punto.x, punto.y);
            } else {
                ctx.lineTo(punto.x, punto.y);
            }
        }

        ctx.closePath();

        ctx.strokeStyle = "rgba(151, 185, 160, 0.16)";
        ctx.lineWidth = 0.8;
        ctx.setLineDash([]);

        ctx.stroke();
    });
}

/* =========================================
   DIBUJAR SOL
========================================= */

function dibujarSol() {
    const punto = proyectar(0, 0, 0);
    const tamano = 36 * punto.escala;

    const halo = ctx.createRadialGradient(
        punto.x,
        punto.y,
        tamano * 0.3,
        punto.x,
        punto.y,
        tamano * 3
    );

    halo.addColorStop(0, "rgba(183, 220, 193, 0.20)");
    halo.addColorStop(0.35, "rgba(117, 172, 132, 0.08)");
    halo.addColorStop(1, "rgba(117, 172, 132, 0)");

    ctx.beginPath();
    ctx.arc(punto.x, punto.y, tamano * 3, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();

    const luz = ctx.createRadialGradient(
        punto.x - tamano * 0.3,
        punto.y - tamano * 0.3,
        1,
        punto.x,
        punto.y,
        tamano
    );

    luz.addColorStop(0, "#e1eee3");
    luz.addColorStop(0.35, "#b8d2bd");
    luz.addColorStop(0.75, "#789c81");
    luz.addColorStop(1, "#304d38");

    ctx.beginPath();
    ctx.arc(punto.x, punto.y, tamano, 0, Math.PI * 2);

    ctx.fillStyle = luz;
    ctx.fill();

    ctx.strokeStyle = "rgba(210, 230, 214, 0.5)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Nombre NEXO

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 11px Arial";
    ctx.fillStyle = "#10251a";

    ctx.fillText("NEXO", punto.x, punto.y);
}

/* =========================================
   POSICIÓN DE LOS PLANETAS
========================================= */

function obtenerPosicion(planeta) {
    const x = Math.cos(planeta.angulo) * planeta.radio;

    const z =
        Math.sin(planeta.angulo) *
        planeta.radio *
        0.78;

    return proyectar(x, 0, z);
}

/* =========================================
   DIBUJAR PLANETAS
========================================= */

function dibujarPlaneta(planeta) {
    const punto = obtenerPosicion(planeta);

    const tamano = Math.max(
        4,
        planeta.tamano * punto.escala
    );

    planeta.posicionPantalla = punto;

    // Halo discreto

    const halo = ctx.createRadialGradient(
        punto.x,
        punto.y,
        tamano * 0.5,
        punto.x,
        punto.y,
        tamano * 2.3
    );

    halo.addColorStop(0, planeta.brillo + "35");
    halo.addColorStop(1, planeta.brillo + "00");

    ctx.beginPath();
    ctx.arc(
        punto.x,
        punto.y,
        tamano * 2.3,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = halo;
    ctx.fill();

    // Superficie con volumen

    const superficie = ctx.createRadialGradient(
        punto.x - tamano * 0.35,
        punto.y - tamano * 0.4,
        tamano * 0.05,
        punto.x,
        punto.y,
        tamano
    );

    superficie.addColorStop(0, "#dce8dd");
    superficie.addColorStop(0.18, planeta.color);
    superficie.addColorStop(0.58, planeta.brillo);
    superficie.addColorStop(1, planeta.sombra);

    ctx.beginPath();
    ctx.arc(
        punto.x,
        punto.y,
        tamano,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = superficie;
    ctx.fill();

    ctx.strokeStyle = "rgba(220, 235, 222, 0.35)";
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // Textura sutil

    ctx.save();

    ctx.beginPath();
    ctx.arc(
        punto.x,
        punto.y,
        tamano * 0.96,
        0,
        Math.PI * 2
    );

    ctx.clip();

    ctx.strokeStyle = "rgba(225, 238, 226, 0.12)";
    ctx.lineWidth = Math.max(0.5, tamano * 0.07);

    ctx.beginPath();
    ctx.ellipse(
        punto.x - tamano * 0.15,
        punto.y + tamano * 0.1,
        tamano * 0.75,
        tamano * 0.2,
        -0.35,
        0,
        Math.PI * 2
    );

    ctx.stroke();
    ctx.restore();

    // Anillo de Comunidad

    if (planeta.nombre === "COMUNIDAD") {
        ctx.beginPath();

        ctx.ellipse(
            punto.x,
            punto.y,
            tamano * 1.65,
            tamano * 0.48,
            -0.25,
            0,
            Math.PI * 2
        );

        ctx.strokeStyle = "rgba(177, 201, 181, 0.42)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
    }

    // Etiqueta al pasar el cursor

    if (planetaHover === planeta) {
        ctx.font = "10px Arial";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";

        const textoX = punto.x + tamano + 14;
        const textoY = punto.y;
        const anchoTexto = ctx.measureText(planeta.nombre).width;

        ctx.fillStyle = "rgba(5, 12, 8, 0.95)";
        ctx.fillRect(
            textoX - 7,
            textoY - 13,
            anchoTexto + 18,
            26
        );

        ctx.strokeStyle = "rgba(164, 200, 174, 0.5)";
        ctx.lineWidth = 0.7;

        ctx.strokeRect(
            textoX - 7,
            textoY - 13,
            anchoTexto + 18,
            26
        );

        ctx.fillStyle = "#c2d8c6";
        ctx.fillText(
            planeta.nombre,
            textoX + 2,
            textoY
        );
    }
}

/* =========================================
   DETECTAR PLANETA CON EL RATÓN
========================================= */

function detectarPlaneta(x, y) {
    let encontrado = null;

    const lista = [...planetas].sort((a, b) => {
        return b.posicionPantalla.z - a.posicionPantalla.z;
    });

    for (const planeta of lista) {
        const punto = planeta.posicionPantalla;

        if (!punto) continue;

        const distancia = Math.hypot(
            x - punto.x,
            y - punto.y
        );

        const radioDeteccion =
            planeta.tamano * punto.escala + 12;

        if (distancia < radioDeteccion) {
            encontrado = planeta;
            break;
        }
    }

    return encontrado;
}

/* =========================================
   INTERACCIÓN DEL RATÓN
========================================= */

canvas.addEventListener("pointerdown", evento => {
    arrastrando = true;
    movimientoReal = false;

    inicioX = evento.clientX;
    inicioY = evento.clientY;

    canvas.setPointerCapture(evento.pointerId);
});

canvas.addEventListener("pointermove", evento => {
    const rect = canvas.getBoundingClientRect();

    const x = evento.clientX - rect.left;
    const y = evento.clientY - rect.top;

    if (arrastrando) {
        const movimientoX = evento.clientX - inicioX;
        const movimientoY = evento.clientY - inicioY;

        if (Math.abs(movimientoX) + Math.abs(movimientoY) > 3) {
            movimientoReal = true;
        }

        rotacionY += movimientoX * 0.006;
        rotacionX += movimientoY * 0.006;

        rotacionX = Math.max(
            0.12,
            Math.min(1.35, rotacionX)
        );

        inicioX = evento.clientX;
        inicioY = evento.clientY;
    } else {
        planetaHover = detectarPlaneta(x, y);

        canvas.style.cursor =
            planetaHover ? "pointer" : "grab";
    }
});

canvas.addEventListener("pointerup", () => {
    arrastrando = false;
});

canvas.addEventListener("pointercancel", () => {
    arrastrando = false;
});

canvas.addEventListener("pointerleave", () => {
    if (!arrastrando) {
        planetaHover = null;
        canvas.style.cursor = "grab";
    }
});

/* =========================================
   CLIC EN PLANETAS
========================================= */

canvas.addEventListener("click", evento => {
    if (movimientoReal) {
        movimientoReal = false;
        return;
    }

    const rect = canvas.getBoundingClientRect();

    const x = evento.clientX - rect.left;
    const y = evento.clientY - rect.top;

    const planeta = detectarPlaneta(x, y);

    if (planeta) {
        window.location.href = planeta.pagina;
    }
});

/* =========================================
   ANIMACIÓN PRINCIPAL
========================================= */

function animar(tiempo) {
    requestAnimationFrame(animar);

    const delta = ultimoTiempo
        ? Math.min((tiempo - ultimoTiempo) / 1000, 0.05)
        : 0;

    ultimoTiempo = tiempo;

    ctx.clearRect(0, 0, ancho, alto);

    dibujarEstrellas();
    dibujarOrbitas();

    planetas.forEach(planeta => {
        planeta.angulo += planeta.velocidad * delta;
    });

    const ordenados = [...planetas].sort((a, b) => {
        return obtenerPosicion(b).z - obtenerPosicion(a).z;
    });

    dibujarSol();

    ordenados.forEach(planeta => {
        dibujarPlaneta(planeta);
    });
}

requestAnimationFrame(animar);
