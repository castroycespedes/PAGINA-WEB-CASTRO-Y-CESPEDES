export const whatsappNumber = "573004107145";
export const whatsappMessage = "Deseo asesoría personalizada";
export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
export const displayPhone = "+57 300 410 7145";
export const email = "castroycespedes@gmail.com";
export const facebookUrl = "https://www.facebook.com/profile.php?id=61574436647201";
export const instagramUrl = "https://www.instagram.com/castroycespedes?igsh=MnJ5eHMwdjJ3ZTd3";

export const navItems = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#mision", label: "Misión y Visión" },
  { href: "#contacto", label: "Contacto" }
];

export const services = [
  {
    title: "Desarrollo de software a medida",
    text: "Aplicaciones web y móviles construidas según la operación real de cada negocio.",
    icon: "code"
  },
  {
    title: "Consultoría y soporte",
    text: "Análisis de procesos, mantenimiento, mejoras continuas y acompañamiento cercano.",
    icon: "support"
  },
  {
    title: "Integración de sistemas",
    text: "Conexión de APIs, bases de datos y plataformas para centralizar información y flujos.",
    icon: "network"
  },
  {
    title: "Automatización de procesos",
    text: "Digitalización de tareas repetitivas para ganar control, trazabilidad y eficiencia.",
    icon: "automation"
  }
];

export const projects = [
  {
    name: "MANUS POS",
    tag: "Retail, farmacias y comercios",
    url: "https://www.apptiendamanus.space/",
    images: [
      {
        src: "/img/manus-pos-landing.png",
        alt: "Página principal de Manus POS con vista en computador, tablet y móvil"
      },
      {
        src: "/img/manus-pos-dashboard.png",
        alt: "Panel administrativo de Manus POS con clientes, inventario, pedidos, caja y reportes"
      }
    ],
    highlights: ["Ventas y caja", "Inventario", "Pedidos", "Clientes", "Reportes"],
    description:
      "Plataforma POS para tiendas, minimarkets, farmacias y negocios minoristas. Permite controlar ventas, inventario, caja, pedidos, clientes y reportes desde un solo lugar, con una experiencia clara para operar más rápido y tomar mejores decisiones."
  },
  {
    name: "FlexiBuil",
    tag: "Construcción y obras",
    url: "https://coretenants.space/",
    images: [
      {
        src: "/img/flexibuil-landing.png",
        alt: "Página principal de FlexiBuil para gestión industrial multi-tenant"
      },
      {
        src: "/img/flexibuil-dashboard.png",
        alt: "Dashboard de FlexiBuil con control financiero multiobra, presupuestos y ejecución"
      }
    ],
    highlights: ["Presupuestos", "Requisiciones", "Proveedores", "Control financiero", "Obras críticas"],
    description:
      "Sistema para constructoras y empresas operativas que necesitan controlar presupuestos, compras, proveedores, requisiciones, ejecución por obra y alertas financieras. Centraliza la información para reducir sobrecostos y mejorar la trazabilidad."
  },
  {
    name: "Soluciones personalizadas",
    tag: "Operaciones empresariales",
    images: [
      {
        src: "/img/soluciones-unicas.png",
        alt: "Soluciones únicas para retail, construcción, restaurantes y logística"
      },
      {
        src: "/img/proyectos-sector.png",
        alt: "Proyectos personalizables por sector con módulos flexibles"
      }
    ],
    highlights: ["Módulos flexibles", "Integraciones abiertas", "Escalabilidad", "Acompañamiento"],
    description:
      "Plataformas flexibles para restaurantes, logística, servicios profesionales y empresas que necesitan adaptar tecnología a su realidad."
  }
];
