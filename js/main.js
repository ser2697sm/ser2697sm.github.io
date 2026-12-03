const anio = document.getElementById("anio");
anio.textContent= new Date().getFullYear();

// ===== Menú móvil =====
const botonMenu = document.querySelector(".boton-menu");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", abierto);
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    botonMenu.textContent = abierto ? "✕" : "☰";
});

menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click",() => {
        menu.classList.remove("abierto");
        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");
        botonMenu.textContent = "☰";
    })
})