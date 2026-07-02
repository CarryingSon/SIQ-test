const menuToggle = document.querySelector("[data-menu-toggle]");
const cookie = document.querySelector("[data-cookie]");
const cookieAccept = document.querySelector("[data-cookie-accept]");
const cookieSettings = document.querySelector("[data-cookie-settings]");
const floaterPanel = document.querySelector("[data-floater-panel]");
const panelClose = document.querySelector("[data-panel-close]");
const scrollTop = document.querySelector("[data-scroll-top]");

menuToggle?.addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
});

cookieAccept?.addEventListener("click", () => {
  cookie?.classList.add("is-hidden");
});

cookieSettings?.addEventListener("click", () => {
  cookieSettings.textContent = "Nujni, analitski in marketinški piškotki";
});

document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = button.dataset.panel;
    document.body.classList.add("panel-open");
    floaterPanel?.classList.add("is-open");
    document.querySelectorAll("[data-panel-content]").forEach((content) => {
      content.classList.toggle("is-active", content.dataset.panelContent === panel);
    });
  });
});

panelClose?.addEventListener("click", () => {
  document.body.classList.remove("panel-open");
  floaterPanel?.classList.remove("is-open");
});

window.addEventListener("scroll", () => {
  scrollTop?.classList.toggle("is-visible", window.scrollY > 500);
});

scrollTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
