/* ==================================================
   LOS HERMANOS MUGNAÑA
   Funciones de interacción del sitio
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");
    const yearElement = document.querySelector("#current-year");

    // Actualiza automáticamente el año del pie de página.
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Abre y cierra el menú en celulares.
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            const menuIsOpen = navigation.classList.toggle("is-open");

            menuButton.setAttribute("aria-expanded", menuIsOpen);
            menuButton.setAttribute(
                "aria-label",
                menuIsOpen ? "Cerrar menú" : "Abrir menú"
            );
        });

        // Cierra el menú después de elegir una sección.
        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("is-open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Abrir menú");
            });
        });
    }
});
