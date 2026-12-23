(function () {
  const contacts = Object.assign(
    { phone: "+79602122299", whatsapp: "79602122299", telegram: "", max: "" },
    window.SITE_CONTACTS || {}
  );
  const phone = (contacts.phone || "").replace(/[^+\d]/g, "");
  const whatsapp = (contacts.whatsapp || "").replace(/\D/g, "");
  const telegram = (contacts.telegram || "").replace(/^@/, "").trim();
  const max = (contacts.max || "").trim();

  document.querySelectorAll('[data-contact="phone"]').forEach((link) => {
    if (phone) {
      link.href = `tel:${phone}`;
      link.hidden = false;
    }
  });
  document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => {
    if (whatsapp) {
      link.href = `https://wa.me/${whatsapp}`;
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

  document.querySelectorAll('[data-contact="max"]').forEach((link) => {
    if (max) {
      link.href = max;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
    }
  });

  const setup = document.getElementById("contact-setup");
  if (setup && (phone || whatsapp || telegram || max)) setup.hidden = true;

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
