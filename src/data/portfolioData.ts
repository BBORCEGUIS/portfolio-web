export const portfolioData = {
  personalInfo: {
    fullName: "BRUBERKY JOSÉ BORCEGUÍS MOTA",
    shortName: "Bruberky Borceguís",
    title: "Desarrollador Web & Soporte Técnico",
    degree: "TSU en Informática",
    identityCard: "V-30.180.683",
    location: "Los Jardines del Valle, Caracas, Venezuela",
    phones: ["(0414) 125-3856"],
    email: "bruberkyborceguis@gmail.com",
    birthDate: "06/08/2001",
    profileSummary:
      "TSU en Informática con experiencia en desarrollo web, análisis contable y soporte técnico. Desarrollo interfaces con React y TypeScript, integro APIs y trabajo con SQL Server para automatizar procesos y generar reportes operativos.",
  },
  experience: [
    {
      company: "Galilei Smart Solutions",
      role: "Auxiliar de Tecnología",
      period: "Octubre 2023 — Actualidad",
      responsibilities: [
        "Desarrollo de interfaces web con React, JavaScript y TypeScript e integración con ASP.NET Web API.",
        "Diagnóstico y resolución de incidencias técnicas reportadas por usuarios internos.",
        "Gestión de bases de datos en SQL Server: consultas avanzadas, respaldos y control de accesos.",
        "Creación de reportes automatizados, exportación de datos y dashboards de visualización.",
        "Instalación, revisión y mantenimiento de software en equipos de trabajo.",
        "Configuración e implementación de herramientas tecnológicas usando Visual Studio Code como entorno principal de desarrollo y depuración.",
      ],
      skills: [
        "React",
        "JavaScript",
        "TypeScript",
        "SQL Server",
        "VS Code",
        "Soporte Técnico",
        "Dashboards",
      ],
    },
    {
      company: "Consolidez",
      role: "Analista Contable",
      period: "Julio 2021 — Actualidad",
      responsibilities: [
        "Registro y organización de datos contables en sistemas digitales.",
        "Generación de reportes financieros y cuadros comparativos.",
        "Asistencia técnica al personal en el uso de sistemas contables y ofimáticos.",
        "Apoyo en la automatización de procesos administrativos con herramientas ofimáticas.",
      ],
      reference: "Zulay Sánchez — (0414) 337-61-52",
      skills: [
        "Sistemas Contables",
        "Ofimática Avanzada",
        "Reportes Financieros",
        "Asistencia Técnica",
      ],
    },
  ],
  education: [
    {
      institution: "ISUM — Instituto Universitario de Mercadotecnia",
      degree: "TSU en Informática",
      status: "Culminado 2025",
      details: "Mención: Informática — Área: Sistemas",
    },
    {
      institution: "Grupo Forma Prof 1011, C.A.",
      degree: "Curso de Contabilidad",
      status: "Octubre 2019",
      details: "Formación como Aprendiz INCES",
    },
  ],
  skills: {
    development: [
      "JavaScript",
      "TypeScript",
      "React",
      "C#",
      "ASP.NET Web API",
      "HTML5",
      "CSS3",
      "Next.js",
      "Tailwind CSS",
    ],
    databaseAndTools: [
      "SQL Server",
      "Visual Studio Code",
      "Git / GitHub",
    ],
    supportAndAdmin: [
      "Soporte a Usuarios",
      "Gestión de Incidencias",
      "Mantenimiento de Equipos",
      "Reportes & Visualización",
      "Ofimática Avanzada",
    ],
  },
  projects: [
    {
      id: "asistencia-personal",
      name: "Control de asistencia y reportes de personal",
      cvSummary: "Panel por departamento, cálculo de retrasos y exportación a Excel para apoyar la revisión de nómina.",
      flow: [
        { name: "SQL Server", detail: "Registros de entradas y salidas" },
        { name: "ASP.NET Web API", detail: "Consultas por empleado y departamento" },
        { name: "React", detail: "Panel de asistencia y exportación a Excel" },
      ],
      role: "Desarrollo de interfaz y API",
      problem: "Recursos Humanos necesitaba consultar los registros de asistencia por departamento y revisar el detalle de cada empleado antes de preparar la nómina.",
      features: [
        "Panel departamental con indicadores y consulta individual de entradas, salidas y retrasos.",
        "Cálculo de minutos de retraso, incluso cuando falta la hora de salida, y estimación de descuentos para revisión.",
        "Exportación a Excel de informes generales y consultas individuales."
      ],
      stack: [
        "React",
        "TypeScript",
        "C#",
        "ASP.NET Web API",
        "SQL Server"
      ],
      impact: "Centralizó la revisión de asistencia y automatizó el cálculo de retrasos. El equipo puede exportar los resultados y preparar la revisión de nómina desde un mismo flujo."
    },
    {
      id: "reactivacion-pedidos",
      name: "Reactivación de pedidos desde Excel",
      cvSummary: "Importación de líneas y vista previa de bloqueos para reducir la recaptura manual. Entregado para QA.",
      role: "Desarrollo de interfaz y API",
      problem: "Recuperar un pedido anulado exigía reconstruir sus líneas y revisar si existían documentos asociados que impidieran la operación.",
      features: [
        "Carga y validación de líneas de pedido desde Excel.",
        "Vista previa con avisos sobre bloqueos y documentos asociados.",
        "API con operaciones separadas para consultar, previsualizar y ejecutar la reactivación."
      ],
      stack: [
        "React",
        "JavaScript",
        "TypeScript",
        "C#",
        "ASP.NET Web API",
        "SQL Server"
      ],
      impact: "El flujo desarrollado para QA reduce la recaptura manual y permite revisar los bloqueos antes de confirmar la reactivación."
    },
    {
      id: "condiciones-venta",
      name: "Configuración de condiciones de venta",
      cvSummary: "Ajuste de condiciones comerciales, cálculo de vencimiento y registro del motivo de cambio.",
      role: "Desarrollo de interfaz, API y pruebas",
      problem: "El equipo de operaciones dependía de soporte técnico para ajustar condiciones comerciales que no estaban disponibles en el formulario.",
      features: [
        "Configuración de días de gracia, descuento por pronto pago, segmento e inventario desde la interfaz.",
        "Cálculo visible del vencimiento efectivo y registro del motivo de cada cambio.",
        "Validaciones de valores, duplicados y catálogos, con pruebas automatizadas."
      ],
      stack: [
        "React",
        "TypeScript",
        "C#",
        "ASP.NET Web API",
        "SQL Server",
        "Vitest"
      ],
      impact: "La configuración desde el formulario reduce la dependencia de ajustes manuales y deja constancia del motivo de cada cambio."
    },
    {
      id: "conciliacion-bancaria",
      name: "Búsqueda por fecha en conciliación bancaria",
      cvSummary: "Filtros por fecha del comprobante para localizar operaciones conciliadas o rechazadas.",
      role: "Desarrollo de interfaz y API",
      problem: "El equipo financiero buscaba comprobantes por la fecha que aparecía en el documento, mientras que los listados usaban la fecha de conciliación o de rechazo.",
      features: [
        "Selección entre la fecha del comprobante y la fecha operativa.",
        "Filtros independientes para comprobantes conciliados y rechazados.",
        "Consulta de API compatible con el criterio de búsqueda habitual."
      ],
      stack: [
        "React",
        "TypeScript",
        "C#",
        "ASP.NET Web API",
        "SQL Server"
      ],
      impact: "El equipo puede localizar un comprobante con la fecha que tiene a mano y reducir la revisión de listados ajenos al período que está investigando."
    },
    {
      id: "recalculo-retenciones",
      name: "Recálculo selectivo de retenciones",
      cvSummary: "Selección de documentos, protección de retenciones declaradas y reporte de cambios.",
      role: "Adaptación de un flujo existente",
      problem: "Cuando cambiaba el porcentaje de retención, el recálculo debía limitarse a los documentos pertinentes y respetar operaciones con retenciones ya declaradas.",
      features: [
        "Selección de documentos y soporte para cambios a una retención del 0 %.",
        "Exclusión de operaciones con retenciones declaradas.",
        "Correo de resultado basado en los cambios aplicados, con guía y casos de prueba para QA."
      ],
      stack: [
        "React",
        "TypeScript",
        "C#",
        "ASP.NET Web API",
        "SQL Server"
      ],
      impact: "El cambio acota el alcance del recálculo y facilita que el equipo revise qué documentos se modificaron."
    }
  ],
  references: [
    {
      name: "Deivis Martínez",
      role: "Analista de Riesgos y Reclamos",
      phone: "(0424) 285-77-39",
    },
    {
      name: "Enderson Montaña",
      role: "Coordinador de Tecnología",
      phone: "(0416) 920-89-19",
    },
    {
      name: "Zulay Sánchez",
      role: "RRHH",
      phone: "(0414) 337-61-52",
    },
  ],
};
