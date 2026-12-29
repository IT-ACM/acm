/* ==========================================================================
   RENDERIZADO DINÁMICO DE EMPRESAS, INDICADORES, FOOTER Y PLANTILLA FILIAL
   Todas las inserciones usan nodos DOM seguros (textContent) sin HTML crudo.
   ========================================================================== */

window.IFT_RENDER = (function () {
  "use strict";

  function buildUrl(path) {
    return (document.documentElement.getAttribute("data-root") || "") + path;
  }

  function safeHref(url) {
    return window.IFT_NAV ? window.IFT_NAV.sanitizeHref(url) : "#";
  }

  function createArrowIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M5 12h14M13 5l7 7-7 7");
    svg.appendChild(path);
    return svg;
  }

  function createEmpresaCard(emp) {
    const card = document.createElement("article");
    card.className = "empresa-card reveal";
    card.setAttribute("data-area", emp.area);

    const top = document.createElement("div");
    top.className = "empresa-card-top";

    const logoWrap = document.createElement("div");
    logoWrap.className = "empresa-logo-wrap";
    const img = document.createElement("img");
    img.src = buildUrl(emp.logo);
    img.alt = "Logotipo de " + emp.nombre;
    img.loading = "lazy";
    logoWrap.appendChild(img);
    top.appendChild(logoWrap);

    if (emp.esDemo) {
      const badge = document.createElement("span");
      badge.className = "demo-badge";
      badge.textContent = "Demo";
      top.appendChild(badge);
    }

    card.appendChild(top);

    const area = document.createElement("span");
    area.className = "empresa-area";
    area.textContent = emp.area;
    card.appendChild(area);

    const title = document.createElement("h3");
    title.className = "empresa-name";
    title.textContent = emp.nombre;
    card.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "empresa-desc";
    desc.textContent = emp.descripcion;
    card.appendChild(desc);

    const footer = document.createElement("div");
    footer.className = "empresa-card-footer";

    const link = document.createElement("a");
    link.className = "empresa-link";
    link.href = safeHref(buildUrl(emp.url ? emp.url : ("negocios/plantilla-filial.html?slug=" + encodeURIComponent(emp.slug))));
    link.textContent = "Conocer más";
    link.appendChild(createArrowIcon());
    footer.appendChild(link);

    card.appendChild(footer);
    return card;
  }

  function renderEmpresasGrid(containerId, filterArea) {
    const grid = document.getElementById(containerId);
    if (!grid || !Array.isArray(window.IFT_EMPRESAS)) return;

    grid.textContent = "";
    const list = filterArea && filterArea !== "Todas"
      ? window.IFT_EMPRESAS.filter(function (e) { return e.area === filterArea; })
      : window.IFT_EMPRESAS;

    list.forEach(function (emp) {
      grid.appendChild(createEmpresaCard(emp));
    });

    if (window.IFT_MAIN && window.IFT_MAIN.observeReveals) {
      window.IFT_MAIN.observeReveals();
    }
  }

  function renderFiltrosAreas() {
    const bar = document.getElementById("filter-areas");
    if (!bar || !Array.isArray(window.IFT_EMPRESAS)) return;

    bar.textContent = "";
    const areas = ["Todas"];
    window.IFT_EMPRESAS.forEach(function (emp) {
      if (areas.indexOf(emp.area) === -1) areas.push(emp.area);
    });

    areas.forEach(function (area, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (idx === 0 ? " is-active" : "");
      btn.textContent = area;
      btn.addEventListener("click", function () {
        bar.querySelectorAll(".filter-btn").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        renderEmpresasGrid("negocios-grid", area);
      });
      bar.appendChild(btn);
    });
  }

  function renderIndicadores() {
    const grid = document.getElementById("indicadores-grid");
    const cfg = window.IFT_CONFIG;
    if (!grid || !cfg || !Array.isArray(cfg.indicadores)) return;

    grid.textContent = "";
    const empresas = Array.isArray(window.IFT_EMPRESAS) ? window.IFT_EMPRESAS : [];
    const sectoresUnicos = new Set(empresas.map(function (e) { return e.area; })).size;

    cfg.indicadores.forEach(function (ind) {
      const item = document.createElement("div");
      item.className = "stat-item reveal";

      const val = document.createElement("div");
      val.className = "stat-value";
      if (ind.valor === "AUTO_FILIALES") {
        val.textContent = String(empresas.length);
      } else if (ind.valor === "AUTO_SECTORES") {
        val.textContent = String(sectoresUnicos);
      } else {
        val.textContent = ind.valor;
      }

      const lbl = document.createElement("div");
      lbl.className = "stat-label";
      lbl.textContent = ind.etiqueta;

      item.append(val, lbl);
      grid.appendChild(item);
    });
  }

  function renderPlantillaFilial() {
    const root = document.getElementById("filial-detail-root");
    if (!root || !Array.isArray(window.IFT_EMPRESAS)) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const emp = window.IFT_EMPRESAS.find(function (e) { return e.slug === slug; });

    if (!emp) {
      root.textContent = "";
      const box = document.createElement("div");
      box.className = "panel-box";
      const h2 = document.createElement("h2");
      h2.textContent = "Empresa filial no encontrada";
      const p = document.createElement("p");
      p.style.marginTop = "0.75rem";
      p.style.marginBottom = "1.5rem";
      p.textContent = "Seleccioná una empresa válida desde el listado de áreas de negocios.";
      const a = document.createElement("a");
      a.className = "btn btn-primary";
      a.href = safeHref(buildUrl("negocios/"));
      a.textContent = "Ver áreas de negocios";
      box.append(h2, p, a);
      root.appendChild(box);
      return;
    }

    // Actualizar título, encabezado y breadcrumb
    document.title = emp.nombre + " | " + (window.IFT_CONFIG ? window.IFT_CONFIG.nombreHolding : "Holding");
    const titleEl = document.getElementById("filial-title");
    const areaEl = document.getElementById("filial-area");
    const descEl = document.getElementById("filial-lead");
    const breadEl = document.getElementById("filial-breadcrumb");
    const logoEl = document.getElementById("filial-logo");
    const demoEl = document.getElementById("filial-demo-badge");

    if (titleEl) titleEl.textContent = emp.nombre;
    if (areaEl) areaEl.textContent = emp.area;
    if (descEl) descEl.textContent = emp.descripcion;
    if (breadEl) breadEl.textContent = emp.nombre;
    if (logoEl) {
      logoEl.src = buildUrl(emp.logo);
      logoEl.alt = "Logotipo de " + emp.nombre;
    }
    if (demoEl) {
      demoEl.style.display = emp.esDemo ? "inline-flex" : "none";
    }

    // Aplicar acento secundario de la filial si está definido
    if (emp.colorAcento) {
      document.documentElement.style.setProperty("--filial-accent", emp.colorAcento);
    }

    // Renderizar cuerpo principal
    const historyEl = document.getElementById("filial-historia");
    if (historyEl) historyEl.textContent = emp.historia;

    const servicesList = document.getElementById("filial-servicios");
    if (servicesList && Array.isArray(emp.servicios)) {
      servicesList.textContent = "";
      emp.servicios.forEach(function (srv) {
        const li = document.createElement("li");
        li.className = "service-item";
        li.textContent = srv;
        servicesList.appendChild(li);
      });
    }

    const contactBox = document.getElementById("filial-contacto");
    if (contactBox) {
      contactBox.textContent = "";
      if (emp.telefono) {
        const item = document.createElement("div");
        item.className = "contact-info-item";
        const lbl = document.createElement("span");
        lbl.className = "contact-info-label";
        lbl.textContent = "Teléfono";
        const val = document.createElement("a");
        val.className = "contact-info-value";
        val.href = safeHref("tel:" + emp.telefono.replace(/[^+\d]/g, ""));
        val.textContent = emp.telefono;
        item.append(lbl, val);
        contactBox.appendChild(item);
      }
      if (emp.email) {
        const item = document.createElement("div");
        item.className = "contact-info-item";
        const lbl = document.createElement("span");
        lbl.className = "contact-info-label";
        lbl.textContent = "Correo electrónico";
        const val = document.createElement("a");
        val.className = "contact-info-value";
        val.href = safeHref("mailto:" + emp.email);
        val.textContent = emp.email;
        item.append(lbl, val);
        contactBox.appendChild(item);
      }
      if (emp.whatsapp) {
        const item = document.createElement("div");
        item.className = "contact-info-item";
        const lbl = document.createElement("span");
        lbl.className = "contact-info-label";
        lbl.textContent = "WhatsApp";
        const val = document.createElement("a");
        val.className = "contact-info-value";
        val.target = "_blank";
        val.rel = "noopener noreferrer";
        val.href = safeHref("https://wa.me/" + emp.whatsapp.replace(/\D/g, ""));
        val.textContent = "Enviar mensaje";
        item.append(lbl, val);
        contactBox.appendChild(item);
      }
    }
  }

  function renderFooterEmpresas() {
    const list = document.getElementById("footer-empresas-list");
    if (!list || !Array.isArray(window.IFT_EMPRESAS)) return;
    list.textContent = "";

    window.IFT_EMPRESAS.forEach(function (emp) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = safeHref(buildUrl(emp.url ? emp.url : ("negocios/plantilla-filial.html?slug=" + encodeURIComponent(emp.slug))));
      a.textContent = emp.nombre;
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function renderContactoPageInfo() {
    const list = document.getElementById("contact-page-info");
    const cfg = window.IFT_CONFIG;
    if (!list || !cfg || !cfg.contacto) return;

    const c = cfg.contacto;
    list.textContent = "";

    const rows = [
      { label: "Dirección", value: c.direccion + " — " + c.ciudadPais, href: "" },
      { label: "Teléfono principal", value: c.telefonoPrincipal, href: c.telefonoPrincipal ? "tel:" + c.telefonoPrincipal.replace(/[^+\d]/g, "") : "" },
      { label: "Correo corporativo", value: c.email, href: c.email ? "mailto:" + c.email : "" },
      { label: "WhatsApp", value: c.whatsapp ? "Chatear por WhatsApp" : "", href: c.whatsapp ? "https://wa.me/" + c.whatsapp.replace(/\D/g, "") : "", external: true },
      { label: "Horario de atención", value: c.horario, href: "" }
    ];

    rows.forEach(function (r) {
      if (!r.value) return;
      const item = document.createElement("div");
      item.className = "contact-info-item";
      const lbl = document.createElement("span");
      lbl.className = "contact-info-label";
      lbl.textContent = r.label;

      if (r.href) {
        const a = document.createElement("a");
        a.className = "contact-info-value";
        a.href = safeHref(r.href);
        if (r.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.textContent = r.value;
        item.append(lbl, a);
      } else {
        const span = document.createElement("span");
        span.className = "contact-info-value";
        span.textContent = r.value;
        item.append(lbl, span);
      }
      list.appendChild(item);
    });

    // Mapa opcional si existe URL verificable
    const mapWrap = document.getElementById("map-container");
    if (mapWrap && c.mapaEmbedUrl) {
      mapWrap.textContent = "";
      const iframe = document.createElement("iframe");
      iframe.src = safeHref(c.mapaEmbedUrl);
      iframe.width = "100%";
      iframe.height = "340";
      iframe.style.border = "0";
      iframe.loading = "lazy";
      iframe.title = "Ubicación de " + cfg.nombreHolding;
      mapWrap.appendChild(iframe);
    }
  }

  function renderSitemapEmpresas() {
    const list = document.getElementById("sitemap-empresas");
    if (!list || !Array.isArray(window.IFT_EMPRESAS)) return;
    list.textContent = "";

    window.IFT_EMPRESAS.forEach(function (emp) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = safeHref(buildUrl(emp.url ? emp.url : ("negocios/plantilla-filial.html?slug=" + encodeURIComponent(emp.slug))));
      a.textContent = emp.nombre + " (" + emp.area + ")";
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  function init() {
    renderEmpresasGrid("home-empresas-grid", "Todas");
    renderEmpresasGrid("negocios-grid", "Todas");
    renderEmpresasGrid("nosotros-empresas-grid", "Todas");
    renderFiltrosAreas();
    renderIndicadores();
    renderPlantillaFilial();
    renderFooterEmpresas();
    renderContactoPageInfo();
    renderSitemapEmpresas();
  }

  return { init: init };
})();
