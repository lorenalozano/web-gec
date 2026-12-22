// Comportamiento en el navegador: menú en móvil y filtro de publicaciones por año.
(function () {
  const boton = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  if (boton && nav) {
    boton.addEventListener("click", () => {
      const abierto = nav.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto);
    });
  }

  const filtros = document.querySelector(".filtros");
  if (filtros) {
    filtros.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      filtros.querySelectorAll("button").forEach((x) => {
        x.classList.toggle("activo", x === b);
        x.setAttribute("aria-pressed", x === b);
      });
      const anio = b.dataset.anio;
      document.querySelectorAll("#pubs li").forEach((li) => { li.hidden = Boolean(anio) && li.dataset.anio !== anio; });
    });
  }
})();
