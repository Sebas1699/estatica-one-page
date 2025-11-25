document.addEventListener("DOMContentLoaded", function () {
    /* --- MENÚ RESPONSIVE --- */
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu-link");

    navToggle.addEventListener("click", () => {
        navMenu.classList.toggle("nav-menu_visible");
    });

    // Cerrar menú al hacer clic en un enlace (móviles)
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("nav-menu_visible");
        });
    });

    /* --- MODAL GALERÍA DE IMÁGENES --- */
    const images = document.querySelectorAll(".galeria img");
    const modal = document.getElementById("modalImg");
    const modalImg = document.getElementById("modalImgContent");
    const closeModal = document.getElementById("closeModal");

    if (images.length > 0) {
        images.forEach(img => {
            img.addEventListener("click", () => {
                modal.classList.add("active");
                modalImg.src = img.src;
            });
        });
    }

    if (closeModal) {
        closeModal.addEventListener("click", () => {
            modal.classList.remove("active");
        });
    }

    // Cerrar modal si clicas afuera de la imagen
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("active");
            }
        });
    }
});
