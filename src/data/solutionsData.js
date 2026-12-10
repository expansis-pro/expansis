// src/data/solutionsData.js
//
// Catálogo 2027: los planes se eligen por tamaño del sitio (One-Page, Corporativa o tienda),
// no por si el cliente es persona o empresa. La gestión mensual es la misma para todos:
// Mantención, Captación o Crecimiento. Valores netos (+ IVA).
// Los slugs se mantienen para no perder las URLs ya indexadas.

// Gestión mensual común. La mantención cambia según el tamaño del sitio.
// El detalle de cada plan (qué incluye, permanencia, pauta) vive en faqsData.
const gestionMensual = (mantencion) => [
    { name: "Mantención", price: `${mantencion} / mes`, short: "Tu web al día" },
    { name: "Captación", price: "Desde $180.000 / mes", short: "+ anuncios en Google o Meta", highlight: true },
    { name: "Crecimiento", price: "A cotizar", short: "+ 2 canales y SEO" }
];

// Franja resumida que se muestra bajo las pestañas de planes en el inicio.
export const monthlyOverview = gestionMensual("Desde $60.000");

// Línea única de condiciones (el detalle está en /faq).
export const pricingTerms = "Valores + IVA · 50% al inicio y 50% al publicar · Si ya tienes guía de marca, descontamos el kit";

