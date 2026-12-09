/**
 * ============================================================
 * EXPANSIS PRO — FUENTE LOCAL DE RESPALDO (SSoT Fallback)
 * Archivo: faqs.js
 * Descripción: Catálogo canónico de FAQs de contingencia.
 * NOTA DE ARQUITECTURA:
 *  - Este archivo se utiliza cuando la API web no responde.
 *  - Se omiten deliberadamente montos fijos para que las tarifas
 *    se sincronicen dinámicamente o se definan bajo demanda.
 *  - Sin dobles asteriscos (**) en respuesta_bot.
 * ============================================================
 */

const FAQS = [
        // ─────────────────────────────────────────────────────────
        // 01. PROGRAMAS Y ENTREGABLES ESPECÍFICOS
        // ─────────────────────────────────────────────────────────
        {
                id: "faq_sol_marca_personal",
                tags: ["marca-personal-profesionales", "servicios"],
                pregunta: "¿Qué incluye el Plan Presencia?",
                respuesta_web: `Está pensado para profesionales independientes y negocios con una oferta principal o hasta 3 servicios. Incluye:
• Kit de Identidad Esencial: logo vectorizado y sus versiones, paleta de colores, 2 tipografías y guía en PDF. Si ya tienes guía de marca, se descuenta.
• Web One-Page en React: hasta 7 secciones (Inicio, Servicios, Sobre mí, Testimonios, Preguntas y Contacto), carga rápida y diseño adaptado a celulares.
• Panel Strapi CMS: editas textos e imágenes sin tocar código.
• Puntos de contacto: botón de WhatsApp y formulario conectado a tu correo.
• SEO básico y medición con Google Analytics 4 y GTM.
• Dominio y hosting el primer año, con certificado SSL.

La gestión mensual se elige aparte: Mantención (la web al día), Captación (suma Google o Meta Ads) o Crecimiento (dos canales de anuncios y SEO).`,
                respuesta_bot: `El *Plan Presencia* es para profesionales y negocios con una oferta principal o hasta 3 servicios:

• *Kit de Identidad:* logo vectorizado, colores y tipografías (se descuenta si ya tienes guía de marca).
• *Web One-Page en React:* hasta 7 secciones, rápida y adaptada a celulares.
• *Panel Strapi CMS* para editar textos e imágenes.
• *WhatsApp, formulario, SEO básico y GA4.*
• *Dominio y hosting el primer año.*

La gestión mensual la eliges aparte: Mantención, Captación (con anuncios) o Crecimiento. 🚀`
        },

        {
                id: "faq_sol_empresas_b2b",
                tags: ["empresas-b2b", "servicios"],
                pregunta: "¿Qué incluye el Plan Empresa?",
                respuesta_web: `Está pensado para empresas y profesionales con 4 o más servicios, equipo, sedes o portafolio, o que quieren posicionar cada servicio en Google. Incluye:
• Kit de Identidad Esencial: logo vectorizado y sus versiones, paleta, tipografías y guía en PDF. Si ya tienes guía de marca, se descuenta.
• Web Corporativa en React: hasta 8 páginas (Inicio, Nosotros, una página por servicio, Portafolio o Casos, Blog y Contacto).
• SEO on-page en cada página, para aparecer en Google por cada servicio.
• Formularios de cotización calificada: campos corporativos para filtrar spam y prospectos poco serios.
• Medición de conversiones con GA4 y GTM, y alta en Google Search Console.
• Panel autogestionable para editar textos, servicios y casos.

La gestión mensual se elige aparte: Mantención, Captación (Google Search Ads) o Crecimiento (Google + Meta y SEO mensual).`,
                respuesta_bot: `El *Plan Empresa* es para empresas con varios servicios, equipo o sedes:

• *Kit de Identidad* (se descuenta si ya tienes guía de marca).
• *Web Corporativa en React:* hasta 8 páginas, con una página por servicio.
• *SEO on-page* para aparecer en Google por cada servicio.
• *Formularios de cotización* que filtran prospectos reales.
• *GA4, GTM y Search Console.*

La gestión mensual la eliges aparte: Mantención, Captación o Crecimiento. 🏢`
        },

        {
                id: "faq_sol_one_page_o_corporativa",
                tags: ["marca-personal-profesionales", "empresas-b2b", "servicios"],
                pregunta: "¿Cómo sé si necesito una web One-Page o una Corporativa?",
                respuesta_web: `No depende de si eres persona o empresa, sino de cuántas cosas necesitas mostrar y posicionar. Te recomendamos Web Corporativa (Plan Empresa) si se cumple al menos una de estas condiciones:
1. Tienes 4 o más servicios o líneas de negocio.
2. Necesitas aparecer en Google por cada servicio por separado.
3. Vas a publicar contenido: blog, noticias o casos.
4. Tienes equipo, sedes o portafolio que mostrar con detalle.

Si no se cumple ninguna, una One-Page (Plan Presencia) es suficiente. Y si después creces, dentro de los 12 meses siguientes abonamos el 50% de lo pagado por la One-Page al pasar a Corporativa.`,
                respuesta_bot: `Depende de cuántas cosas necesitas mostrar, no de si eres persona o empresa. 🤔

Te conviene *Corporativa* si tienes 4 o más servicios, quieres aparecer en Google por cada uno, vas a publicar contenido o tienes equipo, sedes o portafolio.

Si no, una *One-Page* es suficiente. Y si creces dentro de 12 meses, abonamos el 50% de la One-Page al pasar a Corporativa. ✅`
        },

        {
                id: "faq_sol_ecommerce",
                tags: ["ecommerce", "servicios"],
                pregunta: "¿Qué incluye la solución de \"Ecommerce\"?",
                respuesta_web: `Construimos un ecosistema de venta automatizado sobre Shopify. Incluye:
• Tienda online de alta conversión: Arquitectura transaccional optimizada para navegación móvil y de escritorio.
• Catálogo estructurado: Carga y parametrización inicial de hasta 25 productos o variantes principales.
• Pasarelas de pago locales: Integración con Webpay Plus (Transbank) y Mercado Pago (débito, crédito en cuotas y transferencias).
• Logística automatizada: Reglas de despacho por regiones/comunas o conexión directa con couriers chilenos.
• Catálogos de pauta sincronizados: Enlace automático de inventario con Google Shopping y Meta Commerce Manager.
• Automatizaciones de rescate: Flujos automáticos de recuperación de carritos abandonados por correo electrónico.
• Medición de ventas y conversiones con GA4 y GTM, y capacitación para administrar tu tienda.

Si no tienes guía de marca, sumamos el Kit de Identidad. La gestión de campañas en Google Shopping y Meta se contrata aparte con los planes Captación o Crecimiento.`,
                respuesta_bot: `El programa *E-commerce & Tienda Online* automatiza tu venta digital:

• *Tienda en Shopify:* Arquitectura de alta conversión y carga inicial de hasta 25 productos.
• *Pagos en Chile:* Integración lista con Webpay Plus y Mercado Pago (débito y cuotas).
• *Envíos automatizados:* Integración con couriers locales según regiones.
• *Catálogo publicitario sincronizado* con Google Shopping y Meta Commerce.
• *Correos de carritos abandonados* automáticos y medición en GA4.

Las campañas se suman con los planes *Captación o Crecimiento*. 🛒`
        },

        {
                id: "faq_tec_filtro_cotizaciones_reales_b2b",
                tags: ["empresas-b2b", "leads", "seguridad"],
                pregunta: "¿Cómo se asegura que las cotizaciones sean de empresas reales?",
                respuesta_web: `Implementamos una estrategia de filtrado en dos frentes:
1. En la Web (UX y Validación): Estructuramos formularios con validación corporativa que exigen RUT de empresa, cargo del solicitante, correo institucional y requerimiento específico, descartando consultas informales.
2. En Google Ads: Configuramos listas rigurosas de palabras clave negativas para excluir términos como 'gratis', 'cursos', 'empleo', 'tesis' o 'manuales', concentrando el 100% de los clics pagados en directores y gerentes de compras con intención transaccional real.`,
                respuesta_bot: `Aplicamos un *doble filtro de calificación*:

1️⃣ *En la web:* Formularios que exigen campos corporativos (RUT empresa, cargo y requerimiento específico).
2️⃣ *En Google Ads:* Excluimos mediante palabras clave negativas búsquedas de empleo, estudiantes o servicios gratuitos, asegurando que solo coticen tomadores de decisión. 🎯`
        },

        {
                id: "faq_eco_pagos_chile",
                tags: ["ecommerce", "pagos"],
                pregunta: "¿La tienda soporta pagos con tarjetas de débito y crédito en Chile?",
                respuesta_web: `Sí. Dejamos operativas las pasarelas estándar de la industria financiera en Chile: Webpay Plus (Transbank) y Mercado Pago.

Tu e-commerce podrá procesar pagos con tarjetas de débito (Redcompra), crédito bancario (con y sin cuotas) y transferencias bancarias directas, con liquidación automática y segura hacia la cuenta bancaria de tu empresa.`,
                respuesta_bot: `Sí, totalmente. Dejamos operativas las pasarelas estándar de Chile: *Webpay Plus (Transbank) y Mercado Pago*.

Tus clientes podrán comprar con tarjetas de débito Redcompra, crédito en cuotas y transferencias seguras, con depósito directo a tu cuenta bancaria. 💳🇨🇱`
        },

        {
                id: "faq_eco_costos_envio_regiones",
                tags: ["ecommerce", "despachos"],
                pregunta: "¿Cómo se calculan los costos de envío para regiones?",
                respuesta_web: `Dependiendo de tu volumen operativo, configuramos dos alternativas:
• Tarifas por zonas: Tablas automatizadas de tarifas fijas o por rangos de peso diferenciadas por región y comuna (Santiago y regiones).
• Couriers automatizados: Integración con aplicaciones de operadores logísticos chilenos (como Starken, Chilexpress, Blue Express o Envíame) para tarificar dinámicamente el despacho en tiempo real durante el checkout según las dimensiones del paquete y destino.`,
                respuesta_bot: `Configuramos dos métodos según tu logística:

• *Tarifas por zonas:* Valores automáticos por comuna o región según peso o monto de compra.
• *Couriers integrados:* Conexión con servicios como *Starken, Chilexpress o Blue Express* para calcular el envío en tiempo real durante el pago. 📦🚚`
        },

        {
                id: "faq_eco_costo_shopify",
                tags: ["ecommerce", "tarifas", "plataforma"],
                pregunta: "¿Quién asume el costo mensual de la plataforma Shopify?",
                respuesta_web: `El costo de suscripción mensual de Shopify lo asume y paga directamente el cliente a la plataforma mediante su propia tarjeta.

Esto asegura que la tienda, el catálogo y la base de datos de compradores pertenezcan legalmente a tu empresa. Los honorarios de Expansis Pro corresponden a los servicios profesionales de arquitectura, mantención técnica, optimización de catálogo y gestión de campañas de venta.`,
                respuesta_bot: `El plan mensual de Shopify lo abona directamente el cliente a la plataforma con su tarjeta.

Esto garantiza que la titularidad legal de tu tienda sea tuya al 100%. Nuestros honorarios cubren la ingeniería, el soporte técnico y la gestión comercial de ventas. 🛒`
        },

        {
                id: "faq_fin_solo_web_sin_pauta",
                tags: ["marca-personal-profesionales", "empresas-b2b", "servicios"],
                pregunta: "¿Si solo necesito hacer una página web y no necesito pauta cómo se gestiona?",
                respuesta_web: `Es la forma más simple de partir. Pagas el Setup del plan (la web y, si hace falta, el Kit de Identidad) y eliges la gestión mensual de Mantención, que no incluye anuncios.

La Mantención cubre hosting, respaldos, actualizaciones, seguridad, hasta 2 cambios de contenido al mes y soporte por WhatsApp. Cuando quieras empezar a captar clientes con anuncios, pasas a Captación o Crecimiento sin rehacer nada.`,
                respuesta_bot: `¡Totalmente viable! Pagas el *Setup de la web* y eliges la gestión mensual de *Mantención*, que no incluye anuncios.

Cubre hosting, respaldos, seguridad, cambios menores y soporte. Cuando quieras anuncios, pasas a *Captación o Crecimiento*. 💻`
        },

        {
                id: "faq_fin_inversion_publicidad",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "facturacion", "pauta"],
                pregunta: "¿La inversión de publicidad va incluida en la mensualidad?",
                respuesta_web: `No. La gestión mensual (Captación o Crecimiento) cubre exclusivamente los servicios profesionales de Expansis Pro: mantención de la web, gestión y optimización de campañas, creativos e informes.

El saldo para circular tus anuncios en redes o buscadores se abona directamente por el cliente a las plataformas (Google Ads o Meta Ads) mediante tarjeta corporativa propia. Esto garantiza que no existan comisiones ocultas de intermediación y que la factura publicitaria salga a nombre de tu empresa.`,
                respuesta_bot: `No. La gestión mensual cubre nuestros honorarios: mantención de la web, gestión de campañas, creativos e informes.

El saldo para pauta lo pagas tú directamente a *Google o Meta* con tu tarjeta según el presupuesto que definamos. Así no pagas sobrecargos ni comisiones de intermediación. 💡`
        },

        {
                id: "faq_fin_quien_paga_pauta",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "pauta", "facturacion"],
                pregunta: "¿Quién paga la pauta en Meta Ads y Google Ads?",
                respuesta_web: `La pauta la paga directamente el cliente. Vinculamos tu tarjeta de crédito o débito corporativa al Administrador Comercial de Meta y a la cuenta de Google Ads.

Bajo este modelo:
1. Mantienes el control financiero total sobre cuánto gastas día a día.
2. Google y Meta emiten las facturas publicitarias directamente a la razón social de tu empresa para respaldar tu gasto tributario.
3. No pagas márgenes inflados de agencia sobre tu propio presupuesto de inversión.`,
                respuesta_bot: `La paga el cliente directamente a las plataformas tecnológicas (*Google Ads o Meta Ads*) vinculando su propia tarjeta corporativa.

Esto te asegura transparencia absoluta: tú controlas el presupuesto diario y las plataformas te emiten la factura publicitaria directo a tu RUT. 💳`
        },

        {
                id: "faq_fin_compromiso_dos_meses",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "pauta", "condiciones"],
                pregunta: "¿Por qué el compromiso es de dos meses?",
                respuesta_web: `El compromiso inicial de 60 días responde a una necesidad técnica de los algoritmos publicitarios:
• Fase de Aprendizaje (Learning Phase): Durante las primeras semanas, la inteligencia artificial de Meta y Google requiere recopilar un volumen mínimo de eventos de conversión para aprender qué perfil exacto de usuario responde a la oferta.
• Calibración y Estabilización: Durante el segundo mes, con datos consolidados, se eliminan los anuncios menos eficientes y se concentran las pujas en las palabras clave y creativos más rentables, reduciendo de forma tangible el Costo por Lead (CPL) o maximizando el ROAS.

Evaluar una estrategia de adquisición en menos de 60 días conduce a conclusiones sesgadas e interrumpe el ciclo de maduración de la data.`,
                respuesta_bot: `Los *60 días de compromiso inicial* son una ventana técnica obligatoria:

Los algoritmos de IA de Google y Meta necesitan las primeras semanas para salir de la *fase de aprendizaje*, recopilar datos de conversión y perfilar al comprador ideal. En el segundo mes es donde estabilizamos y reducimos el costo por prospecto calificado. 📈`
        },

        {
                id: "faq_fin_que_es_mantencion",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "mantencion", "servicios"],
                pregunta: "¿Qué diferencia hay entre Mantención, Captación y Crecimiento?",
                respuesta_web: `Son los tres planes de gestión mensual. Son iguales para cualquier cliente y cada uno incluye el anterior:
1. Mantención: hosting, respaldos, actualizaciones, seguridad, hasta 2 cambios de contenido al mes y soporte por WhatsApp. El valor depende del tamaño del sitio (One-Page o Corporativa).
2. Captación: todo lo de Mantención más la gestión de Google Ads (o Meta Ads), optimización semanal de palabras clave y negativas, e informe mensual de consultas y costos.
3. Crecimiento: todo lo de Captación más un segundo canal de anuncios (Google y Meta) y SEO mensual con contenidos optimizados y seguimiento en Search Console.

La pauta publicitaria no está incluida en ningún plan: se paga directo a Google o Meta.`,
                respuesta_bot: `Son los 3 planes de gestión mensual, y cada uno incluye el anterior:

1️⃣ *Mantención:* hosting, respaldos, seguridad, cambios menores y soporte.
2️⃣ *Captación:* + gestión de Google Ads (o Meta), optimización semanal e informe mensual.
3️⃣ *Crecimiento:* + segundo canal de anuncios y SEO mensual.

La pauta se paga aparte, directo a Google o Meta. ⚙️`
        },

        {
                id: "faq_fin_puedo_no_pagar_mantencion",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "mantencion", "condiciones"],
                pregunta: "¿Puedo no pagar la gestión mensual?",
                respuesta_web: `Captación y Crecimiento tienen un mínimo de 2 meses para estabilizar las campañas. Cumplido ese plazo, puedes bajar a Mantención o pausar la gestión de anuncios cuando quieras.

La Mantención es la que mantiene tu web online, segura y al día. Como eres dueño absoluto de tu web, código y cuentas de anuncios, también puedes llevar el sitio a tu propio servidor y administrarlo por tu cuenta, sin costos de salida ni penalizaciones.`,
                respuesta_bot: `*Captación y Crecimiento* tienen un mínimo de 2 meses. Después puedes bajar a *Mantención* o pausar los anuncios cuando quieras.

Al ser dueño del 100% de tu código y accesos, también puedes llevar la web a tu propio servidor, sin contratos de amarre. ✅`
        },

        {
                id: "faq_fin_sin_pauta_corre_mantencion",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "mantencion", "pauta"],
                pregunta: "¿Qué pasa si no tengo pauta publicitaria, corre la mantención mensual?",
                respuesta_web: `Si no vas a hacer campañas, no pagas gestión de anuncios. Eliges el plan de Mantención, que cubre solo lo que tu web necesita para seguir rápida y segura: hosting, certificados SSL, respaldos, actualizaciones, cambios menores y soporte.

Cuando decidas invertir en anuncios, pasas a Captación o Crecimiento.`,
                respuesta_bot: `Si no haces pauta, no pagas gestión de anuncios: quedas en el plan de *Mantención*, que mantiene tu web rápida y segura en la nube.

Cuando quieras anuncios, pasas a *Captación o Crecimiento*. 🛡️`
        },

        {
                id: "faq_fin_un_mes_sin_presupuesto_pauta",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "pauta", "mantencion"],
                pregunta: "¿Qué pasa si un mes no tengo presupuesto para financiar la pauta?",
                respuesta_web: `La inversión en pauta es 100% flexible y la controlas tú. Si tu empresa enfrenta un mes de menor liquidez, puedes pausar o reducir a cero la inversión en Google o Meta directamente desde tu cuenta publicitaria, sin que las plataformas te cobren multas.

Durante ese mes, nuestra gestión se mantiene para sostener la web, revisar la estructura de las campañas y dejar listos los anuncios y audiencias para que vuelvas a encender la captación cuando lo estimes conveniente. Si la pausa va a ser larga, puedes bajar a Mantención una vez cumplido el mínimo de 2 meses.`,
                respuesta_bot: `No pasa nada grave. El presupuesto de pauta es *100% flexible*: puedes pausar tus campañas en Google o Meta desde tu panel en cualquier momento sin penalizaciones.

Nuestra gestión sigue activa cuidando tu web y dejando listos los anuncios para cuando decidas reactivar la inversión. Si la pausa es larga, puedes bajar a *Mantención*. 👍`
        },

        {
                id: "faq_tec_editar_textos_fotos",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "autoadministrable"],
                pregunta: "¿Puedo editar mis textos y fotos después de entregada la página?",
                respuesta_web: `Sí, con total autonomía. Diseñamos nuestras plataformas con paneles de administración desacoplados del código fuente:
• Plan Presencia: Conectamos React con Strapi CMS, permitiendo actualizar biografía, especialidades, tarifas y fotos en un entorno limpio.
• Plan Empresa: Dispones de panel autogestionable estructurado para modificar contenidos corporativos, casos de estudio y testimonios.
• E-commerce: Administras todo el inventario, descripciones de producto, promociones y despachos directamente desde Shopify.

Todo esto sin riesgo de desconfigurar el diseño o alterar la velocidad de carga (WPO).`,
                respuesta_bot: `Sí, absolutamente. Te entregamos un panel autoadministrable moderno (*Strapi CMS* en React o el panel de *Shopify* en ecommerce).

Podrás modificar textos, fotos, tarifas o productos en segundos, con total autonomía y sin riesgo de romper el diseño visual. 🎛️`
        },

        {
                id: "faq_tec_negociar_con_logo_guardado",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "branding", "tarifas"],
                pregunta: "¿Tengo un logo guardado, sirve para poder negociar precio?",
                respuesta_web: `Sí, si cumple con lo necesario para construir la web. Todos nuestros planes incluyen el Kit de Identidad Esencial, que se descuenta del Setup si ya tienes:
1. Logo en vector (SVG, AI, EPS o PDF editable), no solo un PNG o una foto.
2. Versión del logo para fondo claro y para fondo oscuro.
3. Paleta de colores con códigos (HEX o RGB).
4. Tipografías definidas.

Si te falta alguno, el Kit los resuelve antes de diseñar la web, para que el sitio no se atrase ni se diseñe sobre supuestos.`,
                respuesta_bot: `¡Sí! Si ya tienes *logo en vector, versiones para fondo claro y oscuro, paleta de colores con códigos y tipografías definidas*, descontamos el Kit de Identidad del Setup.

Si te falta alguno, el Kit lo resuelve antes de diseñar tu web. 🎨`
        },

        {
                id: "faq_tec_que_pasa_si_ya_tienen_web",
                tags: ["marca-personal-profesionales", "empresas-b2b", "ecommerce", "migracion"],
                pregunta: "¿Qué pasa si ya tenemos un sitio web?",
                respuesta_web: `En la sesión de diagnóstico inicial auditamos técnicamente tu sitio actual.

Evaluamos tres factores: velocidad de carga real (WPO), experiencia móvil y correcta telemetría de conversión:
• Si tu web actual está desarrollada en WordPress u otro CMS con plantillas pesadas que tardan más de 3 segundos en abrir, recomendamos migrar a React o Shopify para evitar desperdiciar el presupuesto de anuncios por fuga de visitantes.
• Si tu sitio web actual cumple con los estándares técnicos y tiene una arquitectura rápida y sólida, podemos prescindir del desarrollo desde cero y enfocarnos en optimizar los formularios, la analítica y la pauta publicitaria.`,
                respuesta_bot: `Lo auditamos técnicamente en el diagnóstico inicial. 🔍

Si tu web actual es lenta, inestable o está hecha en plantillas saturadas que hacen rebotar a las visitas, te recomendaremos migrar a *React o Shopify* para proteger la inversión publicitaria. Si tu sitio ya está bien construido y vuela, nos enfocamos directo en la estrategia de captación y pauta. 🚀`
        }
];

// src/data/faqsData.js (al final del archivo)

// Función para obtener las FAQs asociadas a una solución por su tag / slug
export const getFaqsBySolutionSlug = (slug) => {
        if (!slug) return [];
        return FAQS.filter(faq =>
                Array.isArray(faq.tags) && faq.tags.includes(slug.toLowerCase().trim())
        );
};

// Exportación nombrada para APIs y utilidades
export const faqsData = FAQS;

// Exportación por defecto para la página general /faq
export default FAQS;

// Compatibilidad con entornos CommonJS si aplica
