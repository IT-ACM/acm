/* ==========================================================================
   ORQUESTADOR PRINCIPAL DEL SITIO
   Inicializa navegación, renderizado dinámico, año automático y animaciones.
   ========================================================================== */

window.IFT_MAIN = (function () {
  "use strict";

  let observer = null;

  function hydrateBrandAndFooter() {
    const cfg = window.IFT_CONFIG;
    if (!cfg) return;

    document.querySelectorAll("[data-config-nombre]").forEach(function (el) {
      el.textContent = cfg.nombreHolding;
    });
    document.querySelectorAll("[data-config-razon]").forEach(function (el) {
      el.textContent = cfg.razonSocial;
    });
    document.querySelectorAll("[data-config-ruc]").forEach(function (el) {
      el.textContent = cfg.ruc;
    });
    document.querySelectorAll("[data-config-lema]").forEach(function (el) {
      el.textContent = cfg.lema;
    });
    document.querySelectorAll("[data-config-desc]").forEach(function (el) {
      el.textContent = cfg.descripcionCorta;
    });

    const footerContact = document.getElementById("footer-contact-info");
    if (footerContact && cfg.contacto) {
      footerContact.textContent = "";
      const c = cfg.contacto;
      [c.direccion, c.ciudadPais].filter(Boolean).forEach(function (line) {
        const p = document.createElement("p");
        p.className = "footer-text";
        p.textContent = line;
        footerContact.appendChild(p);
      });
      if (c.telefonoPrincipal) {
        const a = document.createElement("a");
        a.href = "tel:" + c.telefonoPrincipal.replace(/[^+\d]/g, "");
        a.textContent = c.telefonoPrincipal;
        footerContact.appendChild(a);
      }
      if (c.email) {
        const a = document.createElement("a");
        a.href = "mailto:" + c.email;
        a.textContent = c.email;
        footerContact.appendChild(a);
      }
    }

    // Año de copyright dinámico
    document.querySelectorAll("[data-current-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!items.length) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    if (!observer) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }

    items.forEach(function (el) { observer.observe(el); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    hydrateBrandAndFooter();
    if (window.IFT_NAV) window.IFT_NAV.init();
    if (window.IFT_RENDER) window.IFT_RENDER.init();
    if (window.IFT_CONTACT) window.IFT_CONTACT.init();
    observeReveals();
  });

  return { observeReveals: observeReveals };
})();
