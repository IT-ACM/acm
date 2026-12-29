/* ==========================================================================
   LÓGICA MODULAR DE ACM TALLER (empresa-1)
   Renderiza servicios, marcas, proceso y preguntas frecuentes desde
   js/data/acm-taller.js y gestiona la validación del formulario de turno.
   ========================================================================== */

(function () {
  "use strict";

  const rootPrefix = document.documentElement.getAttribute("data-root") || "";
  const data = window.ACM_TALLER_DATA;

  if (!data) {
    return;
  }

  function resolveAsset(path) {
    if (!path) return "";
    if (/^(https?:|data:|\/)/i.test(path)) return path;
    return rootPrefix + path;
  }

  function renderPillars() {
    const container = document.getElementById("acm-pillars-strip");
    if (!container || !Array.isArray(data.pilares)) return;
    container.innerHTML = data.pilares
      .map((item) => `<span>${item}</span>`)
      .join("");
  }

  function renderServices() {
    const grid = document.getElementById("acm-services-grid");
    const select = document.getElementById("acm-service-select");
    if (!grid && !select) return;

    const services = Array.isArray(data.servicios) ? data.servicios : [];
    services.forEach((srv) => {
      if (select) {
        select.add(new Option(srv.nombre, srv.nombre));
      }

      if (grid) {
        const card = document.createElement("article");
        card.className = "acm-service-card";
        card.innerHTML = `
          <div class="acm-service-media">
            <img loading="lazy" src="${resolveAsset(srv.imagen)}" alt="${srv.alt}" data-source="${srv.fuente || ""}">
          </div>
          <div class="acm-service-body">
            <h3>${srv.nombre}</h3>
            <p>${srv.descripcion}</p>
            <button type="button" class="acm-btn acm-btn--full">Solicitar servicio</button>
          </div>
        `;
        card.querySelector("button").addEventListener("click", () => {
          if (select) {
            select.value = srv.nombre;
          }
          const turnoSection = document.getElementById("turno");
          if (turnoSection) {
            turnoSection.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.location.hash = "turno";
          }
        });
        grid.appendChild(card);
      }
    });

    if (select) {
      select.add(new Option("Otro", "Otro"));
    }
  }

  function renderBrands() {
    const track = document.getElementById("acm-brands-track");
    if (!track || !Array.isArray(data.marcas) || data.marcas.length === 0) return;

    const groupMarkup = data.marcas
      .map(
        (m) => `
        <div class="acm-brand-item">
          <img src="${resolveAsset(m.logo)}" alt="${m.nombre}" width="88" height="72" draggable="false" loading="lazy">
        </div>`
      )
      .join("");

    track.innerHTML = `
      <div class="acm-brands-group">${groupMarkup}</div>
      <div class="acm-brands-group" aria-hidden="true">${groupMarkup}</div>
    `;
  }

  function renderSteps() {
    const container = document.getElementById("acm-steps-grid");
    if (!container || !Array.isArray(data.pasos)) return;
    container.innerHTML = data.pasos
      .map(
        (step) => `
        <article class="acm-step">
          <span class="acm-step-num">${step.numero}</span>
          <h3>${step.titulo}</h3>
          <p>${step.descripcion}</p>
        </article>`
      )
      .join("");
  }

  function renderFaqs() {
    const container = document.getElementById("acm-faq-list");
    if (!container || !Array.isArray(data.preguntasFrecuentes)) return;
    container.innerHTML = data.preguntasFrecuentes
      .map(
        (faq) => `
        <details>
          <summary>${faq.pregunta}</summary>
          <p>${faq.respuesta}</p>
        </details>`
      )
      .join("");
  }

  function initBookingForm() {
    const form = document.getElementById("acm-booking-form");
    const dateInput = document.getElementById("acm-date");
    const result = document.getElementById("acm-result");

    if (dateInput) {
      const now = new Date();
      dateInput.min = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
      ].join("-");
    }

    if (!form || !result) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const fd = new FormData(form);
      const resumen = [
        `Vista previa de solicitud: ${fd.get("marca")} ${fd.get("modelo")}`,
        `Servicio: ${fd.get("servicio")} · Fecha: ${fd.get("fecha")} (${fd.get("horario")})`,
        data.endpointReserva
          ? "Preparado para enviarse al endpoint configurado."
          : "No se envió ningún dato: configurá endpointReserva en js/data/acm-taller.js para habilitar envíos reales.",
      ].join("\n");

      result.textContent = resumen;
      result.classList.add("acm-result--visible");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPillars();
    renderServices();
    renderBrands();
    renderSteps();
    renderFaqs();
    initBookingForm();
  });
})();
