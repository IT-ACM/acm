/* ==========================================================================
   VALIDACIÓN DEL FORMULARIO DE CONTACTO E INTEGRACIÓN CONFIGURABLE
   Importante: No simula envíos exitosos cuando no existe un backend real.
   ========================================================================== */

window.IFT_CONTACT = (function () {
  "use strict";

  function setError(input, message) {
    const group = input.closest(".form-group");
    const errEl = group ? group.querySelector(".form-error") : null;
    input.classList.toggle("is-invalid", Boolean(message));
    if (errEl) errEl.textContent = message || "";
  }

  function validateForm(form) {
    let valid = true;

    const nombre = form.querySelector("#nombre");
    const email = form.querySelector("#email");
    const motivo = form.querySelector("#motivo");
    const mensaje = form.querySelector("#mensaje");
    const privacidad = form.querySelector("#privacidad");

    if (nombre) {
      if (nombre.value.trim().length < 2) {
        setError(nombre, "Ingresá tu nombre completo.");
        valid = false;
      } else {
        setError(nombre, "");
      }
    }

    if (email) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk) {
        setError(email, "Ingresá un correo electrónico válido.");
        valid = false;
      } else {
        setError(email, "");
      }
    }

    if (motivo) {
      if (!motivo.value) {
        setError(motivo, "Seleccioná el motivo de tu consulta.");
        valid = false;
      } else {
        setError(motivo, "");
      }
    }

    if (mensaje) {
      if (mensaje.value.trim().length < 10) {
        setError(mensaje, "El mensaje debe tener al menos 10 caracteres.");
        valid = false;
      } else {
        setError(mensaje, "");
      }
    }

    if (privacidad) {
      if (!privacidad.checked) {
        setError(privacidad, "Debés aceptar el tratamiento de datos para continuar.");
        valid = false;
      } else {
        setError(privacidad, "");
      }
    }

    return valid;
  }

  function showStatus(statusEl, type, message) {
    if (!statusEl) return;
    statusEl.className = "form-status is-visible form-status--" + type;
    statusEl.textContent = message;
  }

  function init() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    if (!form) return;

    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      if (!validateForm(form)) {
        showStatus(statusEl, "error", "Revisá los campos señalados antes de enviar el formulario.");
        return;
      }

      const cfg = window.IFT_CONFIG && window.IFT_CONFIG.formulario;
      const endpoint = cfg && cfg.endpoint ? cfg.endpoint.trim() : "";

      if (!endpoint) {
        showStatus(
          statusEl,
          "warning",
          "Validación completada correctamente, pero el envío real aún no está configurado. Definí un endpoint de backend o proveedor de formularios en js/data/configuracion.js (campo formulario.endpoint) o escribinos por correo directo."
        );
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        const payload = {
          nombre: form.nombre.value.trim(),
          email: form.email.value.trim(),
          telefono: form.telefono.value.trim(),
          empresa: form.empresa.value.trim(),
          motivo: form.motivo.value,
          mensaje: form.mensaje.value.trim()
        };

        const response = await fetch(endpoint, {
          method: cfg.metodo || "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("Respuesta no satisfactoria del servidor");
        }

        showStatus(statusEl, "success", "Tu mensaje fue enviado correctamente. Nos pondremos en contacto a la brevedad.");
        form.reset();
      } catch (err) {
        showStatus(statusEl, "error", "No se pudo enviar el mensaje en este momento. Verificá tu conexión o contactanos por teléfono/correo.");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  return { init: init };
})();
