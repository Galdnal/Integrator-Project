const menu = document.querySelector(".menu-toggle");
if (menu) {
  const nav = menu.closest("nav");
  nav.classList.add("interativo");
  menu.addEventListener("click", () => {
    menu.setAttribute(
      "aria-expanded",
      String(menu.getAttribute("aria-expanded") !== "true"),
    );
  });
  nav.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menu.getAttribute("aria-expanded") === "true"
    ) {
      menu.setAttribute("aria-expanded", "false");
      menu.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target))
      menu.setAttribute("aria-expanded", "false");
  });
}
const filtro = document.querySelector("#regiao");
if (filtro) {
  filtro.closest("label").hidden = false;
  const aplicar = () => {
    for (const item of document.querySelectorAll("[data-regiao]")) {
      item.hidden = Boolean(
        filtro.value && item.dataset.regiao !== filtro.value,
      );
    }
  };
  filtro.addEventListener("change", aplicar);
  aplicar();
}

const fotoInuit = document.querySelector("[data-inuit-photo]");
if (fotoInuit) {
  function mostrarGravura() {
    fotoInuit.alt =
      "Gravura de uma família Inuit em um acampamento na Groenlândia";
    fotoInuit.src = "../src/inuit_family.jpeg";
  }
  fotoInuit.addEventListener("error", mostrarGravura, { once: true });
  if (fotoInuit.complete && !fotoInuit.naturalWidth) mostrarGravura();
}
