(function () {
  // Номер прописан здесь и в config.js: если config.js не загрузится, контакты всё равно появятся.
  const contacts = Object.assign({
    phone: "+79602122299",
    whatsapp: "79602122299",
    telegram: ""
  }, window.SITE_CONTACTS || {});
  const phone = (contacts.phone || "").replace(/[^+\d]/g, "");
  const whatsapp = (contacts.whatsapp || "").replace(/\D/g, "");
  const telegram = (contacts.telegram || "").replace(/^@/, "").trim();

  document.querySelectorAll('[data-contact="phone"]').forEach((link) => {
    if (phone) {
      link.href = `tel:${phone}`;
      link.hidden = false;
    }
  });
  document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => {
    if (whatsapp) {
      link.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Здравствуйте, Александр! Пишу с сайта vorota-karelia.ru")}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
    }
  });
  document.querySelectorAll('[data-contact="telegram"]').forEach((link) => {
    if (telegram) {
      link.href = `https://t.me/${encodeURIComponent(telegram)}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
    }
  });

  const setup = document.getElementById("contact-setup");
  if (setup && (phone || whatsapp || telegram)) setup.hidden = true;

  document.querySelectorAll(".work-card").forEach((card) => {
    const img = card.querySelector("img");
    if (!img) return;
    img.addEventListener("load", () => card.classList.add("has-image"));
    img.addEventListener("error", () => card.classList.remove("has-image"));
    if (img.complete && img.naturalWidth > 0) card.classList.add("has-image");
  });


  // Clickable mini demonstrations in the hero: no real equipment is controlled.
  document.querySelectorAll("[data-machine-toggle]").forEach((button) => {
    const type = button.dataset.machineToggle;
    const isGarage = type === "garage";
    const objectName = isGarage ? "гаражные ворота" : "стрелу шлагбаума";
    const label = button.querySelector("[data-toggle-label]");

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(isOpen));
      button.classList.toggle("is-open", isOpen);
      button.setAttribute(
        "aria-label",
        `${isOpen ? "Закрыть" : (isGarage ? "Открыть" : "Поднять")} ${objectName}`
      );
      if (label) {
        label.textContent = isOpen
          ? (isGarage ? "Открыто · нажмите, чтобы закрыть" : "Открыт · нажмите, чтобы закрыть")
          : "Нажмите — открыть";
      }
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