export const solutionsData = [
    {
        slug: "marca-personal-profesionales",
        badge: "Plan Presencia",
        title: "Presencia: Web One-Page + Identidad",
        tabLabel: "Presencia",
        forWho: "Para profesionales y negocios con hasta 3 servicios.",
        highlights: [
            "Web de una página, rápida y fácil de editar",
            "Logo, colores y tipografías listos",
            "WhatsApp, formulario y Google Analytics",
            "Lista en 2 a 3 semanas"
        ],
        tagline: "Tu oferta clara en una sola página, con imagen profesional y lista para recibir consultas",
        targetAudience: "Para profesionales independientes y negocios con una oferta principal o hasta 3 servicios: médicos, psicólogos, abogados, consultores y pymes que parten.",
        heroText: "Una página rápida y bien presentada, con tu marca ordenada desde el primer día. Si no tienes logo en vector, colores ni tipografías definidas, el Kit de Identidad va incluido. Cuando quieras más consultas, sumas la gestión de Google o Meta Ads.",
        seo: {
            title: "Página Web One-Page para Profesionales y Pymes | Expansis Pro",
            description: "Web One-Page en React con kit de identidad, WhatsApp, SEO básico y medición en GA4 para profesionales y pymes en Chile. Desde $550.000 + IVA."
        },
        painPoints: [
            {
                title: "Invisibilidad frente a la competencia",
                description: "Tener años de especialización no sirve si los pacientes o clientes no encuentran una plataforma que proyecte tu verdadero nivel profesional."
            },
            {
                title: "Una imagen que no se ve profesional",
                description: "Logo en baja resolución, colores distintos en cada lugar y sin tipografías definidas: la web se atrasa o termina diseñándose sobre supuestos."
            },
            {
                title: "Dependencia de recomendaciones informales",
                description: "Sin un canal propio que reciba consultas, tu flujo mensual de clientes se vuelve impredecible y dependiente de terceros."
            }
        ],
        pricing: {
            setup: "$550.000 + IVA",
            setupShort: "Pago único · incluye tu marca",
            monthly: gestionMensual("$60.000")
        },
        deliverables: [
            "Kit de Identidad Esencial: logo vectorizado y sus versiones, paleta de colores, 2 tipografías y guía en PDF (se descuenta si ya tienes guía de marca)",
            "Web One-Page en React con hasta 7 secciones (Inicio, Servicios, Sobre mí, Testimonios, Preguntas y Contacto)",
            "Panel autogestionable Strapi CMS para editar textos e imágenes sin tocar código",
            "Botón de WhatsApp y formulario de contacto conectado a tu correo",
            "SEO básico y medición de visitas y consultas con Google Analytics 4 y GTM",
            "Dominio y hosting el primer año, con certificado de seguridad SSL",
            "Entrega en 2 a 3 semanas",
            "Si creces a Web Corporativa dentro de 12 meses, abonamos el 50% de lo pagado"
        ],
        phases: [
            {
                step: "01",
                name: "Diagnóstico y Marca",
                desc: "Revisamos si tienes guía de marca, ordenamos tu identidad y definimos la propuesta de valor y el recorrido de la consulta."
            },
            {
                step: "02",
                name: "Diseño y Desarrollo",
                desc: "Construimos la página en React y configuramos el panel para que gestiones tus contenidos con autonomía."
            },
            {
                step: "03",
                name: "Publicación y Medición",
                desc: "Conectamos dominio, WhatsApp, formulario y GA4 para saber cuántas consultas llegan y desde dónde."
            },
            {
                step: "04",
                name: "Captación (opcional)",
                desc: "Si eliges Captación, activamos campañas en Google o Meta y las optimizamos para bajar el costo por consulta."
            }
        ],

        relatedProjects: ["estudio-brkovic", "claudia-gallardo", "gonzalo-lobos"]
    },
    {
        slug: "empresas-b2b",
        badge: "Plan Empresa",
        title: "Empresa: Web Corporativa + Identidad",
        tabLabel: "Empresa",
        forWho: "Para empresas con 4 o más servicios, equipo o sedes.",
        highlights: [
            "Una página por servicio para aparecer en Google",
            "Logo, colores y tipografías listos",
            "Formularios de cotización y medición",
            "Lista en 4 a 6 semanas"
        ],
        tagline: "Una página por servicio para aparecer en Google y recibir cotizaciones calificadas",
        targetAudience: "Para empresas y profesionales con 4 o más servicios, equipo, sedes o portafolio, o que quieren publicar contenido y posicionar cada servicio en Google.",
        heroText: "Cuando tienes varios servicios, cada uno necesita su propia página para posicionarse en Google y convencer a quien compara. Construimos tu sitio corporativo con identidad ordenada, formularios de cotización y medición de conversiones, listo para sumar campañas cuando lo necesites.",
        seo: {
            title: "Página Web Corporativa para Empresas y Servicios B2B | Expansis Pro",
            description: "Web corporativa en React con una página por servicio, SEO on-page, formularios de cotización y GA4 para empresas en Chile. Desde $850.000 + IVA."
        },
        painPoints: [
            {
                title: "Pérdida de cotizaciones ante competidores más visibles",
                description: "Cuando los gerentes buscan tus servicios en Google, encuentran a tu competencia porque cada uno de sus servicios tiene su propia página posicionada."
            },
            {
                title: "Falta de credibilidad ante comités de compra",
                description: "Un sitio web anticuado o genérico hace dudar a las gerencias sobre tu capacidad para ejecutar contratos de alta envergadura."
            },
            {
                title: "Cero trazabilidad comercial",
                description: "No sabes qué canal atrae cotizaciones reales versus qué esfuerzos solo consumen presupuesto sin generar reuniones de venta."
            }
        ],
        pricing: {
            setup: "Desde $850.000 + IVA",
            setupShort: "Pago único · incluye tu marca",
            monthly: gestionMensual("$90.000")
        },
        deliverables: [
            "Kit de Identidad Esencial: logo vectorizado y sus versiones, paleta de colores, 2 tipografías y guía en PDF (se descuenta si ya tienes guía de marca)",
            "Web Corporativa en React con hasta 8 páginas (Inicio, Nosotros, una página por servicio, Portafolio o Casos, Blog y Contacto)",
            "SEO on-page en cada página para aparecer en Google por cada servicio",
            "Formularios de cotización con calificación de prospectos",
            "Medición de conversiones con GA4 y GTM, y alta en Google Search Console",
            "Panel autogestionable para editar textos, servicios y casos",
            "Hosting corporativo, respaldos y certificado SSL",
            "Entrega en 4 a 6 semanas"
        ],
        phases: [
            {
                step: "01",
                name: "Levantamiento y Marca",
                desc: "Revisamos tu identidad, tus servicios de mayor margen y los criterios con que te evalúan tus clientes corporativos."
            },
            {
                step: "02",
                name: "Arquitectura y Contenidos",
                desc: "Definimos una página por servicio con sus palabras clave y los textos que responden lo que el comprador busca."
            },
            {
                step: "03",
                name: "Desarrollo y Formularios",
                desc: "Construimos la plataforma con carga instantánea y formularios que filtran prospectos calificados."
            },
            {
                step: "04",
                name: "Medición y Captación",
                desc: "Conectamos GA4, GTM y Search Console. Con Captación o Crecimiento, activamos Google Search y Meta para traer cotizaciones."
            }
        ],

        relatedProjects: ["lobos-miniexcavadoras", "2v-express", "estudio-brkovic"]
    },
    {
        slug: "ecommerce",
        badge: "Plan E-commerce",
        title: "E-commerce & Tienda Online",
        tabLabel: "E-commerce",
        forWho: "Para marcas que venden productos en línea.",
        highlights: [
            "Tienda Shopify con Webpay y Mercado Pago",
            "Despachos automáticos por región",
            "Catálogo conectado a Google y Meta",
            "Hasta 25 productos cargados"
        ],
        tagline: "Automatiza tus ventas con pasarelas locales, couriers y catálogo sincronizado",
        targetAudience: "Para marcas comerciales, retail y distribuidores que comercializan productos físicos o digitales a escala.",
        heroText: "Vender en línea exige más que subir fotos a una tienda. Integramos Shopify con Webpay Plus, Mercado Pago, despacho automatizado y sincronización de inventario con Google y Meta Shopping para convertir visitas en transacciones rentables.",
        seo: {
            title: "Desarrollo de Tiendas Online Shopify y E-commerce | Expansis Pro",
            description: "Creación de tiendas online de alto rendimiento en Shopify. Integración de Webpay, couriers y sincronización con Google y Meta Shopping en Chile."
        },
        painPoints: [
            {
                title: "Carritos abandonados sin recuperación",
                description: "Tener tráfico que no completa la compra por falta de pasarelas locales confiables o falta de automatizaciones de rescate por correo."
            },
            {
                title: "Caos en la gestión de stock y despachos",
                description: "Tarificación manual de envíos y desajustes de inventario que terminan en reclamos de clientes y sobrecostos operativos."
            },
            {
                title: "Pauta desconectada del catálogo",
                description: "Invertir en publicidad genérica en lugar de mostrar dinámicamente tus productos en Google Shopping y Meta Commerce."
            }
        ],
        pricing: {
            setup: "Desde $1.200.000 + IVA",
            setupShort: "Pago único según alcance",
            monthly: gestionMensual("Desde $90.000")
        },
        deliverables: [
            "Tienda online completa con arquitectura de alta conversión móvil y de escritorio en Shopify",
            "Configuración y carga inicial de catálogo de hasta 25 productos o variantes principales",
            "Integración de pasarelas de pago chilenas (Webpay Plus y Mercado Pago)",
            "Configuración de reglas de couriers y tarificación automática según zonas de despacho",
            "Sincronización de catálogo con Meta Commerce Manager y Google Merchant Center",
            "Flujo automatizado de recuperación de carritos abandonados por correo electrónico",
            "Medición de ventas y conversiones con GA4 y GTM",
            "Capacitación para administrar productos, promociones y despachos"
        ],
        phases: [
            {
                step: "01",
                name: "Estructura de Catálogo y Checkout",
                desc: "Organizamos categorías, variantes, fichas técnicas y simplificamos los pasos de pago para reducir la fricción de compra."
            },
            {
                step: "02",
                name: "Integraciones de Pago y Despacho",
                desc: "Conectamos Webpay, Mercado Pago y reglas logísticas de despacho según regiones y comunas de Chile."
            },
            {
                step: "03",
                name: "Sincronización de Anuncios",
                desc: "Enlazamos el inventario con Google Shopping y catálogos de Meta para pauta dinámica transaccional."
            },
            {
                step: "04",
                name: "Auditoría de ROAS & Escalamiento",
                desc: "Con Captación o Crecimiento, medimos el retorno de la pauta y escalamos los productos con mayor margen."
            }
        ],

        demo: {
            title: "Tienda demo: artículos varios",
            description: "Una tienda Shopify armada por nuestro equipo para que veas en la práctica cómo funciona: 20 productos en 7 categorías, ofertas, ficha de producto, despacho y pago de prueba.",
            url: "https://pallets-y-lotes-demo.myshopify.com",
            password: "demo2026",
            images: [
                { src: "/assets/images/demo-shopify-portada.webp", alt: "Portada de la tienda demo de artículos varios en Shopify, con beneficios de despacho, retiro, cambios y facturación", caption: "Portada y beneficios" },
                { src: "/assets/images/demo-shopify-ficha.webp", alt: "Ficha de producto con precio de oferta y etiqueta con referencia, estado y dimensiones", caption: "Ficha de producto" },
                { src: "/assets/images/demo-shopify-catalogo.webp", alt: "Catálogo de la tienda demo con filtros por categoría y precio", caption: "Catálogo con filtros" }
            ],
            features: [
                "Fichas con qué incluye, estado y dimensiones",
                "Categorías, ofertas y filtros en el catálogo",
                "Despacho por zona y peso + retiro en tienda",
                "Precios con IVA incluido en pesos chilenos",
                "Consulta por WhatsApp desde cada producto",
                "Diseño de la tienda adaptado a la marca"
            ],
            disclaimer: "Marca, productos y precios ficticios. El pago funciona solo con tarjetas de prueba."
        },

        relatedProjects: ["2v-express"]
    }
];

export const getSolutionBySlug = (slug) => {
    return solutionsData.find((solution) => solution.slug === slug);
};

export const getAllSolutionSlugs = () => {
    return solutionsData.map((solution) => solution.slug);
};
