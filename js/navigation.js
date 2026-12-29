/* ==========================================================================
   NAVEGACIÓN DINÁMICA, SUBMENÚS ACCESIBLES Y MENÚ MÓVIL
   ========================================================================== */

window.IFT_NAV = (function () {
  "use strict";

  function sanitizeHref(url) {
    if (!url || typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("tel:") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("/") ||
      trimmed.startsWith("./") ||
      trimmed.startsWith("../") ||
      trimmed.startsWith("#") ||
      /^[a-zA-Z0-9_-]+(\/|\?|\.|$)/.test(trimmed)
    ) {
      return trimmed;
    }
    return "#";
  }

  function getRootPrefix() {
    return document.documentElement.getAttribute("data-root") || "";
  }

  function buildUrl(relativePath) {
    return getRootPrefix() + relativePath;
  }

  function closeAllDropdowns(exceptItem) {
    document.querySelectorAll(".nav-item.is-open").forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove("is-open");
        const trigger = item.querySelector(".nav-dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  function populateNegociosDropdown() {
    const container = document.getElementById("nav-negocios-dropdown");
    if (!container || !Array.isArray(window.IFT_EMPRESAS)) return;

    container.textContent = "";

    const label = document.createElement("span");
    label.className = "dropdown-label";
    label.textContent = "Empresas filiales";
    container.appendChild(label);

    window.IFT_EMPRESAS.forEach(function (emp) {
      const link = document.createElement("a");
      link.className = "dropdown-link";
      link.setAttribute("role", "menuitem");
      link.href = sanitizeHref(buildUrl(emp.url ? emp.url : ("negocios/plantilla-filial.html?slug=" + encodeURIComponent(emp.slug))));

      const name = document.createElement("span");
      name.textContent = emp.nombre;
      link.appendChild(name);

      const meta = document.createElement("span");
      meta.className = "dropdown-link-meta";
      meta.textContent = emp.area;
      link.appendChild(meta);

      container.appendChild(link);
    });

    const divider = document.createElement("div");
    divider.className = "dropdown-divider";
    container.appendChild(divider);

    const viewAll = document.createElement("a");
    viewAll.className = "dropdown-link dropdown-link--inline";
    viewAll.setAttribute("role", "menuitem");
    viewAll.href = sanitizeHref(buildUrl("negocios/"));
    viewAll.textContent = "Ver todas las áreas";
    container.appendChild(viewAll);
  }

  function populateContactoDropdown() {
    const container = document.getElementById("nav-contacto-dropdown");
    const cfg = window.IFT_CONFIG;
    if (!container || !cfg || !cfg.contacto) return;

    container.textContent = "";

    const label = document.createElement("span");
    label.className = "dropdown-label";
    label.textContent = "Canales directos";
    container.appendChild(label);

    const c = cfg.contacto;

    if (c.telefonoPrincipal) {
      const telClean = c.telefonoPrincipal.replace(/[^+\d]/g, "");
      const a = document.createElement("a");
      a.className = "dropdown-link";
      a.setAttribute("role", "menuitem");
      a.href = sanitizeHref("tel:" + telClean);
      const t = document.createElement("span");
      t.textContent = c.telefonoPrincipal;
      const m = document.createElement("span");
      m.className = "dropdown-link-meta";
      m.textContent = "Teléfono principal";
      a.append(t, m);
      container.appendChild(a);
    }

    if (Array.isArray(c.telefonosSecundarios)) {
      c.telefonosSecundarios.forEach(function (sec) {
        if (!sec.numero) return;
        const numClean = sec.numero.replace(/[^+\d]/g, "");
        const a = document.createElement("a");
        a.className = "dropdown-link";
        a.setAttribute("role", "menuitem");
        a.href = sanitizeHref("tel:" + numClean);
        const t = document.createElement("span");
        t.textContent = sec.numero;
        const m = document.createElement("span");
        m.className = "dropdown-link-meta";
        m.textContent = sec.etiqueta || "Teléfono";
        a.append(t, m);
        container.appendChild(a);
      });
    }

    if (c.whatsapp) {
      const waDigits = c.whatsapp.replace(/\D/g, "");
      const waText = encodeURIComponent(c.whatsappTexto || "");
      const a = document.createElement("a");
      a.className = "dropdown-link";
      a.setAttribute("role", "menuitem");
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.href = sanitizeHref("https://wa.me/" + waDigits + (waText ? "?text=" + waText : ""));
      const t = document.createElement("span");
      t.textContent = "WhatsApp corporativo";
      const m = document.createElement("span");
      m.className = "dropdown-link-meta";
      m.textContent = "Respuesta por mensajería";
      a.append(t, m);
      container.appendChild(a);
    }

    if (c.email) {
      const a = document.createElement("a");
      a.className = "dropdown-link";
      a.setAttribute("role", "menuitem");
      a.href = sanitizeHref("mailto:" + c.email);
      const t = document.createElement("span");
      t.textContent = c.email;
      const m = document.createElement("span");
      m.className = "dropdown-link-meta";
      m.textContent = "Correo electrónico";
      a.append(t, m);
      container.appendChild(a);
    }

    const divider = document.createElement("div");
    divider.className = "dropdown-divider";
    container.appendChild(divider);

    const goPage = document.createElement("a");
    goPage.className = "dropdown-link dropdown-link--inline";
    goPage.setAttribute("role", "menuitem");
    goPage.href = sanitizeHref(buildUrl("contacto/"));
    goPage.textContent = "Ir a la página de contacto";
    container.appendChild(goPage);
  }

  function highlightActiveLink() {
    const activePage = document.body.getAttribute("data-page") || "";
    document.querySelectorAll("[data-nav-page]").forEach(function (el) {
      if (el.getAttribute("data-nav-page") === activePage) {
        el.classList.add("is-active");
        const link = el.matches("a") ? el : el.querySelector("a, button");
        if (link) link.setAttribute("aria-current", "page");
      }
    });
  }

  function initDropdownInteractions() {
    const isDesktopHover = function () {
      return window.matchMedia("(min-width: 821px) and (hover: hover)").matches;
    };

    document.querySelectorAll(".nav-item--has-dropdown").forEach(function (item) {
      const trigger = item.querySelector(".nav-dropdown-trigger");
      if (!trigger) return;

      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        const isOpen = item.classList.contains("is-open");
        closeAllDropdowns(item);
        item.classList.toggle("is-open", !isOpen);
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });

      item.addEventListener("mouseenter", function () {
        if (isDesktopHover()) {
          closeAllDropdowns(item);
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseleave", function () {
        if (isDesktopHover()) {
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item--has-dropdown")) {
        closeAllDropdowns(null);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAllDropdowns(null);
        const toggle = document.getElementById("nav-toggle");
        const nav = document.getElementById("main-nav");
        if (nav && nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
            toggle.focus();
          }
          document.body.style.overflow = "";
        }
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    nav.addEventListener("click", function (e) {
      const clickedLink = e.target.closest("a");
      if (clickedLink && window.innerWidth <= 820) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  function initStickyHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function init() {
    populateNegociosDropdown();
    populateContactoDropdown();
    highlightActiveLink();
    initDropdownInteractions();
    initMobileMenu();
    initStickyHeader();
  }

  return { init: init, sanitizeHref: sanitizeHref, buildUrl: buildUrl };
})();
