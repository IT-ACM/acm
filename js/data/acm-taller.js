/* ==========================================================================
   DATOS MODULARES DE ACM TALLER (empresa-1)
   Modificá este archivo para actualizar servicios, marcas, pasos o FAQs
   sin tocar la estructura HTML.
   ========================================================================== */

window.ACM_TALLER_DATA = {
  "empresaId": "empresa-1",
  "nombre": "ACM Taller",
  "subtitulo": "ACM Taller Mecánico · Servicio automotriz",
  "instagram": "https://www.instagram.com/acmtallermecanico/",
  "endpointReserva": "",
  "pilares": [
    "01 / Precisión técnica",
    "02 / Transparencia",
    "03 / Atención personalizada"
  ],
  "servicios": [
    {
      "id": "mantenimiento-preventivo",
      "nombre": "Mantenimiento preventivo",
      "descripcion": "Cuidado programado para preservar el rendimiento.",
      "imagen": "assets/img/acm-taller/mantenimiento-preventivo.jpg",
      "alt": "Equipo de servicio junto a un vehículo en ACM",
      "fuente": "https://www.instagram.com/acmtallermecanico/p/DgVu_gXsO3l/"
    },
    {
      "id": "motor-mecanica",
      "nombre": "Motor y mecánica",
      "descripcion": "Evaluación y atención de componentes mecánicos.",
      "imagen": "assets/img/acm-taller/motor-mecanica.jpg",
      "alt": "Motor desmontado en el taller ACM",
      "fuente": "https://www.tiktok.com/@acmtaller/video/7719670396378729734"
    },
    {
      "id": "diagnostico-electronico",
      "nombre": "Diagnóstico electrónico",
      "descripcion": "Identificación de fallas y evaluación técnica.",
      "imagen": "assets/img/acm-taller/diagnostico-electronico.jpg",
      "alt": "Tablero electrónico de vehículo durante el checklist técnico de ACM",
      "fuente": "https://www.tiktok.com/@acmtaller/video/7712942821929389330"
    },
    {
      "id": "frenos-suspension",
      "nombre": "Frenos y suspensión",
      "descripcion": "Atención orientada a la seguridad y estabilidad.",
      "imagen": "assets/img/acm-taller/frenos-suspension.jpg",
      "alt": "Componentes del sistema de frenos en la mesa de trabajo de ACM",
      "fuente": "https://www.tiktok.com/@acmtaller/video/7706317207772384530"
    },
    {
      "id": "refrigeracion",
      "nombre": "Refrigeración",
      "descripcion": "Evaluación del sistema térmico del vehículo.",
      "imagen": "assets/img/acm-taller/refrigeracion.jpg",
      "alt": "Trabajo técnico bajo el capó de una Amarok durante un servicio de refrigeración en ACM",
      "fuente": "https://www.tiktok.com/@acmtaller/video/7707818631844859143"
    },
    {
      "id": "climatizacion",
      "nombre": "Climatización",
      "descripcion": "Confort y funcionamiento del sistema de aire.",
      "imagen": "assets/img/acm-taller/climatizacion.jpg",
      "alt": "Compresor y componentes del aire acondicionado sobre la mesa de ACM",
      "fuente": "https://www.tiktok.com/@acmtaller/video/7705474929050995975"
    }
  ],
  /*
   * Para agregar una marca:
   * 1. Colocá el logo en assets/logos/marcas/.
   * 2. Añadí un objeto { "nombre": "Marca", "logo": "assets/logos/marcas/archivo.png" }.
   *
   * Para quitarla, eliminá únicamente su objeto de esta lista.
   */
  "marcas": [
    {
      "nombre": "BMW",
      "logo": "assets/logos/marcas/bmw.png"
    },
    {
      "nombre": "Mercedes-Benz",
      "logo": "assets/logos/marcas/mercedes-benz.png"
    },
    {
      "nombre": "Audi",
      "logo": "assets/logos/marcas/audi.png"
    },
    {
      "nombre": "Porsche",
      "logo": "assets/logos/marcas/porsche.png"
    },
    {
      "nombre": "Volkswagen",
      "logo": "assets/logos/marcas/volkswagen.png"
    },
    {
      "nombre": "Volvo",
      "logo": "assets/logos/marcas/volvo.png"
    }
  ],
  "pasos": [
    {
      "numero": "01",
      "titulo": "Recepción",
      "descripcion": "Conocemos tu vehículo y tus necesidades."
    },
    {
      "numero": "02",
      "titulo": "Diagnóstico",
      "descripcion": "Evaluación técnica y propuesta de servicio."
    },
    {
      "numero": "03",
      "titulo": "Autorización y servicio",
      "descripcion": "Coordinación de los trabajos aprobados."
    },
    {
      "numero": "04",
      "titulo": "Entrega",
      "descripcion": "Revisión final y recomendaciones."
    }
  ],
  "preguntasFrecuentes": [
    {
      "pregunta": "¿Cómo solicito un turno?",
      "respuesta": "Completá el formulario con tus preferencias. Cuando el sistema de reservas esté conectado, el equipo confirmará la disponibilidad."
    },
    {
      "pregunta": "¿Puedo consultar por mi modelo?",
      "respuesta": "Sí, indicá la marca y el modelo de tu vehículo en la solicitud."
    },
    {
      "pregunta": "¿El formulario confirma mi reserva automáticamente?",
      "respuesta": "No. Actualmente funciona como vista previa y no envía datos ni confirma turnos hasta vincular un canal o backend oficial."
    }
  ]
};
