/* ==========================================================================
   FUENTE ÚNICA DE DATOS — EMPRESAS FILIALES
   Agregar un nuevo objeto a este arreglo actualiza automáticamente:
   1. El menú desplegable "Áreas de negocios"
   2. Las tarjetas en Inicio y en /negocios/
   3. El listado del Footer
   4. El mapa del sitio y el enlace a la página de cada filial
   Si la filial tiene una página dedicada propia, indicá su ruta relativa
   en la propiedad "url" (ej. "negocios/acm-taller/"). Si no, se usa
   la plantilla reutilizable negocios/plantilla-filial.html?slug=...
   ========================================================================== */

window.IFT_EMPRESAS = [
  {
    id: "empresa-1",
    nombre: "ACM Taller",
    slug: "acm-taller",
    area: "Servicio Automotriz",
    descripcion:
      "Taller mecánico especializado con enfoque en precisión técnica, diagnóstico electrónico, mantenimiento preventivo y atención multimarca con transparencia.",
    historia:
      "ACM Taller forma parte del portafolio del holding en el sector automotriz. Brinda soluciones integrales de diagnóstico, mantenimiento y atención técnica personalizada.",
    logo: "assets/logos/acm-taller.png",
    imagen: "assets/img/acm-taller-hero.gif",
    url: "negocios/acm-taller/",
    colorAcento: "#C1B49E",
    esDemo: false,
    servicios: [
      "Mantenimiento preventivo",
      "Motor y mecánica",
      "Diagnóstico electrónico",
      "Frenos y suspensión",
      "Refrigeración",
      "Climatización"
    ],
    telefono: "",
    email: "",
    whatsapp: "",
    redesSociales: {
      instagram: "https://www.instagram.com/acmtallermecanico/"
    }
  },
  {
    id: "empresa-2",
    nombre: "Vértice Logística [Demo]",
    slug: "vertice-logistica",
    area: "Logística y Distribución",
    descripcion:
      "Empresa de demostración dedicada a la coordinación de cadena de suministro, almacenamiento y distribución estratégica.",
    historia:
      "Contenido provisional de demostración. Este espacio permite presentar la capacidad instalada, cobertura geográfica y estándares de servicio de la unidad logística.",
    logo: "assets/logos/filial-logistica.svg",
    imagen: "assets/img/hero-holding.jpg",
    colorAcento: "#8FA9BF",
    esDemo: true,
    servicios: [
      "Almacenamiento y gestión de inventarios",
      "Transporte corporativo y última milla",
      "Trazabilidad de cargas en tiempo real",
      "Consultoría en cadena de suministro"
    ],
    telefono: "+595 21 000 002",
    email: "logistica@midominio.com.py",
    whatsapp: "",
    redesSociales: {
      linkedin: "",
      instagram: ""
    }
  },
  {
    id: "empresa-3",
    nombre: "CoreTech Soluciones [Demo]",
    slug: "coretech-soluciones",
    area: "Tecnología e Innovación",
    descripcion:
      "Empresa de demostración enfocada en infraestructura tecnológica, transformación digital y desarrollo de sistemas empresariales.",
    historia:
      "Contenido provisional de demostración. Describí aquí el enfoque tecnológico de la filial, metodologías de trabajo e impacto en la modernización del grupo.",
    logo: "assets/logos/filial-tech.svg",
    imagen: "assets/img/sede-corporativa.jpg",
    colorAcento: "#6E99B8",
    esDemo: true,
    servicios: [
      "Arquitectura e integración de sistemas",
      "Ciberseguridad y respaldo corporativo",
      "Desarrollo de plataformas a medida",
      "Soporte tecnológico gestionado"
    ],
    telefono: "+595 21 000 003",
    email: "tecnologia@midominio.com.py",
    whatsapp: "",
    redesSociales: {
      linkedin: "",
      instagram: ""
    }
  },
  {
    id: "empresa-4",
    nombre: "Alianza Capital [Demo]",
    slug: "alianza-capital",
    area: "Servicios Financieros",
    descripcion:
      "Empresa de demostración orientada a estructuración corporativa, gestión patrimonial y asesoramiento financiero estratégico.",
    historia:
      "Contenido provisional de demostración. Reservado para detallar la trayectoria financiera, principios de gobierno corporativo y alcance de asesoría.",
    logo: "assets/logos/filial-capital.svg",
    imagen: "assets/img/hero-holding.jpg",
    colorAcento: "#C9B896",
    esDemo: true,
    servicios: [
      "Asesoramiento financiero corporativo",
      "Evaluación de proyectos de inversión",
      "Planificación y control presupuestario",
      "Gobierno corporativo y compliance"
    ],
    telefono: "+595 21 000 004",
    email: "capital@midominio.com.py",
    whatsapp: "",
    redesSociales: {
      linkedin: ""
    }
  }
];
