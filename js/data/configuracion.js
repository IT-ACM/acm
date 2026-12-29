/* ==========================================================================
   CONFIGURACIÓN CENTRAL DEL HOLDING
   Modificá este archivo para actualizar el nombre, datos de contacto, redes,
   indicadores corporativos y endpoint del formulario en todo el sitio.
   ========================================================================== */

window.IFT_CONFIG = {
  nombreHolding: "ACM GROUP",
  razonSocial: "ACM GROUP EAS UNIPERSONAL",
  ruc: "80141045-2",
  sigla: "ACM",
  lema: "Grupo Empresarial",
  descripcionCorta:
    "Grupo empresarial enfocado en consolidar, impulsar y acompañar el desarrollo estratégico de sus empresas filiales.",

  // Subdirectorio de publicación en producción
  baseUrlProduccion: "https://midominio.com.py/ift/",

  // Información de contacto (dejar vacío "" para ocultar un elemento opcional)
  contacto: {
    direccion: "Teniente Rolon Viera 2715",
    ciudadPais: "Lambaré, Paraguay",
    telefonoPrincipal: "+595 982 133580", 
    telefonosSecundarios: [
      { etiqueta: "Mesa corporativa", numero: "+595 981 000 000" }
    ],
    whatsapp: "595981000000", // Solo dígitos con código de país
    whatsappTexto: "Hola, deseo realizar una consulta institucional.",
    email: "contacto@midominio.com.py",
    horario: "Lunes a viernes, 08:00 a 18:00 h (configurable)",
    // Si tenés una URL de iframe de mapa verificable, completala aquí:
    mapaEmbedUrl: ""
  },

  // Redes sociales configurables
  redesSociales: {
    linkedin: "",
    instagram: "",
    facebook: "",
    youtube: ""
  },

  // Indicadores corporativos (no usar cifras ficticias como hechos reales)
  // El valor "cantidadFiliales" puede calcularse automáticamente poniendo auto: true
  indicadores: [
    { valor: "AUTO_FILIALES", etiqueta: "Empresas filiales (demo)" },
    { valor: "AUTO_SECTORES", etiqueta: "Sectores de actividad" },
    { valor: "[A definir]", etiqueta: "Años de trayectoria" },
    { valor: "Paraguay", etiqueta: "Alcance geográfico" }
  ],

  // Integración real del formulario de contacto (Formspree, API propia, PHP, etc.)
  // Si endpoint está vacío (""), el formulario valida los datos pero NO simula envío.
  formulario: {
    endpoint: "",
    metodo: "POST"
  },

  // Política de privacidad (si implementás la página, colocá su ruta relativa)
  politicaPrivacidadUrl: ""
};
