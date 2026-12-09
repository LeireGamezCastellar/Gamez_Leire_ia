
/* =====================================
   NEXO - BUSCADOR DE DESCUBRIR
===================================== */

const buscador = document.getElementById("buscador-proyectos");
const proyectos = document.querySelectorAll(".proyecto-card");
const sinResultados = document.getElementById("sin-resultados");

buscador.addEventListener("input", function () {

    const busqueda = buscador.value.toLowerCase().trim();
    let encontrados = 0;

    proyectos.forEach(function (proyecto) {

        const contenido = proyecto.textContent.toLowerCase();

        if (contenido.includes(busqueda)) {
            proyecto.style.display = "block";
            encontrados++;
        } else {
            proyecto.style.display = "none";
        }

    });

    sinResultados.style.display =
        encontrados === 0 ? "block" : "none";

});
