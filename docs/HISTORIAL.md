# Historial del proyecto

> **Para la IA:** lee primero la sección **1. Estado actual** y solo si hace falta la **2. Decisiones importantes**. No necesitas revisar todo el repositorio. Las secciones 3 y 4 son consulta puntual.
>
> **Regla de actualización:** este archivo se actualiza antes de cada push o merge a GitHub mediante un commit atómico (`docs(historial): registra <cambio>`). Si el cambio no está aquí, para la IA no existe.

---

## 1. Estado actual

_Máximo ~15 líneas. Se reescribe en cada actualización, no se acumula._

- **Proyecto:** ecommerce (tienda de mascotas) — **Market-Pet**: Tienda de artículos para mascotas en Chile
- **Repositorio:** https://github.com/JCarvajalLab/astro-tienda-mascotas
- **Última actualización:** 2026-11-22
- **Fase activa:** `phase/04-server-db`
- **Rama de trabajo:** `phase/04-server-db`
- **Último commit relevante:** feat(api): implementa autenticacion HTTP-only, catalogo y validacion de ordenes en servidor SSR
- **Despliegue:** servidor local Astro SSR (`@astrojs/node`) activo en http://localhost:4321/ + `0` vulnerabilidades en `npm audit`
- **Qué funciona:** Marca **Market-Pet**, Astro **7.4.13 SSR** (`@astrojs/node` standalone) + `@neondatabase/serverless` **1.2.1**, esquema SQL PostgreSQL (`db/schema.sql`) con seed `npm run db:init`, autenticación SSR con `scryptSync` + cookies HMAC-SHA256 HTTP-only `SameSite=Lax`, endpoints `/api/productos`, `/api/auth/{login,register,logout,me}` y `/api/ordenes` (recalculando precios, stock, cupón, Neto e IVA 19% en servidor y emitiendo `folioBoleta` + `codigoSeguimiento`), conectados con `/auth/login` y `/checkout`.
- **Qué está en progreso:** Fase 4: conexión real del usuario con su `DATABASE_URL` gratuita de Neon (`npm run db:init`), prueba de persistencia en Neon y auditoría cruzada de seguridad pre-merge a `develop`.
- **Bloqueos o problemas conocidos:** falta únicamente que el usuario pegue su `DATABASE_URL` de Neon en `.env` (respaldo local en servidor con Content Collections ya operativo en dev mientras no exista `.env`).
- **Siguiente paso concreto:** Crear el proyecto gratuito en Neon, copiar `DATABASE_URL` y `SESSION_SECRET` en `.env`, ejecutar `npm run db:init` y validar escritura real de usuarios/órdenes en PostgreSQL antes de cerrar la Fase 4 hacia `develop`.

## 2. Decisiones importantes

_Una línea por decisión. Evita que la IA proponga de nuevo algo ya descartado._

| Fecha | Decisión | Motivo | Alternativas descartadas |
|-------|----------|--------|--------------------------|
| 2026-11-11 | Usar Astro 5+ con JavaScript y Tailwind CSS v4 | Sitios rápidos, costo cero de despliegue y menor complejidad sin TypeScript ni frameworks extra | React/Next.js, Vue/Nuxt, Django |
| 2026-11-11 | Adaptar especialistas a `.agents/skills/*/SKILL.md` | Descubrimiento automático y carga bajo demanda (Progressive Disclosure) en Gemini / Antigravity | Archivos planos sin autodescubrimiento |
| 2026-11-16 | Hardening HTTP `public/_headers` desde Fase 1 | Prevenir clickjacking, MIME sniffing y ataques XSS desde el inicio en Cloudflare Pages | Dejar la seguridad HTTP como remediación final |
| 2026-11-16 | Imágenes en `src/assets/` con dimensiones explícitas | Optimización automática a WebP/AVIF y prevención total de CLS | Usar `public/` o `<img>` sin optimizar |
| 2026-11-16 | Open Graph (`og:image`) estrictamente en PNG/JPG | Redes sociales (WhatsApp, LinkedIn, X, Discord) no renderizan previsualizaciones en `.svg` | Usar `.svg` en metaetiquetas de compartir |
| 2026-11-16 | Script inline anti-FOUC en `<head>` | Evitar parpadeos blancos molestos al recargar el sitio con tema oscuro activo | Cargar tema mediante scripts diferidos o asíncronos |
| 2026-11-16 | Validación estricta en servidor y secretos sin `PUBLIC_` | Integridad transaccional de órdenes/precios y protección de credenciales en GitHub | Confiar en cálculos del cliente o exponer claves en repo |
| 2026-11-16 | Enriquecer skill `ux-ui` con principios de `frontend-design` | Evitar diseños genéricos ("AI slop"), aportar dirección de arte intencional, tipografía con carácter y diseño de estados completos en el ecommerce | Mantener skill genérica o reemplazar perdiendo reglas de accesibilidad y subagente browser |
| 2026-11-16 | Transparencia obligatoria de skills en respuestas e historial | El usuario debe saber siempre qué skill intervino y qué aporte realizó en cada tarea, asegurando que se activen activamente | Respuestas genéricas sin identificar qué skill ejecutó el trabajo |
| 2026-11-16 | Modo claro por defecto y Navbar en 2 niveles con mega-menú | Experiencia ecommerce estándar de alta conversión: buscador siempre visible, selector de despacho por comuna (Chile) y navegación por subcategorías en hover | Navbar plano simple o forzar modo oscuro por preferencias del sistema operativo |
| 2026-11-16 | `@custom-variant dark` para desacoplar Tailwind v4 del tema de Windows | En Tailwind v4 `dark:` activa por media query del SO; con variant custom solo activa si se inyecta clase explícita | Permitir que Windows fuerce modo nocturno no deseado |
| 2026-11-16 | Modal dinámico de Región/Comuna según referencia de retail | Flujo estándar de supermercado/retail chileno (Lider/Jumbo/Falabella) con selects en cascada y persistencia | Dropdown plano sin selects en cascada |
| 2026-11-16 | Sistema 60-30-10 con Rojo como acento de conversión principal | Equilibrio visual perfecto: 60% lienzo luminoso, 30% estructura neutra legible, 10% rojo de alta conversión para botones de compra y badges | Usar rojo en el 60% saturando la interfaz o usar fondos negros |
| 2026-11-16 | Opción 1 "Retail Carmín" como identidad oficial y botón de tema restaurado | Aprobación del usuario para la paleta definitiva 60-30-10 y restauración del botón de tema (sol/luna) en el Header | Mantener barras temporales de comparación o servidores de prueba múltiples |
| 2026-11-16 | Renombrar marca a Market-Pet y posponer modo nocturno | Ajuste a branding preferido por el usuario y simplificación de la interfaz en Fase 1 | Mantener nombre anterior o forzar botón de tema en header |
| 2026-11-16 | Hero Carousel moderno + Headings circulares de categorías | Inspirado en Bootstrap 5 Carousel y tiendas chilenas de mascotas (Belcando/Catit/Packs) con JS nativo puro | Hero estático o sliders dependientes de librerías externas pesadas |
| 2026-11-16 | Segmentación visual: Textos HTML a la izquierda y fotos IA a la derecha | Permite modificar ofertas y textos libremente sin alterar la gráfica, optimizando fotos a WebP con astro:assets | Generar banners estáticos con texto horneado en la imagen |
| 2026-11-16 | Fondo expandido a sangre (Generative Expand) en Hero Carousel | La fotografía abarca el 100% del fondo del banner sin marcos ni cajas aisladas, fusionándose con degradados | Mantener tarjetas rectangulares flotantes con marcos |
| 2026-11-16 | Retiro de pills flotantes redundantes en carrusel | Al expandirse la fotografía a sangre, los pills aislados sobraban; se despejó el lado derecho para lucir la escena | Mantener etiquetas secundarias flotando sobre la imagen |
| 2026-11-16 | Barra de beneficios comerciales y fotos realistas en categorías | Inspirado en retail chileno (Delivery Gratis/Express/Retiro/Asesoría) y sustitución de emojis por fotos reales WebP | Categorías con párrafos de relleno y emojis simples |
| 2026-11-17 | Sliders compactos de Ofertas y Novedades (5 productos/vista) | Optimización del espacio vertical en home: carruseles horizontales con navegación suave por flechas y 10 fotos IA | Grillas verticales grandes que ocupaban demasiado espacio |
| 2026-11-17 | Banners comerciales por Etapa de Vida (Cachorros/Gatitos, Adultos, Seniors) | Segmentación por edad con tarjetas visuales, patrón de huellitas, CTAs directos y redirección hacia secciones de catálogo | Agrupar todo en un catálogo plano sin segmentación por edad |
| 2026-11-17 | Rediseño de fondos en banners por etapa de vida | Sustitución de fondos planos por patrones vectoriales de patitas y corazones, botón "COMPRAR" coral con sombra de elevación y difuminado suave de bordes en fotografías | Fondos planos con cortes duros o recuadros visibles |
| 2026-11-17 | Sustitución de bloque de garantías por Banner Emocional de Catálogo | Mayor tracción y conversión: reemplaza 3 cajas de texto estáticas por un banner con 4 arcos de mascotas expresivas (Beagle, gatos, Corgi) y botón CTA "Ver todo el catálogo" con icono circular | Mantener 3 tarjetas de texto plano redundantes con la TrustBar |
| 2026-11-17 | Eliminación de líneas de división horizontales en home | Adopción de principios de diseño UX/UI modernos: separación limpia por espacio en blanco y ritmo visual en vez de bordes artificiales que cortaban el flujo | Mantener líneas grises divisorias rígidas entre secciones |
| 2026-11-17 | Expansión a ancho completo (Full-width) en Banner Emocional de Catálogo | Aprovechar el ancho de pantalla eliminando max-w-7xl, agrandando los arcos a escala heroica (hasta 240x336px) y llevando las mascotas a los extremos laterales | Confinar el banner en 1280px dejando amplios vacíos blancos a los costados |
| 2026-11-17 | Tarjeta VIP Club Market-Pet (Newsletter con Cupón $5.000) | Rediseño en tarjeta split flotante con degradado profundo, fotografía de bienvenida con voucher y beneficios destacados | Barra roja plana y centrada monótona sin fotografía ni tracción visual |
| 2026-11-17 | Expansión a ancho completo de Club Newsletter y retiro de badge en foto | Ocupar todo el ancho visual disponible (w-full) con padding fluido y dejar la foto de las mascotas 100% limpia sin recuadros de texto superpuestos | Mantener tarjeta acotada en 1280px con badge artificial sobre las patas de las mascotas |
| 2026-11-17 | Redefinición de copy en bloque de comunidad y cupón transparente | Titular empático centrado en la comunidad ("Únete a nuestra comunidad de amantes de las mascotas"), beneficio claro de $5.000 y disclaimer transparente de compras sobre $40.000 | Titular confuso o sin condiciones claras de retail |
| 2026-11-17 | Footer moderno con redes sociales y medios de pago integrados | Experiencia retail profesional (Chewy/Falabella): 5 canales sociales con hovers de marca distintivos, navegación comercial clara y sellos de confianza de pago en Chile | Footer plano monocromático sin canales sociales ni sellos de pago |
| 2026-11-17 | Enfoque de redes en Instagram, Facebook y WhatsApp oficial | Concentrar presencia en los 3 canales de mayor conversión en retail chileno y sustitución del icono genérico por el logotipo vectorial oficial de WhatsApp | Mantener TikTok y YouTube o usar iconos de chat genéricos |
| 2026-11-17 | Variantes de Navbar y Laboratorio /preview-navbars | Permitir evaluar las 3 opciones cromáticas de cabecera simultáneamente y probarlas en la Home sin alterar la base | Forzar una única cabecera sin test de usuario |
| 2026-11-17 | Navbar Warm Biscuit como predeterminado y variantes de Footer | Adopción de estética boutique orgánica acogedora en cabecera y creación de 4 alternativas cromáticas para el cierre de página en el laboratorio | Forzar footer oscuro rígido sin explorar simetría cálida |
| 2026-11-17 | Simetría cálida total: Navbar y Footer en Warm Biscuit | Armonía visual integral de apertura y cierre de página en tonos orgánicos y eliminación de rutas de preview | Dejar footer en tono discordante o mantener páginas de pruebas |
| 2026-11-17 | Lienzo cálido Warm Biscuit (#FAF7F2) y transición fluida a Footer | Eliminar choque térmico con blanco frío, aportar relieve tridimensional a las tarjetas de productos y eliminar franja blanca residual sobre el footer | Fondo blanco plano con cortes duros |
| 2026-11-17 | Unificación de lienzo cálido en todas las secciones intermedias | Retirar clases bg-white y via-white en categorías, sliders y banner de catálogo para que el fondo fluya de forma 100% continua en toda la web | Dejar fondos blancos aislados fragmentando la página |
| 2026-11-17 | Cierre de Fase 1 e inicio de Fase 2 (Catálogo & Contenido) | Consolidación de identidad visual completa (Setup, Navbar, Footer, Hero, Banners, ritmo y lienzo cálido); merge a develop y main; apertura de rama `phase/02-catalog` | Acumular cambios sin cerrar fase formalmente |
| 2026-11-17 | Content Collections con Astro 5 loader glob y JSON | Modelado tipado de productos con Zod y schema({ image }) para validación de datos y optimización de imágenes locales con astro:assets | Cargar datos en arrays dentro de componentes .astro |
| 2026-11-18 | Página 404 animada de fantasmas unificada | Reutilizar la ilustración SVG animada con CSS de los proyectos anteriores adaptada a la estética retail cálida de Market-Pet | Mensaje 404 estático genérico del navegador |
| 2026-11-18 | Páginas de detalle con getStaticPaths y Content Layer | Renderizado dinámico de fichas de producto (/producto/[slug]) con selector de cantidad, breadcrumbs, especificaciones y productos relacionados | Páginas de producto manuales o vistas en modales |
| 2026-11-18 | Modo nocturno programado al inicio de Fase 3 | Probar la alternancia de tema claro/oscuro sobre todo el catálogo y carrito consolidado | Forzar modo oscuro anticipadamente sin catálogo o posponerlo a la fase final |
| 2026-11-18 | Vistas dinámicas de catálogo y categorías con filtros JS nativo | Navegación comercial fluida por especie (perros, gatos) y categoría sin recargas pesadas | Catálogo rígido plano sin filtros ni páginas por categoría |
| 2026-11-18 | Botones de compra inclusivos y accesibles con texto explícito | Reemplazar el botón circular '+' ambiguo por un botón prominente con icono de carrito y texto explícito 'Agregar' / 'Agregar al carrito', accesible para todas las edades | Mantener icono '+' minimalista poco intuitivo para adultos mayores |
| 2026-11-18 | Ampliación de catálogo a 20 productos con packs reales y regulares | Incorporar 5 combos de bienvenida/ahorro y 5 productos esenciales sin descuento para contraste comercial realista | Catálogo limitado donde el 100% de los productos tenían ofertas artificiales |
| 2026-11-18 | Barra de búsqueda reactiva y filtros combinados en catálogo | Input de búsqueda en vivo por texto (nombre, categoría, tipo) combinado con píldoras de filtros rápidos y URL query params | Filtrado exclusivo por botones sin caja de búsqueda textual |
| 2026-11-18 | Búsqueda estricta por nombre de producto y anclas en Header | Aislar la búsqueda al nombre exacto del producto (sin mezclar categoría ni especie que se filtran en botones) y unificar Farmacia/Pequeñas Mascotas con anclas locales | Búsqueda difusa que traía toda la categoría al escribir una especie |
| 2026-11-18 | Búsqueda tolerante a tildes y navegación por Etapas de Vida | Normalización NFD para buscar sin respetar tildes ('arnes' = 'Arnés'), reemplazo de Pequeñas Mascotas por Mascotas por etapas de vida (Cachorros, Adultos, Seniors) y ancla #ofertas en Ofertas Flash | Forzar escritura exacta con tildes y enlaces rotos sin productos |
| 2026-11-18 | Mega-menú desplegable en Header con scoped CSS (hover & focus-within) | Resolver recorte de overflow-x-auto con md:overflow-visible y garantizar despliegue fluido con animación y teclado | Usar Tailwind group-hover arbitrario sin soporte en v4 o scripts complejos |
| 2026-11-18 | Laboratorio comparativo de Mega-Menús (/preview-megamenu) | Evaluar dos composiciones modernas de subcategorías (Vitrina Split vs Grilla Modular) sin alterar la cabecera activa | Forzar una única composición sin test visual del usuario |
| 2026-11-18 | Eliminación total de emojis en subcategorías de navegación | Erradicar emojis infantiles que denotan aspecto genérico o IA, reemplazándolos por tipografía con jerarquía editorial o micro-SVGs monocromáticos | Mantener emojis coloridos en listas de enlaces |
| 2026-11-18 | Aprobación e implementación de Opción 1B en Header oficial | Adopción de la Vitrina Híbrida Split Showcase con micro-SVGs monocromáticos, fotos de producto reales y eliminación de emojis en todas las categorías | Menús de lista plana o menús con emojis |
| 2026-11-18 | Rutas dedicadas y filtros para Accesorios, Farmacia, Ofertas y Mascotas | Cada pestaña del Header y enlace 'Ver todo en...' redirige a su colección filtrada exacta en vez del catálogo genérico | Mandar todas las categorías secundarias a /catalogo sin filtrar |
| 2026-11-18 | Barras de búsqueda en categorías y optimización de Mascotas por etapas | Integrar buscador reactivo en todas las categorías y enfocar Mascotas en Perros y Gatos por Etapas (Cachorros/Adultos/Seniors) eliminando Colecciones Especiales redundantes | Forzar al usuario a volver a /catalogo para buscar o sobrepoblar Mascotas duplicando el catálogo |
| 2026-11-18 | Eliminación de dobles nombres anglos (Puppy/Kitten) y filtros contextuales por especie | Usar nombres limpios en español ('Cachorros' y 'Gatitos') y activar el filtro de perro (?pet=perros) automáticamente al acceder desde la sección canina | Mantener etiquetas redundantes en inglés o mezclar productos felinos y caninos sin filtro activo |
| 2026-11-18 | Creación de rutas dedicadas /suplementos y /dermocosmetica tras auditoría exhaustiva | Garantizar que cada subcategoría del Header dirija a su colección exacta (ej. Glucosamina a /suplementos, fuentes a /hidratacion, ofertas a /ofertas) en vez de categorías equivocadas | Desviar suplementos articulares a 'seniors' o desviar fuentes a 'smart-pet' |
| 2026-11-18 | Menú Drawer móvil (Offcanvas) con acordeones táctiles en vez de barra horizontal | Ocultar barra desktop en móviles (evitando desbordamiento) e implementar menú lateral deslizante con acordeones táctiles para smartphones | Mantener scroll horizontal apretado de pestañas con menús flotantes rotos en móviles |
| 2026-11-18 | Desplazamiento discreto adaptativo en carruseles de producto (1 tarjeta en móvil) | En móviles avanzar 1 producto por clic (ancho de tarjeta + gap) en lugar de saltar el 85% del contenedor o 5 productos de golpe, manteniendo contexto visual y alineación perfecta con snap-start | Desplazamientos arbitrarios por porcentaje o avanzar 5 productos a la vez en pantallas reducidas |
| 2026-11-18 | scroll-snap-stop always y swipe táctil unitario en carruseles móviles | Forzar detención obligatoria por tarjeta en CSS e interceptar gestos táctiles swipe (touch) con scrollBy controlado para que ni el arrastre táctil ni las flechas puedan saltar 5 productos en móviles | Confiar exclusivamente en eventos de click o permitir que la inercia táctil nativa desplace múltiples tarjetas sin freno |
| 2026-11-18 | Cierre de Fase 2 e inicio de Fase 3 (Carrito Interactivo & Modo Nocturno) | Consolidación de catálogo completo (Content Collections Zod, 22 productos, rutas dinámicas, búsqueda reactiva, drawer móvil y carruseles adaptados); merge a develop y main; apertura de rama phase/03-cart | Acumular cambios de carrito en la rama de catálogo |
| 2026-11-18 | Modo nocturno integral con toggle interactivo y calibración visual completa | Alternancia fluida Sol/Luna en desktop y móvil con persistencia en localStorage, anti-FOUC síncrono y soporte de contraste alto en todo el catálogo y fichas de producto | Posponer modo oscuro hasta después del checkout o forzar modo oscuro por CSS del SO |
| 2026-11-18 | Adopción de Awesome Design MD y laboratorio de paletas nocturnas | Establecer contrato formal de diseño en DESIGN.md y dotar al ecommerce de un widget interactivo con 4 paletas nocturnas (Midnight Slate, Warm Charcoal, Forest Pine, Onyx OLED) para evaluación directa del usuario | Imponer una sola paleta oscura sin opción de comparar o usar código disperso sin tokens |
| 2026-11-18 | Paleta Warm Charcoal adoptada como modo nocturno oficial y metodología de laboratorio preservada | El usuario validó Warm Charcoal & Cacao (#141110 / #1d1816) en vivo con ThemeLabWidget; se calibra la navbar completa al 100% y se preserva el laboratorio interactivo como metodología estándar para futuros proyectos | Mantener Midnight Slate azulado frío o descartar el widget interactivo de testing |
| 2026-11-18 | Delegación de eventos global en CartDrawer y eliminación de listeners redundantes | Resolver el bug de suma doble (+1 +1 = 2) al agregar productos al carrito centralizando la captura de clicks [data-add-to-cart] en CartDrawer con estado único en localStorage | Mantener scripts de click dispersos e independientes en cada página o componente |
| 2026-11-18 | Carrito Drawer interactivo con meta dinámica de Envío Gratis ($25.000 CLP) | Proporcionar experiencia ecommerce moderna de alta conversión (slide-over drawer) sin recargar página, con barra de progreso de despacho gratis estándar en retail chileno | Redirigir a página pesada de /carrito o modal estático |
| 2026-11-18 | Erradicación total de emojis en menú móvil y modal de confirmación en carrito | Reemplazar emojis en drawer lateral por micro-SVGs lineales profesionales e incorporar modal de confirmación antes de eliminar productos con cantidad 1 o clic en papelera | Permitir que el carrito borre productos sin confirmar o mantener emojis infantiles en móvil |
| 2026-11-18 | Doble botón de acción en CartDrawer ("Ver Carrito" y "Finalizar Compra") | Dar al usuario la opción de revisar su bolsa completa en página dedicada (/carrito) o saltar directo al checkout (/checkout) | Mantener un único botón rígido en el flyout |
| 2026-11-18 | Checkout de 4 fases con resumen sticky siempre visible | Flujo estándar de alta conversión en ecommerce (1. Identificación, 2. Dirección, 3. Envío, 4. Pago) manteniendo el desglose de productos y total visible en todo momento | Flujo en acordeones donde el total desaparece al hacer scroll o checkout de 1 sola página saturada |
| 2026-11-18 | Vista neutra de autenticación /auth/login con tabs y redirección contextual | Permitir inicio de sesión o creación de cuenta con diseño neutro e integrado, redirigiendo automáticamente de vuelta a /checkout si venía del proceso de compra | Dejar el botón de login como ancla muerta /#login o forzar registro obligatorio para comprar |
| 2026-11-18 | Erradicación total de emojis en formularios y botones de checkout | Directriz estricta del usuario: sustituir todos los emojis en botones de visibilidad de contraseña, badges y opciones por micro-SVGs lineales profesionales | Mantener emojis coloridos en campos de formulario |
| 2026-11-18 | Confirmación de contraseña, validaciones inline y botón "Crear Cuenta" | Asegurar integridad de credenciales de usuario mediante doble campo de contraseña con verificación de coincidencia y feedback de error inmediato | Formularios sin validación previa al envío o con alert() genéricos |
| 2026-11-18 | Priorizar inicio de sesión en Checkout con bifurcación a registro e invitado | Guiar al comprador a identificarse con su cuenta existente primero, ofreciendo enlace directo a crear cuenta o compra rápida como invitado para evitar abandono de carrito | Forzar registro obligatorio o mostrar solo campos de invitado |
| 2026-11-19 | Eliminación de compra como invitado, cupón en checkout y sesión demo | Exigir cuenta activa en checkout para fidelización, colocar formulario de cupón en la barra lateral persistente (disponible en todos los pasos y en el pago) y proveer botón demo de 1 clic con datos chilenos para agilizar pruebas de QA de Dirección, Despacho y Pago | Permitir compra anónima como invitado o exigir llenado manual repetitivo de formularios de prueba |
| 2026-11-19 | Desglose previo al pago y sellos oficiales de pasarelas | Proporcionar tarjeta de verificación con datos de contacto, dirección y método de envío antes de pagar con opción de editar en 1 clic y mostrar logos auténticos de Webpay Plus, Redcompra, Visa, Mastercard, Bancos y Mercado Pago para máxima confianza | Ocultar datos de entrega en el paso de pago o usar nombres planos sin logotipos |
| 2026-11-20 | Validación matemática de RUT chileno en local (Módulo 11) | Garantizar validación instantánea (0ms), costo cero, offline y privada sin exponer RUTs de clientes a APIs de terceros, rechazando repetidos triviales (`11.111.111-1`) y formateando `XX.XXX.XXX-Y` en vivo | Consultar APIs externas de RUT o validar solo longitud mínima de texto |
| 2026-11-20 | Auditoría de seguridad pre-push con subagente independiente y cierre Fase 3 | Detectar y remediar Open Redirect/XSS (`?redirect=`), eliminar todo `innerHTML` residual, sanear `localStorage`, ajustar CSP/Prettier y posponer migración a `astro@7.4.13` para el inicio de Fase 4 SSR tras verificar bajo impacto en build estático | Subir ramas sin revisión cruzada o introducir actualización mayor sin probar SSR |
| 2026-11-20 | Regla GitFlow: merge a `develop` por fase y a `main` solo al final | Evitar tocar `main` en cierres intermedios reservándola para el despliegue final en Fase 7, salvo parches críticos de seguridad de Dependabot | Mergear `develop` a `main` en cada fase |
| 2026-11-20 | Actualización a `astro@^7.4.13` y `@tailwindcss/vite@^4.3.5` | Resolver las 18 alertas abiertas de Dependabot (`astro`, `sharp`, `zod`, `esbuild`), activar `npm audit --audit-level=high` bloqueante en CI y preparar el entorno seguro previo a Astro SSR | Mantener `astro@5.18.2` con `continue-on-error: true` en CI |
| 2026-11-22 | Arquitectura Fase 4: `@astrojs/node` + `@neondatabase/serverless` + `node:crypto` (`scryptSync` + HMAC) | Elegir Neon por auto-reactivación gratuita sin suspensión tras 1 semana, usar `scryptSync` nativo de Node (cero binarios C++ problemáticos), mantener prerenderizado rápido en catálogo y endpoints `/api/*` en SSR con fallback a Content Collections cuando no haya `.env` | Usar Supabase, instalar compilados C++ externos (`bcrypt`/`argon2`), o romper desarrollo local cuando falta `DATABASE_URL` |

## 3. Registro de cambios (más reciente arriba)

_Una entrada por cada push o cierre de tarea._

### 2026-12-03 · `phase/04-server-db` · creación de `README.md` y diagrama de arquitectura del stack
- **Qué:** Se generó el diagrama de arquitectura del stack (`stack-diagram`) en variantes claro y oscuro (`docs/stack-diagram.png` y `docs/stack-diagram-dark.png`) reflejando la arquitectura actual (Astro SSR `@astrojs/node`, Tailwind CSS v4, API Routes & Auth HMAC, Neon PostgreSQL y GitHub Actions) y se creó el `README.md` inicial del proyecto con tabla de stack, instalación y estructura.
- **Archivos clave:** `README.md`, `docs/stack-diagram.png`, `docs/stack-diagram-dark.png`, `docs/HISTORIAL.md`
- **Agente(s):** orquestador, docs-seo
- **Notas:** Validado con `npm run lint`, `npm run format:check` y `npm run build`.

### 2026-11-22 · `phase/04-server-db` · habilitacion Astro SSR, esquema Neon PostgreSQL y endpoints de auth y ordenes
- **Qué:** Implementación de la arquitectura de servidor (Astro SSR) y base de datos relacional en Neon PostgreSQL preparada para boletas electrónicas y seguimiento de despachos:
  1. **Configuración SSR y retiro de ruta interna (`astro.config.mjs`, `package.json`, `.env.example`):**
     - Habilitación del adaptador `@astrojs/node` (`mode: 'standalone'`) manteniendo prerenderizado rápido para páginas de catálogo y `prerender = false` en rutas API.
     - Instalación de `@neondatabase/serverless@^1.2.1` (`found 0 vulnerabilities` en `npm audit`), incorporación de `SESSION_SECRET=` en `.env.example` (sin `PUBLIC_`) y eliminación de `src/pages/preview-megamenu.astro`.
  2. **Esquema PostgreSQL parametrizado y Seed (`db/schema.sql`, `scripts/init-db.mjs`):**
     - Creación de las 5 tablas (`usuarios`, `direcciones`, `productos`, `ordenes`, `items_orden`), incluyendo columnas para `folio_boleta`, `monto_neto`, `monto_iva`, `estado_envio` y `codigo_seguimiento`.
     - Script `npm run db:init` que crea tablas, sincroniza los 22 productos JSON y crea al usuario demo `constanza.demo@marketpet.cl` (`18.765.432-7`).
  3. **Módulos de servidor (`src/lib/db.js`, `src/lib/auth.js`, `src/lib/catalog-server.js`):**
     - Conexión segura por variables de entorno privadas; hashing de contraseñas con `crypto.scryptSync` + `timingSafeEqual`; cookies `mp_session` firmadas HMAC-SHA256 con `HttpOnly`, `SameSite=Lax` y `secure` en producción.
     - Recálculo y validación estricta de precios, stock real, cupones (`MASCOTA10`, `MARKET10`, `SUPERPET15`), costos de envío, monto Neto e IVA 19% en servidor.
  4. **Endpoints SSR e Integración Frontend (`src/pages/api/*`, `login.astro`, `checkout.astro`):**
     - Endpoints `GET /api/productos`, `POST /api/auth/register`, `POST /api/auth/login` (estándar y demo), `POST /api/auth/logout`, `GET /api/auth/me` y `POST /api/ordenes` (con validación Módulo 11 de RUT, SQL 100% parametrizado y descuento atómico de stock).
     - Integración de `auth/login.astro` y `checkout.astro` con los endpoints SSR, exhibiendo Folio de Boleta Electrónica, Código de Seguimiento y Desglose Neto + IVA 19% en la confirmación final.
- **Archivos clave:** `astro.config.mjs`, `package.json`, `package-lock.json`, `.env.example`, `db/schema.sql`, `scripts/init-db.mjs`, `src/lib/db.js`, `src/lib/auth.js`, `src/lib/catalog-server.js`, `src/pages/api/productos.js`, `src/pages/api/auth/register.js`, `src/pages/api/auth/login.js`, `src/pages/api/auth/logout.js`, `src/pages/api/auth/me.js`, `src/pages/api/ordenes.js`, `src/pages/auth/login.astro`, `src/pages/checkout.astro`, `docs/HISTORIAL.md`, `docs/PLAN.md`
- **Agente(s) / Skills:**
  - `backend`: Modelado SQL relacional en Neon (`db/schema.sql`), script de seed (`scripts/init-db.mjs`), módulos `src/lib/*`, 6 endpoints SSR `/api/*` con consultas parametrizadas y cálculo tributario/stock en servidor.
  - `desarrollo`: Adaptación de `astro.config.mjs` a SSR híbrido, retiro de `preview-megamenu.astro`, conexión de `login.astro` y `checkout.astro` vía `fetch` y renderizado seguro de Folio/Tracking/IVA.
  - `seguridad`: Verificación de ausencia de `PUBLIC_` en secretos, `scryptSync` + `timingSafeEqual`, cookies HTTP-only `SameSite=Lax`, validación de RUT Módulo 11 e ignorado de precios manipulados desde el navegador.
  - `qa`: Validación de `prettier --check .`, `eslint .`, `npm audit` (`0` vulnerabilidades), `npm run build` SSR y suite de 7 pruebas reales contra `http://localhost:4321/api/*` (`ALL SSR API TESTS PASSED`).
  - `docs-seo`: Actualización de estado, decisiones y registro en `docs/HISTORIAL.md` y `docs/PLAN.md`.
- **Notas:** Listo para probar con la `DATABASE_URL` real de Neon del usuario (`npm run db:init`) y realizar la auditoría cruzada de cierre de Fase 4 hacia `develop`.

### 2026-11-20 · `phase/04-server-db` · regla GitFlow hacia develop y remediacion de 18 vulnerabilidades Dependabot
- **Qué:** Fijación de flujo de ramas definitivo y remediación integral de las 18 vulnerabilidades reportadas por Dependabot / `npm audit`:
  1. **Regla GitFlow actualizada (`AGENTS.md`, `docs/PLAN.md`):**
     - Cada cierre de fase (`phase/NN-nombre`) se integra únicamente en `develop`; `main` se reserva exclusivamente para la Fase 7 (Lanzamiento a producción), salvo parches críticos de seguridad requeridos para cerrar alertas en la rama por defecto de GitHub.
  2. **Resolución de las 18 alertas de Dependabot (`package.json`, `package-lock.json`):**
     - Actualización de `astro` (`^5.4.2` → `^7.4.13`), `tailwindcss` y `@tailwindcss/vite` (`^4.0.9` → `^4.3.5`, requerido por compatibilidad de `@tailwindcss/vite` con Vite 8 usado en Astro 7).
     - Se eliminan los 18 advisories acumulados (13 en `astro`, 3 en `sharp`, 1 en `zod`, 1 en `esbuild`), logrando `found 0 vulnerabilities` en `npm audit`.
  3. **Endurecimiento del CI (`.github/workflows/ci.yml`):**
     - Se eliminó `continue-on-error: true` del paso `npm audit --audit-level=high` para bloquear automáticamente futuros PRs si aparecen vulnerabilidades altas o críticas.
  4. **Sincronización de parche de seguridad en `develop` y `main`:**
     - Fast-forward del parche a `develop` y `main` con push a `origin` para cerrar de inmediato las 18 alertas de Dependabot en GitHub.
- **Archivos clave:** `package.json`, `package-lock.json`, `.github/workflows/ci.yml`, `AGENTS.md`, `docs/PLAN.md`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `seguridad`: Análisis de las 18 alertas de Dependabot / `npm audit`, verificación de compatibilidad de versiones seguras y endurecimiento bloqueante en `.github/workflows/ci.yml`.
  - `desarrollo`: Actualización coordinada de `astro@7.4.13` y `@tailwindcss/vite@4.3.5` sin romper `src/content.config.js` ni los componentes `.astro`.
  - `qa`: Validación de `npm audit` (`found 0 vulnerabilities`), `npm run build` (53 páginas en `2.55s`), `npm run lint` (0 errores), `npm run format:check` y respuesta `HTTP/1.1 200 OK` en `http://localhost:4321/`.
  - `docs-seo`: Actualización de reglas GitFlow en `AGENTS.md` y `docs/PLAN.md`, y registro completo en `docs/HISTORIAL.md`.
- **Notas:** A partir de aquí, todo el desarrollo y cierre de las Fases 4, 5 y 6 se integrará exclusivamente en `develop`, dejando `main` protegida para el lanzamiento final.

### 2026-11-20 · `phase/03-cart` · auditoria de seguridad pre-push, cierre de fase 3 y respaldo en GitHub
- **Qué:** Endurecimiento completo de seguridad, normalización de formato para CI, cierre formal de Fase 3, respaldo integral en GitHub y apertura de Fase 4 (`phase/04-server-db`):
  1. **Corrección de hallazgo Alto (DOM XSS + Open Redirect en `src/pages/auth/login.astro`):**
     - Se implementó `getSafeRedirect(raw)` validando ruta relativa interna estricta iniciada con `/` (bloqueando `javascript:`, `//`, `/\` y dominios externos verificados contra `window.location.origin`) y se retiró la referencia muerta `#guest-checkout-wrap`.
  2. **Eliminación total de `innerHTML` en `src/` (Prevención DOM XSS):**
     - Reemplazo completo en `src/components/CartDrawer.astro`, `src/components/RegionModal.astro` y `src/pages/carrito.astro` mediante `replaceChildren()`, `createElement()`, `createElementNS()` y `.textContent` (0 ocurrencias en código en todo `src/`).
  3. **Saneamiento defensivo, validaciones y endurecimiento CSP:**
     - `getCart()` en `CartDrawer.astro`, `carrito.astro` y `checkout.astro` verifica `Array.isArray()`, valida `id`/`name`, acota `quantity` entre `1` y `99`, exige `price >= 0` finito y rutas de imagen locales seguras.
     - `src/utils/rut.js` exige primer dígito `1-9` (`/^[1-9]\d{5,7}$/`) rechazando ceros iniciales; `checkout.astro` Paso 4 re-valida RUT y dirección antes de confirmar; `catalogo/index.astro` y `categoria/[categoria].astro` evitan inyección en `querySelector` buscando atributos de botones por comparación directa.
     - `public/_headers` añade `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` y restringe `img-src 'self' data: blob:`.
  4. **Normalización Prettier para CI y evaluación `npm audit`:**
     - Corrección de comentarios JSX `{/* ... */}` dentro de expresiones Astro en `Header.astro`, `catalogo/index.astro` y `categoria/[categoria].astro` y ejecución de `npm run format` (`prettier --check .` pasando al 100%).
     - Se documenta evaluación pendiente para migrar `astro` hacia `7.4.13` (alertas `npm audit` en `astro`, `sharp`, `zod`, `esbuild`, con riesgo acotado en Fase 3 por `output: "static"`) y retirar `preview-megamenu.astro` al habilitar SSR en Fase 4.
  5. **Cierre de Fase 3, Push a GitHub y Apertura de Fase 4:**
     - Merges `--no-ff` en `develop` y `main`, `git push origin` de `phase/01-design`, `phase/02-catalog`, `phase/03-cart`, `develop` y `main`, y creación de `phase/04-server-db`.
- **Archivos clave:** `src/pages/auth/login.astro`, `src/components/CartDrawer.astro`, `src/components/RegionModal.astro`, `src/pages/carrito.astro`, `src/pages/checkout.astro`, `src/utils/rut.js`, `public/_headers`, `src/components/Header.astro`, `src/pages/catalogo/index.astro`, `src/pages/categoria/[categoria].astro`, `docs/HISTORIAL.md`, `docs/PLAN.md`
- **Agente(s) / Skills:**
  - `seguridad` (con subagente independiente `Auditor de Seguridad Pre-Push`): Revisión cruzada completa del repositorio, detección de Open Redirect/DOM XSS en `login.astro`, saneamiento `localStorage`, revisión `npm audit` y verificación de `public/_headers`.
  - `desarrollo`: Eliminación de `innerHTML` restante, implementación de `getSafeRedirect`, saneamiento de `getCart()`, re-validación en Paso 4, búsqueda segura en filtros y comentarios JSX para Prettier.
  - `qa`: Ejecución en verde de `npm run format:check`, `npm run lint`, `npm run build` (53 páginas en `3.20s`), pruebas Node de RUT y verificación `0 innerHTML` en `src/`.
  - `docs-seo`: Cierre documental en `docs/HISTORIAL.md` y checklist en `docs/PLAN.md`.
- **Notas:** Listo para iniciar Fase 4 (`phase/04-server-db`) con Astro SSR, actualización segura de dependencias y base de datos PostgreSQL.

### 2026-11-20 · `phase/03-cart` · validacion matematica de RUT chileno (Modulo 11) y formateo automatico
- **Qué:** Implementación de validación matemática local y formateo en tiempo real del RUT chileno en el checkout:
  1. **Módulo puro `src/utils/rut.js`:**
     - Funciones `cleanRut`, `formatRut`, `calculateRutDv` y `validateRut` usando el algoritmo oficial **Módulo 11** en JavaScript nativo puro (cero dependencias, cero APIs externas).
     - Rechaza explícitamente longitudes inválidas, cuerpos menores a `100.000` y patrones repetidos triviales (`11.111.111-1`, `22.222.222-2`, etc.).
  2. **Integración UX/UI y DOM seguro en `src/pages/checkout.astro`:**
     - Campo `#step1-logged-rut` con formateo automático (`XX.XXX.XXX-Y`) al escribir (`input`) y validación estricta al salir (`blur`) o enviar (`submit`).
     - Feedback visual accesible sin emojis mediante micro-SVGs de estado (`#icon-rut-valid`, `#icon-rut-invalid`), bordes verde/rosa, `aria-invalid`, `aria-describedby` y región viva `#rut-live-status` (`aria-live="polite"`).
     - Actualización del botón `#btn-confirm-payment` mediante `.textContent` y `.classList`, eliminando por completo `innerHTML` en `checkout.astro`.
     - Precarga compartida (`applyUserProfileToCheckout`) que evita omitir el RUT tras el login rápido en checkout y auto-migra sesiones demo cacheadas del RUT anterior inválido (`18.765.432-1` -> `18.765.432-7`).
  3. **Sincronización de Sesión Demo (`src/pages/checkout.astro` y `src/pages/auth/login.astro`):**
     - Actualización del RUT ficticio de prueba a `18.765.432-7` (matemáticamente válido bajo Módulo 11) y del placeholder a `12.345.678-5`.
- **Archivos clave:** `src/utils/rut.js`, `src/pages/checkout.astro`, `src/pages/auth/login.astro`, `docs/PLAN.md`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `desarrollo`: Creación del módulo puro `src/utils/rut.js`, integración reactiva en `checkout.astro`, helper unificado `applyUserProfileToCheckout`, auto-migración de demo y eliminación de `innerHTML` en `checkout.astro`.
  - `ux-ui`: Diseño accesible del feedback en vivo en el campo de RUT (micro-SVGs de check/error, etiquetas claras en español y región `aria-live`).
  - `qa`: Pruebas unitarias en Node sobre casos válidos, inválidos (incluyendo repetidos) y formateo (`ALL RUT TESTS PASSED`), `npm run lint` (0 errores), `npm run build` (53 páginas en 3.33s) y verificación HTTP 200 en `/checkout`.
  - `docs-seo`: Actualización de estado, decisión y registro en `docs/HISTORIAL.md` y checklist en `docs/PLAN.md`.
- **Notas:** Pendiente revisión final del usuario antes de auditar cierre pre-push y subir a GitHub (`develop` y `main`).

### 2026-11-19 · `phase/03-cart` · desglose previo al pago y logos oficiales de pasarelas
- **Qué:** Incorporación de tarjeta de verificación previa al pago y sellos visuales oficiales de las pasarelas de pago:
  1. **Tarjeta de Desglose y Verificación en Paso 4 (`src/pages/checkout.astro`):**
     - Se ubicó antes de las opciones de pago una tarjeta destacada de revisión obligatoria: *"Verifica tus datos antes de pagar"*.
     - Se divide en 2 bloques independientes:
       - **Destinatario & Contacto:** Muestra en vivo el Nombre completo, RUT / DNI, Email y Teléfono, con botón interactivo rápido *"Editar"* que redirige al Paso 1 con scroll suave.
       - **Dirección & Despacho:** Muestra en vivo la Calle, Numeración y Depto, Comuna y Región oficial, Método de Envío seleccionado (Estándar, Express o Retiro en Tienda con indicación de gratuidad o tarifa) e Instrucciones/Notas de entrega, con botón interactivo rápido *"Editar"* que redirige al Paso 2.
     - Función `updateReviewSummary()` sincronizada al activar el Paso 4.
  2. **Sellos y Logotipos Oficiales de Medios de Pago:**
     - **Webpay Plus (Transbank):**
       - Insignia oficial de Webpay en rojo Transbank (`#e31b23`).
       - Insignia de Redcompra (negro y cyan).
       - Badge de tarjeta VISA (azul institucional).
       - Badge de tarjeta Mastercard (círculos entrelazados rojo y naranja).
       - Badge de "Recomendado" en ámbar.
     - **Transferencia Bancaria Directa:**
       - Icono de institución bancaria.
       - Chips de bancos chilenos soportados: *BancoEstado / CuentaRUT*, *Banco de Chile*, *Santander* y *BCI*.
       - Badge destacado de *-5% DCTO Extra*.
     - **Mercado Pago:**
       - Emblema oficial en cyan `#009ee3`.
       - Etiqueta explicativa *"Dinero en cuenta · Tarjetas guardadas"*.
  3. **Preservación de Estilos Flex Responsivos:**
     - Se sustituyó la asignación rígida de `className` en los radio inputs por `classList.add/remove`, preservando la adaptabilidad móvil (`flex-col sm:flex-row`).
- **Archivos clave:** `src/pages/checkout.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Diseño de la tarjeta de verificación previa al pago, composición de insignias vectoriales para Webpay, Redcompra, Visa, Mastercard, Bancos chilenos y Mercado Pago, y enlaces de edición rápida.
  - `desarrollo`: Mapeo de datos dinámicos en `updateReviewSummary()`, sincronización con `orderData` y navegación contextual entre pasos.
  - `qa`: Validación de compilación (`npm run build`, 53 páginas en 4.31s) y ESLint limpio al 100%.
  - `docs-seo`: Registro de cambios y decisiones en `docs/HISTORIAL.md`.
- **Notas:** Se evaluó técnica y arquitecturalmente la viabilidad de validar RUT mediante Módulo 11 sin APIs externas y el autocompletado de direcciones.

### 2026-11-19 · `phase/03-cart` · eliminacion de compra como invitado, cupon en checkout y sesion demo
- **Qué:** Implementación integral de los requerimientos de refinamiento comercial en el flujo de compra y pruebas:
  1. **Eliminación Total de Compra como Invitado:**
     - En `src/pages/checkout.astro`, se eliminó completamente la opción *"Continuar como invitado sin registrarme"* y su formulario desplegable asociado.
     - En `src/pages/auth/login.astro`, se retiró el bloque secundario de compra anónima.
     - El checkout ahora canaliza exclusivamente a usuarios identificados (mediante inicio de sesión rápido, registro de cuenta nueva en 1 minuto o cuenta demo de prueba).
  2. **Cupón de Descuento en Pantalla Actual y Paso de Pago:**
     - Se integró el formulario de cupón de descuento (`#checkout-coupon-form`) directamente en la columna lateral sticky del resumen de compra (`lg:sticky lg:top-24`).
     - Al estar ubicado en el panel persistente que acompaña al usuario durante todo el recorrido (Paso 1 Identificación, Paso 2 Dirección, Paso 3 Despacho y Paso 4 Pago), el cliente puede aplicar o modificar su cupón en cualquier momento del proceso sin perder el contexto.
     - Admite códigos promocionales (`MASCOTA10` y `MARKET10` para 10% de descuento, `SUPERPET15` para 15%).
     - Recalcula dinámicamente el subtotal con descuento, el desglose de transferencia (-5% sobre el valor con cupón) y el total final en CLP, con feedback inline en verde (éxito) o rojo (error) sin alertas intrusivas.
  3. **Sesión de Prueba (Demo) con 1 Clic para Validación de Interfaces:**
     - Se incorporó un banner amigable en el Paso 1 de `/checkout` y un acceso rápido en `/auth/login` para cargar una **sesión de prueba con datos ficticios chilenos realistas**:
       - Nombre: *Constanza Silva Morales*
       - Correo: *constanza.demo@marketpet.cl*
       - RUT: *18.765.432-1*
       - Teléfono: *+56 9 8765 4321*
       - Región: *Metropolitana de Santiago*
       - Comuna: *Providencia*
       - Dirección: *Av. Providencia 1234, Depto 502*
       - Notas: *Dejar en conserjería con don Carlos*
     - Si el carrito está vacío, inyecta automáticamente 2 productos representativos para que el usuario pueda validar de inmediato las interfaces del **Paso 2 (Dirección & Comuna)**, **Paso 3 (Métodos de Despacho & cálculo de envío gratis)** y **Paso 4 (Medios de Pago: Webpay, Mercado Pago, Transferencia)**.
  4. **Erradicación de Emojis Residuales en Hero Carousel (`Carousel.astro`):**
     - Se sustituyeron emojis de banderas y animales (`🇩🇪`, `🐱`, `🔥`) por insignias textuales refinadas (*CALIDAD CERTIFICADA · MADE IN GERMANY*, *LANZAMIENTO · CATIT GO NATURAL*, *OFERTAS FLASH DE LA SEMANA*).
- **Archivos clave:** `src/pages/checkout.astro`, `src/pages/auth/login.astro`, `src/components/Carousel.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Diagramación del formulario de cupón en la columna de resumen sticky, diseño del banner de sesión demo, micro-SVGs y depuración de badges en el Hero Carousel.
  - `desarrollo`: Lógica en JavaScript nativo de validación de cupones, recálculo matemático de descuentos anidados, precarga reactiva de datos ficticios y avance automático de pasos en `/checkout`.
  - `qa`: Verificación de consistencia del flujo sin compra de invitado, build estático limpio de 53 páginas en Astro 5+ y linter ESLint pasando al 100%.
  - `docs-seo`: Actualización de estado y decisiones en `docs/HISTORIAL.md`.
- **Notas:** Permite testear de punta a punta todo el checkout en menos de 5 segundos con 1 solo clic.

### 2026-11-18 · `phase/03-cart` · sustitucion de emojis por micro-SVGs, validaciones robustas y login prioritario en checkout
- **Qué:** Ajustes y refinamiento de formularios y flujo de compra según solicitudes del usuario:
  1. **Sustitución de Emojis por Micro-SVGs en Login (`src/pages/auth/login.astro`):**
     - Se eliminó el emoji `👁️` en los botones de visibilidad de contraseña.
     - Se integraron **micro-SVGs lineales limpios** para alternar entre "ojo visible" y "ojo oculto tachado" en todos los campos de contraseña.
     - Se reemplazaron emojis en los beneficios al pie (`⚡`, `🎁`, `📦`) por micro-SVGs monocromáticos de rayo, club y seguimiento.
  2. **Depuración del Formulario de Registro:**
     - Se removió el campo innecesario *"¿Qué mascota tienes en casa?"*.
     - Se incorporó el campo obligatorio de **Confirmación de Contraseña** (`reg-password-confirm`) con su respectivo botón toggle SVG.
     - Se renombró el botón de envío a exactamente **"Crear Cuenta"** (eliminando emojis y textos informales).
  3. **Validaciones Robustas en Cliente con Feedback Inline:**
     - Validación de correo con regex RFC 5322.
     - Validación de nombre completo (mínimo 3 caracteres).
     - Validación de teléfono chileno (mínimo 8 dígitos).
     - Validación de longitud mínima de contraseña (6 caracteres).
     - Validación de coincidencia idéntica entre contraseña y confirmación.
     - Mensajes de error específicos bajo cada campo con borde sutil en color de alerta y accesibilidad.
  4. **Priorización de Inicio de Sesión en Checkout (`src/pages/checkout.astro`):**
     - El Paso 1 ahora prioriza el acceso con cuenta existente mediante mini-formulario de inicio de sesión rápido (con toggle SVG de contraseña).
     - Si el usuario no tiene cuenta, se le presenta un bloque destacado con el botón *"Crear Cuenta"* que redirige a `/auth/login?tab=register&redirect=/checkout`.
     - Si prefiere no registrarse en ese momento, dispone de la opción *"O continuar como invitado sin registrarme"*, que despliega los campos para comprar de inmediato sin contraseña.
     - Si el usuario ya está autenticado en `localStorage`, se muestra la tarjeta de bienvenida con su cuenta activa y solo se le solicita el RUT para la boleta.
  5. **Erradicación de Emojis en `CartDrawer.astro` y `carrito.astro`:**
     - Sustitución de emojis de camión (`🚚`), bolsa (`🛍️`/`🛒`), candado (`🔒`), caja (`📦`), ticket (`🎟️`) y papelera (`🗑️`) por micro-SVGs lineales acordes al sistema de diseño.
- **Por qué:** Solicitud detallada del usuario para garantizar consistencia visual profesional (cero emojis no justificados), validar que las contraseñas coincidan, simplificar el registro y priorizar el inicio de sesión en el checkout.
- **Especialistas activados:**
  - `ux-ui`: Rediseño de los toggles de contraseña con SVGs lineales, maquetación de la confirmación de contraseña y arquitectura de flujo priorizado en el Paso 1 de checkout.
  - `desarrollo`: Implementación de lógica de validación inline en JS nativo, cálculo de coincidencia de contraseñas, toggles reactivos y bifurcación entre usuario logueado, login rápido e invitado.
  - `qa`: Validación de `npm run lint` (0 errores) y `npm run build` (53 páginas estáticas generadas limpiamente en 4.52s).
  - `docs-seo`: Registro de trazabilidad y decisiones en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/03-cart` · vistas /carrito, /auth/login y checkout de 4 pasos con resumen persistente
- **Qué:** Implementación del flujo comercial completo solicitado por el usuario para la Fase 3 y preparación para Fase 4/5:
  1. **Actualización del Plan Maestro (`docs/PLAN.md`):**
     - Se incorporó formalmente el módulo de **Usuarios y Cuentas** en las fases del proyecto: arquitectura de sesiones seguras y tablas relacionales en servidor (Fase 4 SSR), pasarela de pago transaccional sandbox y panel de Mi Cuenta con historial de pedidos (Fase 5).
  2. **Acceso Neutro a Cuentas en Header:**
     - Se actualizó el botón *"Iniciar sesión"* en desktop y el drawer móvil de [src/components/Header.astro](file:///c:/Users/railg/Desktop/Astro/astro-tienda-mascotas/src/components/Header.astro) para dirigir a la ruta `/auth/login` con diseño neutro, accesible y micro-SVG lineal.
     - Se incorporó script cliente que detecta la sesión activa en `localStorage` (`market_pet_user`) y actualiza el texto de forma dinámica a *"Hola, [Nombre]"* / *"Mi Cuenta ([Nombre])"*.
  3. **Doble Botón de Acción en `CartDrawer.astro`:**
     - Se reorganizó el footer del drawer lateral de carrito con dos botones de acción con jerarquía clara:
       - **Botón secundario:** *"Ver Carrito"* (`href="/carrito"`), estilizado con borde sutil, fondo claro/oscuro y estado activo.
       - **Botón primario:** *"Finalizar Compra"* (`href="/checkout"`), destacado con acento Carmín de alta conversión y micro-SVG de flecha.
  4. **Página Completa de Bolsa de Compras (`/carrito`):**
     - Creada en [src/pages/carrito.astro](file:///c:/Users/railg/Desktop/Astro/astro-tienda-mascotas/src/pages/carrito.astro) con arquitectura en 2 columnas:
       - Lista detallada de productos con fotos WebP, selector de cantidad `[-]` `[+]`, modal nativo de confirmación antes de eliminar productos y estado vacío ilustrado.
       - Barra dinámica de Envío Gratis sobre $25.000 CLP.
       - Formulario de cupón promocional interactivo (`MASCOTA10` aplica 10% de descuento).
       - Panel lateral sticky con resumen de compra, desglose de costos, sellos de confianza y CTA hacia el checkout.
  5. **Página Neutra de Autenticación (`/auth/login`):**
     - Creada en [src/pages/auth/login.astro](file:///c:/Users/railg/Desktop/Astro/astro-tienda-mascotas/src/pages/auth/login.astro) con interfaz limpia:
       - Pestañas conmutables para *"Iniciar Sesión"* y *"Crear Cuenta"*.
       - Campos de formulario: email, contraseña con visibilidad toggle, teléfono, tipo de mascota en el hogar y términos de servicio.
       - Enlace para *"Continuar compra como invitado"* si proviene del checkout con parámetro `?redirect=/checkout`.
       - Panel de estado si el usuario ya inició sesión con opción de cerrar sesión.
  6. **Flujo de Checkout Multi-Paso (`/checkout`):**
     - Creado en [src/pages/checkout.astro](file:///c:/Users/railg/Desktop/Astro/astro-tienda-mascotas/src/pages/checkout.astro) con stepper secuencial interactivo:
       - **Paso 1: Identificación y Contacto:** nombre, RUT/DNI, email, teléfono, banner con auto-completado si ya tiene sesión y checkbox para crear cuenta.
       - **Paso 2: Dirección de Despacho:** región y comuna de Chile, calle y número, depto y notas para el repartidor.
       - **Paso 3: Método de Entrega:** opciones dinámicas entre Despacho Estándar ($3.990 o Gratis sobre $25.000), Despacho Express Mismo Día ($5.990) y Retiro en Tienda (Gratis).
       - **Paso 4: Medio de Pago:** Webpay Plus (Redcompra / Tarjetas), Transferencia Bancaria (con 5% de descuento adicional aplicado automáticamente al total) y Mercado Pago.
       - **Requisito mandatorio cumplido:** **Panel de resumen del pedido SIEMPRE VISIBLE** en columna lateral sticky, detallando miniaturas, cantidades, subtotales, costo de envío y total final en CLP.
       - Pantalla de confirmación y orden generada (`#MP-2026-XXXX`) con vaciado automático del carrito al finalizar.
- **Por qué:** Solicitud explícita del usuario para integrar el flujo de autenticación, dotar al carrito de dos botones ("Ver Carrito" y "Finalizar Compra"), y estructurar el checkout en 3-4 fases secuenciales con el detalle de compra visible en todo momento.
- **Especialistas activados:**
  - `ux-ui`: Jerarquía visual de los 4 pasos del checkout, diseño del panel lateral sticky persistente, diseño neutro de `/auth/login`, layout de `/carrito` y doble botón en `CartDrawer`.
  - `desarrollo`: Implementación de rutas `/carrito.astro`, `/auth/login.astro`, `/checkout.astro`, componentes accesibles, eventos nativos de sincronización de `localStorage` y cálculo dinámico de envío/descuentos.
  - `qa`: Ejecución exitosa de `npm run lint` (0 errores) y `npm run build` (53 páginas estáticas construidas en 3.75s).
  - `docs-seo`: Actualización de la planificación en `docs/PLAN.md` (Fases 3, 4 y 5) y registro de trazabilidad en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/03-cart` · integracion de micro-SVGs en drawer movil y modal de confirmacion de eliminacion
- **Qué:** Refinamiento visual y de experiencia de usuario en la navegación móvil y el carrito de compras:
  1. **Erradicación de Emojis en el Menú Móvil (Offcanvas Drawer):**
     - Se reemplazaron todos los emojis (`🐾`, `🐶`, `🐱`, `🎾`, `🩺`, `🔥`) en las cabeceras de acordeones táctiles de categorías de [src/components/Header.astro](file:///c:/Users/railg/Desktop/Astro/astro-tienda-mascotas/src/components/Header.astro).
     - Se integraron los mismos **micro-SVGs monocromáticos lineales profesionales** empleados en la vitrina desktop (patita, silueta canina, silueta felina, pelota interactiva, cruz médica y llama de oferta).
  2. **Modal Reactivo de Confirmación de Eliminación (`CartDrawer.astro`):**
     - Cuando un producto tiene cantidad 1 y el usuario presiona el botón `-` (menos), o cuando presiona directamente el icono de papelera (`data-cart-remove`), se despliega un **modal de confirmación nativo `<dialog>`** estilizado con la identidad Warm Biscuit / Warm Charcoal.
     - Muestra la miniatura de la foto, título y precio del producto a eliminar, con advertencia amigable y dos botones:
       - *"Cancelar"*: mantiene el producto en el carrito sin alteraciones.
       - *"Sí, eliminar"*: remueve el producto del carrito, recalcula los totales y la barra de envío gratis, y actualiza el badge en el Header.
     - Soporta cierre con tecla `Escape` y accesibilidad ARIA.
- **Por qué:** Solicitud del usuario para eliminar emojis en el menú móvil manteniendo el estándar profesional de diseño y evitar eliminaciones accidentales de productos en el carrito.
- **Especialistas activados:**
  - `ux-ui`: Diseño del modal de confirmación con miniatura del ítem e integración de los micro-SVGs en el Drawer móvil.
  - `desarrollo`: Implementación de `<dialog id="cart-delete-confirm-modal">`, interceptor de decremento a 1 unidad y confirmación de eliminación en JS nativo.
  - `qa`: Comprobación con `npm run lint` (0 errores) y compilación estática limpia de las 50 páginas en 3.82s.
  - `docs-seo`: Actualización de estado en `docs/HISTORIAL.md`.
- **Commit asociado:** `013991a` (`feat(cart): integra micro-SVGs profesionales en drawer movil y modal de confirmacion para eliminacion de productos`).

### 2026-11-18 · `phase/03-cart` · implementacion de carrito drawer reactivo y correccion de suma doble
- **Qué:** Implementación del **Carrito de Compras Reactivo (Drawer Lateral / Flyout)** y resolución definitiva del problema de suma doble al presionar "Agregar":
  1. **Diagnóstico y Corrección del Bug de Suma Doble (+1 +1 = 2):**
     - Se identificó que existían `addEventListener('click')` duplicados tanto a nivel de componente (`ProductSlider.astro`) como a nivel de página (`index.astro`, `catalogo/index.astro`, `categoria/[categoria].astro`), lo que provocaba que un único clic disparara dos listeners simultáneos incrementando el contador en 2.
     - Se eliminaron todos los listeners dispersos y se centralizó el control en una única **delegación de eventos global** (`document.addEventListener('click')`) dentro de [src/components/CartDrawer.astro](file:///c:/Users/railg/Desktop/Astro/astro-tienda-mascotas/src/components/CartDrawer.astro), garantizando que cada clic en cualquier botón `[data-add-to-cart]` añada exactamente **1 producto** (o la cantidad elegida en la ficha de producto).
  2. **Arquitectura del Carrito Drawer (`CartDrawer.astro`):**
     - Drawer deslizante suave desde la derecha (`translate-x-full` a `translate-x-0`) con backdrop difuminado y cierre con botón `✕`, backdrop o tecla `Escape`.
     - Barra de progreso dinámica para **Envío Gratis**: meta estándar de \$25.000 CLP con indicador porcentual en tiempo real ("Te faltan \$X para Envío Gratis" o "🎉 ¡Felicidades! Tienes Envío Gratis a todo Chile").
     - Lista reactiva de productos con miniatura, nombre, precio unitario, botones de cantidad `[-] Qty [+]` y botón de papelera para eliminar.
     - Estado vacío amigable (*Empty State*) con botón de retorno al catálogo cuando no hay ítems.
     - Resumen inferior con subtotal, cálculo de despacho (\$3.990 o GRATIS), total en CLP, botón de vaciar carrito y botón de pago "Ir a Pagar" (con modal sandbox informativo).
  3. **Persistencia e Integración:**
     - Sincronización automática en `localStorage` (`market_pet_cart`) y escucha de eventos `storage` para coherencia entre pestañas.
     - Conexión con el botón de carrito del Header (`#cart-button`) y actualización instantánea del badge de cantidad (`#cart-count-badge`).
     - Retiro del widget `ThemeLabWidget` de `BaseLayout.astro` tras haber cumplido su función de validación de paletas.
- **Por qué:** Cumplimiento de los requerimientos clave de la Fase 3 del ecommerce y atención inmediata a la observación del usuario sobre el incremento erróneo de 2 productos por clic.
- **Especialistas activados:**
  - `ux-ui`: Diseño del flyout drawer, micro-interacciones de cantidad, barra de progreso de envío gratis y estado vacío accesible con modo nocturno Warm Charcoal.
  - `desarrollo`: Creación de `CartDrawer.astro`, unificación de la delegación de eventos en JS nativo y limpieza de listeners redundantes en 5 archivos.
  - `qa`: Auditoría con `npm run lint` (0 errores) y compilación estática limpia de las 50 páginas con `npm run build`.
  - `docs-seo`: Actualización de estado y decisiones en `docs/HISTORIAL.md`.
- **Commit asociado:** `f68e785` (`feat(cart): implementa drawer interactivo de compras y resuelve bug de suma doble al agregar productos`).

### 2026-11-18 · `phase/03-cart` · adopcion oficial de Warm Charcoal y calibracion integral de navbar
- **Qué:** Establecimiento de **Warm Charcoal & Cacao** (`#141110` / `#1d1816`) como el Modo Nocturno Oficial definitivo del ecommerce y calibración cromática integral de la Navbar y componentes al 100%:
  1. **Calibración Completa de la Navbar (Desktop y Móvil):**
     - Nivel 1 del Header: adaptado a `#141110` con bordes cálidos `#2d2521`, buscador `#1d1816`, textos marfil `#fbf6f0` y subtítulos `#b0a297`.
     - Nivel 2 (`<nav>` de categorías desktop): reemplazado el anterior azul pizarra `#0f172a` por la superficie cálida cacao `#1d1816` con borde `#2d2521` y hover en `#27201c`, logrando coherencia visual absoluta.
     - Mega-Menú Split Showcase: contenedores, divisores, micro-SVGs y tarjeta promocional adaptados al esquema Warm Charcoal.
     - Menú Drawer móvil (Offcanvas): fondo `#141110`, cabecera y selector de despacho `#1d1816`, y acordeones táctiles `#1d1816` / `#27201c`.
  2. **Tokens Oficiales en `src/styles/global.css` y `DESIGN.md`:**
     - La raíz nocturna oficial (`html.dark`) adopta por defecto los valores de Warm Charcoal, con variables armonizadas `--color-60-bg: #141110;` y `--color-60-surface: #1d1816;`.
     - Las 4 paletas alternativas (`midnight-slate`, `forest-pine`, `onyx-oled`) ahora cuentan con cobertura completa de `<header nav>` y dropdowns.
  3. **Preservación de la Metodología de Laboratorio de Colores:**
     - Se mantiene activo el widget interactivo `ThemeLabWidget.astro` como buena práctica arquitectónica y metodología estándar documentada para este y futuros proyectos, permitiendo auditar cambios en vivo sobre cualquier categoría o producto.
- **Por qué:** Validación y elección explícita del usuario por la paleta recomendada Warm Charcoal (en perfecta sintonía con Warm Biscuit), atendiendo el reporte visual de que la barra de navegación requería calibración completa al 100%.
- **Especialistas activados:**
  - `ux-ui`: Armonización cromática de la Navbar en 2 niveles, mega-menú y drawer móvil en Warm Charcoal; actualización de `DESIGN.md`.
  - `desarrollo`: Refactorización de estilos en `Header.astro`, `Footer.astro`, `TrustBar.astro` y reglas en cascada en `global.css`.
  - `qa`: Comprobación exhaustiva con `npm run lint` (0 errores) y `npm run build` (50 páginas compiladas en 3.96s).
  - `docs-seo`: Documentación formal en `docs/HISTORIAL.md` de la paleta oficial y de la metodología de evaluación cromática para futuros proyectos.
- **Commit asociado:** `268308e` (`feat(theme): calibra navbar completa al 100% y establece Warm Charcoal como modo nocturno oficial`).

### 2026-11-18 · `phase/03-cart` · implementacion de DESIGN.md y laboratorio interactivo de paletas nocturnas
- **Qué:** Integración de la especificación **Awesome Design MD** y creación de un laboratorio interactivo de evaluación de paletas oscuras:
  1. **Contrato de Sistema de Diseño (`DESIGN.md`):**
     - Especificación formal en la raíz del proyecto cubriendo tokens semánticos 60-30-10 para modo claro y 4 variantes nocturnas.
     - Escala tipográfica sistemática, grilla base de espaciado (4px/8px), estándares de componentes y accesibilidad WCAG AA.
  2. **4 Paletas de Modo Nocturno de Grado Profesional:**
     - `1. Midnight Slate` (`#090D16` / `#0F172A`): Pizarra azulada tecnológica de alto contraste (actual por defecto).
     - `2. Warm Charcoal` (`#141110` / `#1D1816`): Carbón cacao orgánico, afinado para la identidad Warm Biscuit.
     - `3. Forest Pine` (`#09120E` / `#111D16`): Verde botánico profundo inspirado en naturaleza y bienestar animal.
     - `4. Onyx OLED` (`#000000` / `#111111`): Negro puro absoluto minimalista para pantallas OLED y máximo ahorro energético.
  3. **Widget Interactivo de Laboratorio (`ThemeLabWidget.astro`):**
     - Widget flotante tipo píldora (`🎨 Probar Modo Nocturno`) en la esquina inferior derecha de todas las páginas (incluyendo `http://localhost:4321/categoria/cachorros?pet=perros`).
     - Permite alternar en tiempo real entre las 4 paletas y entre Modo Claro/Oscuro con un solo clic.
     - Persistencia síncrona en `localStorage` (`dark-theme-variant`) y blindaje anti-FOUC en `<head>` de `BaseLayout.astro`.
- **Por qué:** Permitir al usuario explorar, comparar y validar interactivamente en vivo sobre cualquier categoría o producto las alternativas de paleta nocturna antes de consolidar la definitiva.
- **Especialistas activados:**
  - `ux-ui`: Dirección de arte, formulación de tokens cromáticos 60-30-10 en `DESIGN.md`, contraste WCAG AA en 4 paletas y diseño del widget flotante.
  - `desarrollo`: Implementación de `ThemeLabWidget.astro`, reglas CSS en `src/styles/global.css` y sincronización anti-FOUC en `BaseLayout.astro`.
  - `qa`: Verificación de `npm run lint` (0 errores) y `npm run build` (50 páginas compiladas limpias).
  - `docs-seo`: Registro en `docs/HISTORIAL.md` y formalización de `DESIGN.md`.
- **Commit asociado:** `250d92e` (`feat(theme): implementa DESIGN.md y widget interactivo de laboratorio de paletas nocturnas`).

### 2026-11-18 · `phase/03-cart` · implementacion de modo nocturno completo y calibracion visual en todo el ecommerce
- **Qué:** Implementación y calibración visual integral del **Modo Nocturno (Dark Mode)** en todo el ecommerce:
  1. **Botón Toggle Interactivo Sol / Luna:**
     - Integrado en el Header desktop al lado de 'Mi cuenta' y 'Carrito de compras' con focus accesible y micro-animación.
     - Integrado en la cabecera del Menú Drawer móvil junto al botón de cierre para máxima conveniencia en smartphones.
     - Script JS nativo puro (`initThemeToggles()`) sincronizado con `localStorage.getItem('theme')` y `document.documentElement.classList.toggle('dark')`.
     - Reglas CSS puras en `src/styles/global.css` para alternancia instantánea de SVGs `.theme-icon-sun` y `.theme-icon-moon` sin FOUC ni demoras.
  2. **Calibración Visual Completa en Componentes:**
     - `Header.astro`: Mega-Menú Split Showcase en modo oscuro (`bg-slate-900`, `border-slate-800`, textos nítidos y tarjeta promocional adaptada), y Menú Drawer móvil completo (acordeones táctiles, selector de despacho y enlaces).
     - `RegionModal.astro`: Fondo oscuro `dark:bg-slate-900`, selects en cascada contrastados `dark:bg-slate-800` y botones accesibles.
     - `TrustBar.astro`: Superficie `dark:bg-[#0c121e]`, iconos con fondo carmín sutil y tipografía luminosa `dark:text-slate-100`.
     - `CircularCategories.astro`: Título blanco puro, bordes oscuros en anillos y nombres legibles.
     - `ProductSlider.astro`: Fondos de tarjeta `dark:bg-slate-900`, bordes oscuros, flechas de navegación y precios en blanco de alto contraste.
     - `LifeStageBanners.astro` y `CatalogCtaBanner.astro`: Arcos y marcos con bordes `dark:border-slate-800` y descripciones en slate suave.
     - `Footer.astro`: Variante Warm Biscuit adaptada a superficie nocturna profunda (`dark:bg-[#070b12]`), redes sociales y sellos de pago chilenos.
  3. **Calibración en Páginas de Catálogo y Detalle:**
     - `/catalogo`: Barra de búsqueda, píldoras de filtro rápido activas/inactivas, grilla de 22 productos y caja de estado vacío.
     - `/categoria/[categoria]`: Banner de categoría, buscador contextual, píldoras de especie (Perros / Gatos) y grillas.
     - `/producto/[slug]`: Ficha técnica, bloque de precios, selector de cantidad `+ / -`, puntos clave y tabla de especificaciones.
- **Por qué:** Cumplimiento de la opción preferida por el usuario para contar con el modo nocturno completamente calibrado y operativo antes de pasar a la construcción del drawer interactivo del carrito.
- **Especialistas activados:**
  - `ux-ui`: Dirección de arte en modo oscuro (paleta Slate profunda `#090d16`/`#0f172a`, acentos de contraste, tipografía WCAG AA y micro-interacciones de Sol/Luna).
  - `desarrollo`: Componentes Astro, utilidades Tailwind v4 con `@custom-variant dark`, y script vanilla JS de persistencia en localStorage.
  - `qa`: Validación de `npm run lint` (0 errores) y compilación estática de las 50 páginas en 3.85s con `npm run build`.
  - `docs-seo`: Actualización de estado en `docs/HISTORIAL.md`.
- **Commit asociado:** `9df6fec` (`feat(theme): implementa modo nocturno completo con toggle interactivo y calibracion visual en todo el ecommerce`).

### 2026-11-18 · `phase/03-cart` · cierre de fase 2 y apertura de fase 3
- **Qué:** Cierre formal de la **Fase 2: Catálogo & Contenido** y apertura de la **Fase 3: Carrito Interactivo & Modo Nocturno**:
  1. Verificación completa de suite de calidad (`npm run lint` y `npm run build` con 50 páginas estáticas y 0 errores).
  2. Integración de la rama `phase/02-catalog` en `develop` y posteriormente en `main` mediante merges no fast-forward (`--no-ff`).
  3. Creación y checkout de la rama de trabajo `phase/03-cart`.
- **Por qué:** Cumplimiento estricto del flujo de ramas y control de versiones definido en `docs/PLAN.md` (secciones 5.1 y 5.3), manteniendo la estabilidad de `main` y aislando el desarrollo del carrito interactivo y modo nocturno en su rama de fase propia.
- **Especialistas activados:**
  - `qa`: Ejecución de linters, verificación de compilación limpia y ausencia de secretos en el repositorio.
  - `docs-seo`: Actualización de estado en `docs/HISTORIAL.md` y `docs/PLAN.md`.
  - `desarrollo`: Gestión de ramas git (`develop`, `main`, `phase/03-cart`).
- **Commit asociado:** Merges a `develop` y `main`, y commit inicial de Fase 3 en `phase/03-cart`.

### 2026-11-18 · `phase/02-catalog` · blindaje de detencion unitaria con scroll-snap-stop y swipe tactil en moviles
- **Qué:** Solución definitiva al comportamiento del carrusel de productos en dispositivos y emuladores móviles:
  1. **Freno Obligatorio por Tarjeta (`scroll-snap-stop: always`):**
     - Se añadió la regla CSS `.product-slider-card { scroll-snap-stop: always !important; }` en `src/styles/global.css` y el estilo inline `style="scroll-snap-stop: always;"` en cada `<article>`.
     - Esto obliga físicamente al motor de scroll táctil del navegador (en iOS Safari, Android Chrome y emuladores de escritorio) a detener la inercia en la tarjeta inmediatamente siguiente, impidiendo por completo que un gesto de deslizamiento con el pulgar salga disparado pasando de largo 5 productos.
  2. **Control de Gestos Táctiles (`touchstart` / `touchend`):**
     - Se incorporó un manejador de eventos táctiles en JavaScript nativo que detecta swipes horizontales intencionales (`deltaX > 35px`) y dispara el desplazamiento controlado `scrollSlider('next')` o `scrollSlider('prev')`.
  3. **Cálculo Exacto de Distancia entre Tarjetas (`offsetLeft`):**
     - Se sustituyó el cálculo anterior por `secondCard.offsetLeft - firstCard.offsetLeft`, obteniendo la distancia real y exacta en píxeles enteros entre productos.
  4. **Liberación Temporal de Snap durante el Desplazamiento Programático:**
     - Al presionar las flechas o ejecutar swipe, se desactiva brevemente `scrollSnapType = 'none'` para permitir un desplazamiento fluido con `scrollBy`, reactivándose 400ms después. Esto evita el conocido bug de Chromium donde el algoritmo de snap interfiere en tiempo real con la animación y salta páginas enteras.
  5. **Breakpoint Móvil Alineado a `< 768px` (`< md`):**
     - Se sincronizó el umbral de avance unitario a `< 768px`, garantizando coherencia con el menú hamburguesa del Header móvil.
- **Por qué:** En la versión móvil, los usuarios interactúan principalmente deslizando con el dedo (gesto táctil). Sin `scroll-snap-stop: always`, la física de aceleración nativa del navegador saltaba múltiples tarjetas en bloque (5 productos a la vez). Con este blindaje combinado de CSS y JavaScript táctil, el carrusel avanza estrictamente de a 1 producto a la vez tanto por toque directo como por flechas.
- **Especialistas activados:**
  - `ux-ui`: Análisis del comportamiento de inercia táctil en móviles y diseño de la física de detención unitaria estricta (`scroll-snap-stop: always`).
  - `desarrollo`: Implementación de listeners táctiles `touchstart`/`touchend`, cálculo con `offsetLeft`, desconexión temporal de snap durante animación y clases CSS dedicadas.
  - `qa`: Comprobación con ESLint (0 errores), compilación estática de 50 páginas en 4.03s y verificación de sintaxis.
  - `docs-seo`: Actualización del registro en `docs/HISTORIAL.md`.
- **Commit asociado:** `f17c74f` · `fix(carousel): fuerza detencion unitaria con scroll-snap-stop always y soporte touch swipe en movil`

### 2026-11-18 · `phase/02-catalog` · adaptacion de desplazamiento suave y unitario en carruseles de producto para movil
- **Qué:** Corrección y perfeccionamiento de la interacción en los carruseles horizontales de producto (`ProductSlider.astro`) presentes en la página principal (*"Productos en Oferta"* y *"Novedades de la Semana"*):
  1. **Navegación Discreta y Unitaria en Móvil:**
     - En pantallas móviles (`< 640px`), el botón siguiente (`>`) y anterior (`<`) ahora avanzan **exactamente 1 producto por clic** (`cardWidth + gap`) en lugar de saltar el 85% del ancho del viewport o avanzar 5 productos como en escritorio.
     - En tablets (`640px` a `1023px`), el carrusel avanza 2 productos por clic.
     - En escritorio (`>= 1024px`), avanza 3 productos por clic, manteniendo siempre productos visibles de referencia para no perder la orientación visual.
  2. **Alineación Perfecta con CSS Scroll Snap:**
     - Se reemplazó el `scrollBy` porcentual por un cálculo matemático discreto que calcula el múltiplo entero de snap-point (`Math.floor((current + step + 5) / step) * step`), garantizando que al presionar las flechas la tarjeta quede 100% encajada al borde izquierdo sin sacudidas ni desalineaciones.
  3. **Gestión de Estados en Botones de Navegación:**
     - Los botones de navegación ahora detectan dinámicamente si se ha llegado al inicio (`scrollLeft <= 4`) o al final de la lista, desactivándose de forma accesible (`disabled` y `opacity-30 cursor-not-allowed`).
  4. **Experiencia Táctil y Prevención de Desbordamiento:**
     - Se incorporó `overscroll-x-contain` en el contenedor de productos para evitar que el gesto táctil horizontal arrastre accidentalmente la navegación del navegador en dispositivos Android e iOS.
     - Se añadió la clase utilitaria `.scrollbar-none` en `src/styles/global.css` para suprimir barras de desplazamiento nativas antiestéticas en Firefox, Chrome y Safari.
  5. **Encabezado Adaptado a Pantallas Angostas:**
     - Se unificó el encabezado con `flex items-end justify-between`, ubicando las flechas de navegación a la derecha en la misma línea visual sin crear saltos de línea innecesarios.
- **Por qué:** El usuario detectó que en el modo móvil los carruseles saltaban bruscamente 5 productos de golpe (heredado de la lógica desktop), lo que dificultaba explorar el catálogo y generaba una experiencia tosca. Al avanzar de a 1 producto en móvil, el usuario puede revisar cada oferta detalladamente sin perderse nada.
- **Especialistas activados:**
  - `ux-ui`: Rediseño de la jerarquía del encabezado del slider en móvil, definición del avance unitario (1 producto a la vez) para mantener el contexto visual en pantalla, y estados de desactivación en flechas.
  - `desarrollo`: Refactorización del script interactivo en `src/components/ProductSlider.astro` con cálculo dinámico de `getCardStep()` basado en `getBoundingClientRect()` y `getComputedStyle(gap)`, además de la regla CSS `.scrollbar-none` en `src/styles/global.css`.
  - `qa`: Validación de linter ESLint (0 errores), build de producción exitoso (50 páginas estáticas en 4.19s) y verificación de eventos táctiles.
  - `docs-seo`: Registro en `HISTORIAL.md` del cambio y actualización del estado actual de la Fase 2.
- **Commit asociado:** `224333a` · `fix(carousel): adapta desplazamiento en movil para avanzar de a un producto con snap suave`

### 2026-11-18 · `phase/02-catalog` · implementacion de menu hamburguesa y drawer movil con acordeones
- **Qué:** Implementación integral de la experiencia de navegación móvil para smartphones:
  1. **Cabecera Móvil Limpia y Despejada:**
     - Botón hamburguesa accesible (`#mobile-drawer-toggle`) visible en viewports móviles (`< md`) con gestión de atributos de accesibilidad (`aria-expanded`, `aria-controls`).
     - Ocultamiento de la barra horizontal de categorías de escritorio en pantallas pequeñas (`hidden md:block`), eliminando desbordamientos y desplazamientos rotos.
     - Formulario de búsqueda móvil conectado con `action="/catalogo"` y `name="q"`.
  2. **Drawer Lateral Deslizante (Offcanvas `#mobile-nav-drawer`):**
     - Panel flotante desde la izquierda (`w-[85%] max-w-sm`) con estilo Warm Biscuit (`#FAF7F2`), fondo oscuro con desenfoque (`#mobile-drawer-backdrop`) y botón de cierre (`✕`).
     - Selector de comuna de despacho integrado en el drawer, sincronizado con el modal de regiones de Chile (`#mobile-drawer-region-text`).
     - Acceso directo destacado a *"Ver Todo el Catálogo"* (22 productos).
  3. **Acordeones Táctiles para Categorías:**
     - Cada categoría (`Mascotas`, `Perros`, `Gatos`, `Accesorios`, `Farmacia & Salud`, `Ofertas Flash`) cuenta con su botón de acordeón con icono, título y flecha con rotación animada de 180°.
     - Al tocar una categoría, despliega sus subgrupos organizados con áreas táctiles amplias (mínimo 44px de altura) y enlace directo a *"Ver todo en [Categoría] →"*.
  4. **Atención y Ayuda al Cliente:**
     - Enlaces directos a inicio de sesión y botón verde de contacto directo a asesoría veterinaria por WhatsApp (`https://wa.me/...`).
  5. **Comportamiento Interactivo Nativo (JavaScript Puro):**
     - Apertura y cierre suave con transiciones CSS (`translate-x`).
     - Bloqueo de scroll del body (`overflow-hidden`) cuando el menú está abierto.
     - Cierre automático al tocar el backdrop, presionar la tecla `Escape` o hacer clic en cualquier enlace.
     - Sincronización bidireccional en `RegionModal.astro` para actualizar la comuna seleccionada en el drawer móvil.
- **Archivos clave:** `src/components/Header.astro`, `src/components/RegionModal.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Construcción del componente Drawer, acordeones y controladores de eventos en JavaScript nativo.
  - `ux-ui`: Dirección de arte mobile-first, zonas táctiles accesibles (44px), transiciones fluidas y eliminación de la saturación visual en pantallas móviles.
  - `qa`: Compilación de 50 páginas estáticas en 4.10s, 0 errores en ESLint y pruebas de renderizado en DOM.
  - `docs-seo`: Registro en bitácora histórica y actualización de matriz de decisiones en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · auditoria y correccion de rutas de subcategorias en cabecera
- **Qué:** Auditoría integral y corrección de las 30 subcategorías de navegación del Header:
  1. **Nuevas Rutas Especializadas en `src/pages/categoria/[categoria].astro`:**
     - `/categoria/suplementos`: Colección dedicada a suplementos articulares y nutricionales con glucosamina, condroprotectores y aceite de salmón (resolviendo el desvío erróneo hacia la categoría general de seniors).
     - `/categoria/dermocosmetica`: Colección dedicada a shampoos hipoalergénicos con extracto de avena y cuidado dermoprotector.
  2. **Corrección de Enlaces Mapeados en `src/components/Header.astro`:**
     - `Farmacia & Salud > Glucosamina Articular`: redirigido de `/categoria/seniors` a `/categoria/suplementos`.
     - `Farmacia & Salud > Omega 3 Aceite Salmón`: redirigido de `/categoria/seniors` a `/categoria/suplementos`.
     - `Farmacia & Salud > Shampoos Hipoalergénicos`: redirigido a `/categoria/dermocosmetica`.
     - `Gatos > Fuentes de Agua Eléctricas`: redirigido de `/categoria/smart-pet` a su ruta nativa `/categoria/hidratacion`.
     - `Gatos > Arena Bentonita Blanca`: enfocado con query param `/categoria/higiene-cuidados?q=arena`.
     - `Gatos > Snacks Cremosos Churu`: enfocado con filtro de gato `/categoria/snacks-premios?pet=gatos`.
     - `Perros > Snacks Dentales & Premios`: enfocado con filtro de perro `/categoria/snacks-premios?pet=perros`.
     - `Perros > Arneses Antitirones`: enfocado con `/categoria/paseo-seguridad?pet=perros`.
     - `Perros > Shampoos Dermoprotectores`: redirigido a `/categoria/dermocosmetica`.
     - `Ofertas Flash > Combos Cachorros`: enfocado con `/categoria/packs-promocionales?q=cachorro`.
     - `Ofertas Flash > Alimentos en Oferta`: corregido de `/categoria/alimentos-perro` a `/categoria/ofertas?q=alimento`.
  3. **Soporte de Búsqueda Paramétrica por URL en `[categoria].astro`:**
     - Lectura en JavaScript nativo del parámetro `?q=...` o `?search=...`, precompletando el input de búsqueda de la categoría y filtrando la grilla automáticamente al cargar.
  4. **Validación Exhaustiva:**
     - Script automatizado verificó que las **30 URLs de cabecera** retornan **HTTP 200 OK** y muestran sus productos pertinentes.
- **Archivos clave:** `src/components/Header.astro`, `src/pages/categoria/[categoria].astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Creación de rutas `suplementos` y `dermocosmetica`, soporte de `?q=` en `[categoria].astro` y corrección de las 30 URLs en `Header.astro`.
  - `qa`: Script de auditoría de enlaces en servidor local (30/30 OK), 0 errores en ESLint y compilación de 50 páginas estáticas en 3.53s.
  - `docs-seo`: Actualización de la matriz de decisiones y registro en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · nombres limpios de cachorros/gatitos y activacion de filtro por mascota
- **Qué:** Refinamiento de la navegación por etapas de vida y enriquecimiento de las páginas de categoría con filtros por especie:
  1. **Nombres Limpios en Español sin Anglicismos Dobles:**
     - Se eliminaron todos los textos secundarios redundantes en inglés (`Puppy`, `Kitten`) en `src/components/Header.astro` y en las categorías.
     - Etiquetas estandarizadas a **Cachorros** y **Gatitos** (tanto en Mascotas como en los menús de Perros y Gatos).
  2. **Activación Automática de Filtros por Especie (`?pet=perros` / `?pet=gatos`):**
     - Al hacer clic en *"Cachorros"* o *"Perros Adultos"* bajo la columna de Perros, la URL resultante incluye el parámetro `?pet=perros`, activando de forma visual y funcional la píldora `🐶 Perros`.
     - Al hacer clic en *"Gatitos"* o *"Gatos Adultos"*, se activa automáticamente la píldora `🐱 Gatos`.
  3. **Píldoras de Filtro Rápido en Categorías (`[categoria].astro`):**
     - Se añadieron los botones interactivos `[Todos]`, `[🐶 Perros]` y `[🐱 Gatos]` sobre la grilla de productos de cada categoría.
     - Permiten al usuario alternar entre especies con un solo toque y actualizan el contador en tiempo real.
  4. **Filtro Focalizado en `cachorros`, `adultos` y `seniors`:**
     - Se limpió el filtro base de `cachorros` en `[categoria].astro` para excluir productos adultos no pertinentes (como arenas sanitarias de 10kg), dejando 7 productos especializados en apego, confort y nutrición de primeras etapas.
- **Archivos clave:** `src/components/Header.astro`, `src/pages/categoria/[categoria].astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Implementación de botones de filtro por especie y soporte de parámetros `pet` en `[categoria].astro`, ajuste de URLs en `Header.astro`.
  - `ux-ui`: Claridad lingüística en español neutro y experiencia fluida de filtrado acorde a la expectativa del usuario.
  - `qa`: Compilación limpia de 48 páginas estáticas en 4.02s y verificación en servidor local.
  - `docs-seo`: Registro en bitácora de decisiones e historial del proyecto.

### 2026-11-18 · `phase/02-catalog` · barras de busqueda reactivas en categorias y menu mascotas por etapas
- **Qué:** Implementación de dos optimizaciones críticas de navegación y descubrimiento:
  1. **Barras de Búsqueda y Ordenamiento en todas las Categorías (`src/pages/categoria/[categoria].astro`):**
     - Integración de barra de búsqueda reactiva en tiempo real en cada página de categoría (`/categoria/perros`, `/categoria/gatos`, `/categoria/accesorios`, `/categoria/farmacia-salud`, `/categoria/ofertas`, `/categoria/mascotas`, `/categoria/cachorros`, `/categoria/adultos`, `/categoria/seniors`).
     - Normalización completa de búsqueda: insensible a mayúsculas/minúsculas y a tildes/acentos (ej. "arnes" encuentra "Arnés", "salmon" encuentra "Salmón").
     - Selector de ordenamiento dinámico en cliente (destacados, menor precio, mayor precio, mejor valorados).
     - Contador de productos reactivo sincronizado con el banner y estado vacío accesible con botón "Limpiar búsqueda" cuando no hay coincidencias.
     - Conexión del buscador central del Header (`#site-search`) para enviar el formulario a `/catalogo?q=...`.
  2. **Refactorización de la pestaña Mascotas (`src/components/Header.astro` y `[categoria].astro`):**
     - Se eliminó el grupo redundante "Colecciones Especiales" (packs, camas, smart-pet) que duplicaba innecesariamente el catálogo.
     - La navegación de Mascotas se organizó estrictamente por etapas de vida:
       - **Perros por Etapa:** Cachorros (Puppy), Perros Adultos, Perros Senior (7+).
       - **Gatos por Etapa:** Gatitos (Kitten), Gatos Adultos, Gatos Senior (7+).
     - La página `/categoria/mascotas` ahora filtra de forma focalizada los 8 productos especializados en etapas de vida de caninos y felinos.
- **Archivos clave:** `src/components/Header.astro`, `src/pages/categoria/[categoria].astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Implementación de la barra de búsqueda y lógica de filtrado/ordenamiento en JS nativo sin dependencias en `[categoria].astro`, y ajuste de subcategorías en `Header.astro`.
  - `ux-ui`: Claridad visual y editorial de la pestaña Mascotas orientada a etapas de edad, manteniendo consistencia y accesibilidad en el buscador y estado vacío.
  - `qa`: Compilación de 48 páginas estáticas en 3.71s, 0 errores en ESLint y verificación de funcionamiento en servidor local.
  - `docs-seo`: Actualización de la bitácora de decisiones y registro histórico en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · rutas dedicadas para accesorios, farmacia, ofertas y mascotas con filtros sincronizados
- **Qué:** Solución integral del enrutamiento por categoría para evitar redirecciones genéricas al catálogo completo:
  1. **Nuevas Rutas Dinámicas en `src/pages/categoria/[categoria].astro`:**
     - `/categoria/accesorios`: Colección filtrada con los 12 productos de confort, paseo, smart pet, descanso y juguetes (arneses, collares, camas memory foam, mochilas, rascadores, comederos WiFi, fuentes y mantas térmicas).
     - `/categoria/farmacia-salud` (y alias `/categoria/farmacia`): Colección con los 6 productos de suplementación articular, dermocosmética con avena, cuidado dental e higiene.
     - `/categoria/ofertas` (y alias `/categoria/ofertas-flash`): Colección que reúne exclusivamente los productos con descuento activo, packs promocionales y ofertas especiales.
     - `/categoria/mascotas`: Vista global de mascotas con selección completa y acceso directo a las etapas de vida.
  2. **Actualización de Enlaces en Header y Footer:**
     - En `src/components/Header.astro`, tanto el botón principal de cada categoría como el enlace *"Ver todo en [Categoría] →"* del mega-menú apuntan directamente a su ruta dedicada (`/categoria/accesorios`, `/categoria/farmacia-salud`, `/categoria/ofertas`, `/categoria/mascotas`).
     - En `src/components/Footer.astro`, se sustituyeron las anclas antiguas `#perros`, `#gatos`, `#ofertas` por sus rutas estáticas reales.
  3. **Sincronización de Filtros en `/catalogo`:**
     - Se agregaron las píldoras de filtro rápido `🎾 Accesorios` y `🩺 Farmacia & Salud`.
     - Se dotó al listado de soporte para el parámetro URL `?filter=...` o `?categoria=...`, activando el filtro correspondiente automáticamente.
- **Archivos clave:** `src/pages/categoria/[categoria].astro`, `src/components/Header.astro`, `src/pages/catalogo/index.astro`, `src/components/Footer.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Implementación de filtros paramétricos en `[categoria].astro` y `catalogo/index.astro`, actualización de rutas en `Header.astro` y `Footer.astro`.
  - `ux-ui`: Coherencia de expectativas de usuario (hacer clic en una categoría muestra única y exclusivamente los productos pertinentes).
  - `qa`: Compilación de 48 páginas estáticas en 3.34s, 80 imágenes WebP optimizadas y verificación HTTP 200 en todas las nuevas rutas.
  - `docs-seo`: Actualización de la bitácora de decisiones y registro de cambios en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · megamenu vitrina split con microsvgs y sin emojis en header oficial
- **Qué:** Implementación en producción de la **Opción 1B** aprobada por el usuario en `src/components/Header.astro`:
  1. **Vitrina Híbrida Split Showcase en todas las Categorías:** Tarjeta flotante moderna (`w-[620px]` a `w-[680px]`) con división en 3 columnas: 2 columnas de navegación con micro-SVGs lineales monocromáticos y 1 columna dedicada a tarjeta promocional destacada con imagen real optimizada de producto (`astro:assets`), badge de ahorro y botón directo a colección.
  2. **Erradicación Total de Emojis en el Header:** Sustitución de emojis en pestañas (`🐾`, `🐶`, `🐱`, `🎾`, `🩺`, `🔥`) por iconos vectoriales SVG de trazo fino (`stroke-2`) elegantes y monocromáticos.
  3. **Alineación Inteligente Anti-Desborde:** Las categorías de la derecha (`Accesorios`, `Farmacia & Salud`, `Ofertas Flash`) alinean su menú a `right-0` para prevenir cualquier desborde fuera del viewport.
- **Archivos clave:** `src/components/Header.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de arte definitiva para el mega-menú de escritorio, elevación visual, micro-interacciones y armonía cromática con la identidad Warm Biscuit.
  - `desarrollo`: Refactorización integral de `Header.astro` con micro-SVGs, optimización de imágenes locales WebP y compatibilidad con accesibilidad por teclado (`:focus-within`).
  - `qa`: Compilación de 42 páginas en 4.23s con 80 imágenes WebP optimizadas y ESLint limpio con código 0.
  - `docs-seo`: Actualización de la bitácora de decisiones y registro de cambios en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · depuracion de emojis y variantes tipografia limpia vs micro-svgs
- **Qué:** Actualización del laboratorio comparativo (`src/pages/preview-megamenu.astro`) en respuesta a la retroalimentación del usuario:
  1. **Eliminación Total de Emojis:** Se retiraron todos los emojis de alimentos, snacks, huesos, camas y juguetes del menú de subcategorías.
  2. **Opción 1A (Tipografía Limpia & Sofisticada):** Cero iconos. La navegación se sustenta en tipografía editorial con kickers en tracking abierto, títulos nítidos, subtítulos discretos y un micro-indicador de flecha sutil (`→`) que aparece suavemente al hacer hover sobre la tarjeta.
  3. **Opción 1B (Con Micro-SVGs Lineales Monocromáticos):** Añade pequeños iconos vectoriales SVG de trazo fino (1.75px) en tono café/rosa sobrio, sin colores chillones, aportando anclaje visual rápido y sobrio.
  4. **Tarjeta Promocional Refinada:** Mantiene el banner split lateral con fotografía real de producto optimizada, badge textual limpio (`Hasta 32% OFF`) y botón CTA directo.
- **Archivos clave:** `src/pages/preview-megamenu.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Depuración visual completa, reemplazo de emojis por jerarquía tipográfica y diseño de micro-iconos SVG coherentes.
  - `desarrollo`: Refactorización de componentes y datos en la página de preview.
  - `qa`: Compilación limpia de 42 páginas en 3.61s y ESLint verificado con código 0.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · laboratorio comparativo de mega-menus para evaluar subcategorias
- **Qué:** Creación de una página de laboratorio de diseño (`src/pages/preview-megamenu.astro`) para evaluar dos composiciones modernas de subcategorías:
  1. **Opción 1 · Vitrina Híbrida Split Showcase (Estilo Retail Moderno):** Divide el menú en 2/3 para navegación táctil con micro-iconos y descripciones cortas, y 1/3 para una tarjeta promocional destacada con imagen real optimizada de producto/pack (`astro:assets`), badge comercial (`🔥 Hasta 32% OFF`) y botón CTA directo.
  2. **Opción 2 · Grilla Modular de Píldoras Visuales (Estilo Boutique Minimalista):** Grilla simétrica de 3 columnas de tarjetas individuales con iconos grandes de color suave, títulos en negrita y subtítulos explicativos.
  3. **Demostración Interactiva y Vista Abierta:** La página incluye una barra de navegación funcional con hover activo y dos tarjetas gigantes de vista abierta estática para inspeccionar cada detalle tipográfico, espaciado y contraste cromático.
- **Archivos clave:** `src/pages/preview-megamenu.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de arte de las dos alternativas, micro-interacciones, armonía de color con la identidad cálida y tipografía con jerarquía.
  - `desarrollo`: Creación de la página en Astro 5+ con imágenes optimizadas y diseño responsive sin dependencias de terceros.
  - `qa`: Compilación de 42 páginas en 2.93s, ESLint pasando al 100% y validación de código HTTP 200 en `/preview-megamenu`.
  - `docs-seo`: Actualización de la bitácora de decisiones y registro de cambios en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · mega-menu desplegable hover y focus con subcategorias activas
- **Qué:** Solución integral del despliegue del Mega-Menú interactivo en la barra inferior del Header (`src/components/Header.astro`):
  1. **Desbloqueo de Recorte de Contenedor (Overflow Clipping):** Se agregó `md:overflow-visible` al elemento `<ul>` de navegación. En especificación CSS, `overflow-x: auto` fuerza automáticamente `overflow-y` a recortar los elementos hijos absolutos; con `md:overflow-visible` en desktop los menús flotantes descienden libremente sobre la página.
  2. **Reglas CSS Scoped con Animación Suave:** En lugar de depender de modificadores arbitrarios de grupo de Tailwind (`group-hover/menu`) que no eran reconocidos por el compilador v4, se implementaron reglas CSS directas en bloque `<style>` de Astro (`.nav-item:hover > .nav-dropdown`, `.nav-item:focus-within > .nav-dropdown`).
  3. **Rotación de Flecha y Accesibilidad por Teclado:** La flecha SVG rota 180 grados suavemente (`.nav-arrow`) y el menú se abre automáticamente al navegar con la tecla `Tab` (`:focus-within`), garantizando accesibilidad total sin JavaScript.
  4. **Puente de Hover sin Parpadeos:** Contenedor con `pt-2` que conecta el botón de la categoría con la tarjeta flotante sin brechas muertas de cursor.
  5. **Alineación Inteligente Anti-Desborde:** Las categorías de la derecha (`Farmacia & Salud`, `Ofertas Flash`) alinean su tarjeta a `right-0` para prevenir desbordes laterales fuera de la ventana.
  6. **Enlaces Específicos y Funcionales en Subcategorías:** Cada subcategoría contiene enlaces reales a colecciones del ecommerce (`/categoria/cachorros`, `/categoria/adultos`, `/categoria/seniors`, `/categoria/alimentos-perro`, `/categoria/alimentos-gato`, `/categoria/packs-promocionales`, `/categoria/smart-pet`, `/categoria/higiene-cuidados`).
- **Archivos clave:** `src/components/Header.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Refactorización de marcado semántico, eliminación del recorte de overflow, scoped CSS con keyframes e hidratación de URLs activas.
  - `ux-ui`: Animación sutil de entrada (0.18s), rotación de chevron indicador, soporte a `prefers-reduced-motion` y distribución en 2 columnas por categoría.
  - `qa`: Compilación limpia de 41 páginas en 2.80s y ESLint sin errores.
  - `docs-seo`: Actualización de la memoria técnica del proyecto en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · normalizacion de acentos en buscador, navegacion por etapas de vida y categoria seniors
- **Qué:** Implementación de las mejoras de usabilidad y navegación solicitadas por el usuario:
  1. **Búsqueda Tolerante a Acentos y Mayúsculas/Minúsculas (`src/pages/catalogo/index.astro`):** Se implementó una función de normalización Unicode NFD (`normalizeText`) que elimina marcas diacríticas y convierte a minúsculas tanto la consulta como el nombre del producto. Ahora al buscar *"arnes"*, *"Arnés"*, *"salmon"* o *"SALMÓN"* los resultados coinciden sin exigir tildes ortográficas.
  2. **Ancla Local en Ofertas Flash (`src/components/Header.astro`):** Se corrigió `Ofertas Flash` para que use `href: '/#ofertas'`, manteniendo al usuario en la página y desplegando su menú sin forzar la redirección a `/catalogo`.
  3. **Reemplazo y Reubicación de "Pequeñas Mascotas" por "Mascotas" en Header:** Se eliminó la pestaña sin productos "Pequeñas Mascotas" y se incorporó **"🐾 Mascotas"** como primer elemento de la barra de navegación (antes de Perros), con subcategorías estructuradas en torno a las **Etapas de Vida** (*Cachorritos & Gatitos*, *Compañeros Adultos* y *Fiel Amigo Senior 7+*).
  4. **Creación de Productos Especializados para Seniors:** Se agregaron 2 productos a la colección JSON:
     - `alimento-senior-perro-articular-7plus-3kg` (Nutrición suave con glucosamina y condroitina para perros mayores de 7 años, \$23.990).
     - `suplemento-articular-senior-glucosamina-60comp` (Comprimidos masticables sabor hígado para alivio de rigidez articular en perros y gatos, \$14.990).
  5. **Nuevas Rutas Dinámicas por Etapa de Vida:** Se generaron `/categoria/cachorros`, `/categoria/adultos` y `/categoria/seniors` en `src/pages/categoria/[categoria].astro`, y se enlazaron las 3 tarjetas de `LifeStageBanners.astro` directamente a estas rutas.
- **Archivos clave:** `src/pages/catalogo/index.astro`, `src/components/Header.astro`, `src/components/LifeStageBanners.astro`, `src/pages/categoria/[categoria].astro`, `src/content/productos/*.json` (2 nuevos), `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Normalización NFD en JS nativo, configuración de rutas dinámicas por lifeStage y modelado de productos senior.
  - `ux-ui`: Estructura del megamenú por etapas de vida, tolerancia de búsqueda y experiencia de usuario.
  - `qa`: Compilación exitosa de 41 páginas estáticas en 2.86s con 76 imágenes WebP optimizadas y validación HTTP 200.
  - `docs-seo`: Actualización de la memoria técnica y bitácora de decisiones.

### 2026-11-18 · `phase/02-catalog` · calibracion de buscador exclusivo por nombre y navegacion en header
- **Qué:** Ajustes de usabilidad solicitados por el usuario:
  1. **Buscador Estrictamente por Nombre de Producto (`src/pages/catalogo/index.astro`):** Se restringió la búsqueda en tiempo real exclusivamente al nombre del producto (`name.includes(query)`), descartando categoría y tipo de mascota en la coincidencia de texto para evitar falsos positivos y respetar los botones de filtro dedicados (Todos, Packs, Perros, Gatos, Ofertas).
  2. **Placeholder Intuitivo:** Se actualizó a `Buscar producto por nombre (ej. Salmón, Churu, Arnés, Cama)...`.
  3. **Ajuste de Enlaces en Header (`src/components/Header.astro`):** Se corrigieron los enlaces de *Farmacia & Salud* (`/#farmacia`) y *Pequeñas Mascotas* (`/#pequenas-mascotas`) para que mantengan el mismo comportamiento de *Accesorios* (`/#accesorios`), desplegando su menú sin forzar una redirección inconsistente a `/catalogo`.
- **Archivos clave:** `src/pages/catalogo/index.astro`, `src/components/Header.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Refactor de la condición de búsqueda en JS y ajuste de rutas en Header.
  - `ux-ui`: Precisión de copy en placeholder y consistencia de navegación.
  - `qa`: Build limpio de 36 páginas estáticas en 2.57s y ESLint con 0 errores.
  - `docs-seo`: Actualización de la memoria técnica.

### 2026-11-18 · `phase/02-catalog` · ampliacion a 20 productos con packs reales, buscador y botones inclusivos
- **Qué:** Implementación de las mejoras de usabilidad e inclusión solicitadas por el usuario para la Fase 2:
  1. **Rediseño Inclusivo de Tarjetas de Producto:** Se reemplazó el botón circular con el signo `+` (poco intuitivo para personas adultas) por un botón prominente de alta accesibilidad con icono de carrito de compras y texto explícito (**"Agregar"** en carruseles y **"Agregar al carrito"** en catálogo y categorías), con feedback visual inmediato ("¡Agregado!") e incremento del badge del Header.
  2. **Ampliación del Catálogo a 20 Productos:** Se agregaron 10 nuevas variantes tipadas con Zod y sus correspondientes fotografías de estudio generadas por IA:
     - **5 Packs Promocionales Reales:** *Pack Bienvenida Cachorro* (alimento + mordedor + manta), *Pack Felino Confort & Diversión* (rascador + churu + varita), *Pack Paseo Seguro* (arnés reflectante + correa + dispensador), *Pack Higiene Felina Total* (arena 10kg + pala + tapete panal) y *Pack Descanso Dúo* (cama circular + manta sherpa).
     - **5 Productos Esenciales a Precio Regular (Sin oferta):** *Arena Bentonita Blanca 10kg*, *Shampoo Hipoalergénico de Avena 500ml*, *Pelota Interactiva Dispensadora de Premios*, *Manta Térmica Sherpa 80x60cm* y *Collar de Seguridad Reflectante*.
  3. **Barra de Búsqueda Integrada en el Catálogo General (`/catalogo`):** Se implementó una barra de búsqueda en tiempo real con icono, botón de limpieza instantánea (`✕`) y filtrado cruzado con píldoras rápidas (Todos, 🎁 Packs Ahorro, 🐶 Perros, 🐱 Gatos, 🔥 Ofertas) y selector de ordenamiento.
  4. **Nuevas Rutas Dinámicas de Categoría:** Se crearon `/categoria/packs-promocionales` e `/categoria/higiene-cuidados` y se actualizó `CircularCategories.astro` para que "Packs Promocionales" conduzca directamente a su colección real.
  5. **Conexión del CTA de Catálogo:** El banner emocional "Porque tus peluditos merecen lo mejor" ahora enlaza directamente a `/catalogo` en vez del ancla `#ofertas`.
- **Archivos clave:** `src/components/ProductSlider.astro`, `src/pages/catalogo/index.astro`, `src/pages/categoria/[categoria].astro`, `src/components/CircularCategories.astro`, `src/components/CatalogCtaBanner.astro`, `src/pages/index.astro`, `src/content/productos/*.json` (10 nuevos), `src/assets/products/*.jpg` (10 nuevas), `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de diseño inclusivo para todas las edades, botones de compra accesibles, jerarquía de packs y tarjetas de producto.
  - `desarrollo`: Implementación de la barra de búsqueda en vivo, lógica de filtros JS nativo, esquemas JSON y rutas dinámicas.
  - `qa`: Compilación exitosa de 36 páginas estáticas en 2.63s con 76 imágenes WebP optimizadas, ESLint limpio con 0 errores y validación HTTP 200 en endpoints.
  - `docs-seo`: Actualización de la memoria técnica y bitácora de decisiones.

### 2026-11-18 · `phase/02-catalog` · implementacion de catalogo general y rutas dinamicas por categoria
- **Qué:** Implementación del hito final de la Fase 2 (Catálogo & Contenido):
  1. **Catálogo General con Filtros Interactivos (`src/pages/catalogo/index.astro`):** Vista de catálogo completa con selector de filtros por especie (Todos, Perros, Gatos, Ofertas) y ordenamiento por menor precio, mayor precio y mejor valorados en JavaScript nativo puro, contador dinámico de resultados y estado vacío intuitivo.
  2. **11 Rutas Dinámicas por Categoría (`src/pages/categoria/[categoria].astro`):** Generación estática con `getStaticPaths` para perros, gatos, alimentos-perro, alimentos-gato, camas-confort, rascadores-camas, snacks-premios, paseo-seguridad, smart-pet, viajes-paseo e hidratacion con banner temático, descripción y conteo.
  3. **Conexión de Enlaces Globales:** Se actualizaron `src/components/CircularCategories.astro` y la barra de navegación del Header (`src/components/Header.astro`) para apuntar a las rutas dinámicas reales de la tienda.
  4. **Programación del Modo Nocturno:** Siguiendo la instrucción del usuario, se agendó la activación del modo nocturno (botón sol/luna en Navbar) exactamente al inicio de la Fase 3 (Carrito Interactivo) para validar el contraste sobre la tienda completa.
- **Archivos clave:** `src/pages/catalogo/index.astro`, `src/pages/categoria/[categoria].astro`, `src/components/CircularCategories.astro`, `src/components/Header.astro`, `docs/PLAN.md`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Construcción del catálogo general con filtrado JS nativo, rutas dinámicas y conexión de enlaces.
  - `ux-ui`: Diseño de tarjetas de categoría, badges temáticos y experiencia responsive.
  - `qa`: Compilación exitosa de 24 páginas estáticas en 2.77s, ESLint limpio con 0 errores y validación de endpoints HTTP 200 en servidor local.
  - `docs-seo`: Actualización de la hoja de ruta en `docs/PLAN.md` y memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-18 · `phase/02-catalog` · implementacion de pagina 404 y ficha dinamica de producto
- **Qué:** Implementación del segundo hito de la Fase 2 (Catálogo & Contenido) e incorporación de la página 404 animada solicitada por el usuario:
  1. **Página 404 Personalizada con Ilustración SVG Animada (`src/pages/404.astro`):** Se adaptó la reconocida ilustración de fantasmas amigables flotantes con animación CSS y respeto por `@media (prefers-reduced-motion: reduce)`, incorporando la paleta cálida `Warm Biscuit`, textos temáticos de mascotas ("¡Guau! Parece que esta página se perdió") y botones de retorno a la portada y al catálogo.
  2. **Conexión Dinámica de la Portada (`src/pages/index.astro`):** Se refactorizó la Home para consumir directamente `getCollection('productos')` en los sliders de "Ofertas Flash" y "Novedades de la Semana", eliminando más de 250 líneas de datos estáticos en favor de la fuente de verdad tipada con Zod.
  3. **Tarjetas de Producto Enlazables (`src/components/ProductSlider.astro`):** Tanto la imagen del producto como su título ahora son enlaces directos e interactivos a la ruta `/producto/${prod.slug}`.
  4. **Página Dinámica de Detalle de Producto (`src/pages/producto/[slug].astro`):** Ficha comercial completa con renderizado estático (`getStaticPaths`), breadcrumbs accesibles, imagen optimizada en WebP a gran tamaño, sellos de confianza de despacho, ahorro de precio, selector interactivo de cantidad (`-` / `+`), botón de compra con feedback visual sincronizado al badge del Header, lista de puntos clave (`features`), tabla de especificaciones técnicas y slider inferior de productos recomendados.
- **Archivos clave:** `src/pages/404.astro`, `src/pages/producto/[slug].astro`, `src/pages/index.astro`, `src/components/ProductSlider.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Creación de la página dinámica con `getStaticPaths`, enlace en sliders y refactor de la Home.
  - `ux-ui`: Adaptación del diseño 404 a la paleta cálida y jerarquía comercial de la ficha de producto.
  - `qa`: Compilación de 12 páginas estáticas en 2.93s, validación de estado HTTP 200 y 404 con script Node y servidor dev activo.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/02-catalog` · implementacion de content collections y 10 productos iniciales
- **Qué:** Implementación del primer hito de la Fase 2 (Catálogo & Contenido):
  1. **Configuración de Content Collections (`src/content.config.js`):** Se definió la colección `productos` utilizando el loader `glob` de Astro 5+ con validación exhaustiva mediante esquemas Zod (campos: id, slug, name, brand, description, shortDescription, price, originalPrice, discount, petType, category, categorySlug, lifeStage, rating, reviewsCount, stock, sku, badge, badgeColor, isOffer, isNew, isBestSeller, image con helper de Astro, imageAlt, features y specifications).
  2. **Modelado de Productos Iniciales (`src/content/productos/*.json`):** Se crearon 10 productos estructurados en formato JSON cubriendo perros, gatos, hidratación, confort, paseo y smart pet, vinculados directamente a sus fotografías optimizadas de alta fidelidad en `src/assets/products/`.
  3. **Verificación de Tipos y Compilación:** `npx astro sync` generó los tipos de contenido de forma automática y `astro build` verificó la integridad del catálogo en 2.44s.
- **Archivos clave:** `src/content.config.js`, `src/content/productos/*.json` (10 archivos), `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `desarrollo`: Creación de la configuración de Content Collections Astro 5 y esquemas Zod.
  - `qa`: Verificación de sincronización de tipos y compilación limpia con `astro build`.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/02-catalog` · cierre formal de fase 1 y apertura de fase 2
- **Qué:** Cierre formal de la Fase 1 (Diseño & Setup Base) y apertura de la Fase 2 (Catálogo & Contenido):
  1. **Integración en Ramas Base:** Se integró la rama `phase/01-design` en `develop` y posteriormente en `main` mediante fast-forward, consolidando el setup inicial, la arquitectura de layout, la identidad visual Market-Pet y el diseño completo de la portada.
  2. **Creación de Rama de Fase 2:** Se creó la rama `phase/02-catalog` a partir de `develop`.
  3. **Planificación de Catálogo:** Se actualizó el checklist en `docs/PLAN.md` detallando las tareas de modelado con Content Collections (Astro 5+), esquemas Zod, vistas por categoría, páginas de detalle de producto y optimización de imágenes con `astro:assets`.
- **Archivos clave:** `docs/PLAN.md`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `docs-seo`: Registro de transición de fase, actualización de estado en `HISTORIAL.md` y checklist de `PLAN.md`.
  - `qa`: Verificación de limpieza del árbol de trabajo y estado de ramas.

### 2026-11-17 · `phase/01-design` · unificacion integral de lienzo calido warm-biscuit en toda la web
- **Qué:** Validación y corrección exhaustiva del fondo en todas las secciones de la Home para lograr consistencia cromática total:
  1. **Eliminación de Fondos Blancos Aislados:** Se eliminó la clase `bg-white` que estaba fijada en los contenedores de `CircularCategories.astro` y en `ProductSlider.astro` (utilizado tanto para "Ofertas Flash" como para "Novedades de la Semana"). Ahora estas secciones descansan directamente sobre el lienzo cálido continuo `bg-canvas` (`#FAF7F2`).
  2. **Relieve Tridimensional en Tarjetas:** Al descansar el slider sobre el fondo cálido `#FAF7F2`, las tarjetas individuales de cada producto (`bg-white` con borde suave y sombra) ahora destacan con volumen, elevación y presencia visual clara, corrigiendo el problema de que todo se viera plano y blanco.
  3. **Armonización de TrustBar y Banner de Catálogo:** Se actualizó `TrustBar.astro` con fondo cálido coordinado `bg-[#F5F0E8]` y borde `border-[#E8E2D9]`, y en `CatalogCtaBanner.astro` se eliminó el degradado con `via-white` cambiándolo a `bg-transparent`, permitiendo que los arcos de las mascotas se integren con naturalidad sobre el lienzo.
  4. **Verificación de Cierre y Pie de Página:** Se confirmó que el bloque de comunidad (`ClubNewsletter.astro` con `mb-0`) y el pie de página cálido (`Footer.astro`) se conectan directamente sin franjas blancas ni divisiones intermedias.
- **Archivos clave:** `src/components/CatalogCtaBanner.astro`, `src/components/CircularCategories.astro`, `src/components/ProductSlider.astro`, `src/components/TrustBar.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Auditoría cromática completa de superficie; eliminación de parches blancos y validación del contraste entre tarjetas de producto y fondo general.
  - `desarrollo`: Refactorización de clases de fondo y degradados en componentes Astro.
  - `qa`: Compilación y verificación automatizada del HTML compilado en `dist/index.html` asegurando 100% ausencia de fondos blancos residuales en contenedores; linter y build pasando en 1.86s.
  - `docs-seo`: Actualización de la memoria técnica del proyecto en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · adopcion de lienzo calido warm-biscuit y eliminacion de espacio blanco sobre footer
- **Qué:** Ajustes de diseño de superficie y ritmo vertical entre secciones:
  1. **Lienzo Base Cálido (`#FAF7F2`):** Se actualizó la variable `--color-60-bg` en `src/styles/global.css` y las clases de `<html>` y `<main>` en `src/layouts/BaseLayout.astro` para usar la clase `bg-canvas`. Toda la tienda adopta el tono marfil sedoso, permitiendo que las tarjetas de producto en blanco puro (`bg-white`) resalten con relieve y volumen tridimensional natural.
  2. **Eliminación de la Franja Blanca Residual sobre el Footer:** En `src/components/ClubNewsletter.astro`, se eliminó el margen inferior (`my-8 sm:my-12` cambiado a `mt-10 sm:mt-16 mb-0`). La banda roja de comunidad ahora se extiende hacia la base y conecta de forma continua y directa con el pie de página cálido, resolviendo el espacio en blanco que mostraba 3 bloques desconectados.
- **Archivos clave:** `src/components/ClubNewsletter.astro`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Auditoría de ritmo vertical (eliminación del espacio residual inferior) y armonización de temperatura visual en el lienzo general.
  - `desarrollo`: Ajuste de tokens en CSS y clases Tailwind en layout y componentes.
  - `qa`: Compilación verificada en 1.73s con linter pasando sin errores.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · fijacion de footer warm-biscuit y limpieza de rutas de previsualizacion
- **Qué:** Consolidación de la identidad visual definitiva de la tienda en estilo boutique orgánica y retiro de componentes temporales:
  1. **Footer Warm Biscuit Oficial:** Se configuró la variante `warm-biscuit` como el valor predeterminado del pie de página (`Footer.astro`), logrando una simetría armónica total con el Navbar (ambos en marfil suave `#FAF7F2`, acentos crema y bordes tenues).
  2. **Limpieza de Páginas de Prueba:** Se eliminó la ruta temporal `src/pages/preview-navbars.astro`.
  3. **Limpieza de Layouts y Home:** Se removieron los parámetros de consulta `?navbar` y `?footer` junto con la barra flotante de previsualización en `src/pages/index.astro` y `src/layouts/BaseLayout.astro`, dejando el código limpio, canónico y en producción.
- **Archivos clave:** `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Validación de la simetría cromática cálida (apertura y cierre de página en tonos orgánicos que destacan el producto).
  - `desarrollo`: Configuración del valor predeterminado en `Footer.astro` y limpieza de código residual.
  - `qa`: Compilación verificada en 1.83s y ESLint 100% pasando sin errores.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · fijacion de navbar warm-biscuit e implementacion de alternativas de footer
- **Qué:** Ajustes de identidad visual basados en la preferencia del usuario y ampliación del laboratorio de diseño:
  1. **Navbar Oficial Warm Biscuit:** Se fijó la variante `warm-biscuit` (marfil suave `#FAF7F2` y acentos arena) como la cabecera predeterminada oficial de toda la tienda en `Header.astro`.
  2. **Variantes Cromáticas de Footer (`Footer.astro`):** Soporte para 4 estilos desacoplados mediante la prop `variant`:
     - `warm-biscuit`: Fondo marfil cálido (`#FAF7F2`) en simetría perfecta con el nuevo Navbar, botones de redes blancas en relieve y sellos de pago sobre arena suave.
     - `default` / `dark-stone`: El fondo carbón oscuro (`#1C1917`) de alto anclaje visual.
     - `deep-slate`: Azul pizarra de alta tecnología (`#020617` / `bg-slate-950`).
     - `soft-greige`: Gris claro minimalista y luminoso (`bg-stone-100`).
  3. **Ampliación del Laboratorio (`/preview-navbars`):** Se integró una sección completa dedicada al Footer, permitiendo evaluar las 4 opciones apiladas en vivo, comparar sus pros/contras y probarlas en la Home con un clic (`/?footer=warm-biscuit`, etc.).
- **Archivos clave:** `src/components/Header.astro`, `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `src/pages/preview-navbars.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Adaptación de la cabecera a estilo boutique orgánica y diseño de las 4 arquitecturas cromáticas de pie de página.
  - `desarrollo`: Soporte de props dinámicas en Astro y actualización de layouts y páginas de previsualización.
  - `qa`: Compilación en 1.63s, lint sin fallos y verificación de rutas con código 200.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · laboratorio de variantes de navbar y preparacion para modo nocturno
- **Qué:** Implementación del laboratorio interactivo y soporte de variantes cromáticas en el componente de cabecera (`Header.astro`) para evaluar las propuestas de navbar y compatibilidad con modo nocturno:
  1. **Soporte de Prop `variant` en `Header.astro`:** Permite renderizar 4 estilos bien diferenciados:
     - `dark-navy`: Estilo pizarra azul oscuro (`bg-slate-900`) con contraste supremo en el buscador y el carrito carmín, ideal para una transición transparente hacia el modo nocturno.
     - `warm-biscuit`: Estilo acogedor y orgánico (`bg-[#FAF7F2]`) en marfil y arena suave para pet boutiques.
     - `brand-carmin`: Franja vibrante superior en color corporativo (`bg-rose-600`) para retail masivo.
     - `default`: La cabecera actual blanca minimalista.
  2. **Página de Laboratorio Comparativo (`/preview-navbars`):**
     - Muestra las 3 alternativas + la actual renderizadas en vivo y apiladas en la misma pantalla para una comparación directa.
     - Cada bloque incluye su ficha técnica, análisis de ventajas UX/UI, puntuación de compatibilidad con modo nocturno y botón interactivo *"👁️ Ver la Home completa con este Navbar"*.
  3. **Previsualización en la Home (`/?navbar=...`):** `index.astro` soporta el parámetro `?navbar=<variante>` mostrando una barra indicadora superior con enlace directo para retornar al comparador.
- **Archivos clave:** `src/components/Header.astro`, `src/layouts/BaseLayout.astro`, `src/pages/preview-navbars.astro`, `src/pages/index.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Definición de las 3 paletas de cabecera, fichas comparativas y armonía con el futuro modo nocturno.
  - `desarrollo`: Refactorización modular de `Header.astro` con tokenizado dinámico de clases Tailwind y creación de `preview-navbars.astro`.
  - `qa`: Compilación y linter 100% limpios en 1.83s, rutas probadas con código 200.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · depuracion de redes sociales y logotipo oficial de whatsapp en footer
- **Qué:** Depuración de canales sociales en `Footer.astro` conforme a la retroalimentación del usuario:
  1. **Retiro de TikTok y YouTube:** Se eliminaron ambos canales dejando únicamente los 3 pilares de comunicación y venta del ecommerce: Instagram, Facebook y WhatsApp.
  2. **Logotipo Oficial Vectorial de WhatsApp:** Sustitución del icono genérico de bocadillo de texto por el glifo oficial de WhatsApp (bocadillo curvado con teléfono inclinado en su interior), tanto en el botón de red social como en la fila de datos de contacto.
- **Archivos clave:** `src/components/Footer.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Limpieza visual de canales no prioritarios y adopción del logotipo de marca oficial de WhatsApp para reconocimiento inmediato.
  - `desarrollo`: Actualización del array de datos y renderizado del nuevo SVG vectorial sin dependencias.
  - `qa`: Linters y compilación estática verificadas en 1.58s.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · footer moderno con redes sociales integradas, medios de pago y navegacion comercial
- **Qué:** Implementación y desacoplamiento del nuevo pie de página moderno (`Footer.astro`) en reemplazo del pie de página plano anterior en `BaseLayout.astro`:
  1. **Branding & Identidad:** Logo oficial Market-Pet con icono de huella en carmín y breve descripción de propósito enfocada en el cuidado y consentimiento de mascotas en Chile.
  2. **5 Redes Sociales Integradas:** Botones redondeados con iconos vectoriales SVG limpios y efectos *hover* dinámicos con los colores oficiales de cada red (Instagram con degradado rosa/ámbar/púrpura, TikTok en negro neutro, Facebook en azul corporativo, YouTube en rojo intenso y WhatsApp en esmeralda). Enlaces preparados de manera ficticia (`href="#"`) con `aria-label` accesible.
  3. **3 Columnas de Navegación Comercial:**
     - *Categorías:* Enlaces directos a Perros, Gatos, Accesorios y Farmacia/Salud.
     - *Servicio al Cliente:* Enlaces a Seguimiento de Despacho, Preguntas Frecuentes, Cambios & Devoluciones y Términos & Condiciones.
     - *Contacto & Despacho:* Horarios de atención, botón de asistencia directa por WhatsApp y correo electrónico oficial (`contacto@marketpet.cl`).
  4. **Barra de Medios de Pago & Seguridad:** Sellos informativos para Chile (Webpay Plus, Transbank, Visa, Mastercard, Redcompra, Transferencia Bancaria y cifrado SSL 256-bit).
  5. **Sub-footer:** Derechos reservados y especificación del stack tecnológico moderno (Astro 5 SSR, Tailwind CSS v4, JavaScript Nativo).
- **Archivos clave:** `src/components/Footer.astro`, `src/layouts/BaseLayout.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de arte del footer (estilo oscuro sofisticado `bg-stone-900`, hovers temáticos por red social y jerarquía de columnas de ecommerce).
  - `desarrollo`: Creación del componente `Footer.astro` en JavaScript nativo puro sin dependencias pesadas y refactorización modular de `BaseLayout.astro`.
  - `qa`: Validación de linters (`npm run lint`) y compilación Astro en 1.59s sin fallos.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · redefinicion de copy de comunidad market-pet y condiciones claras de cupon
- **Qué:** Ajustes de redacción persuasiva (*copywriting*) en `ClubNewsletter.astro` para mejorar la claridad del mensaje y la transparencia comercial:
  1. **Titular Centrado en Comunidad:** Se sustituyó la redacción anterior por *"Únete a nuestra comunidad de amantes de las mascotas"*, con kicker *"🐾 COMUNIDAD MARKET-PET"* y bajada que invita a recibir promociones, descuentos exclusivos de hasta $5.000 y consejos veterinarios.
  2. **Términos Claros en Letra Pequeña:** Inclusión explícita de la condición de compra mínima: *"Cupón de $5.000 aplicable en tu primera compra online por compras mayores a $40.000."*, cumpliendo con las mejores prácticas de confianza en ecommerce.
  3. **Llamado a la Acción Optimizado:** Botón principal actualizado a *"¡Unirme y recibir mi cupón! →"*.
- **Archivos clave:** `src/components/ClubNewsletter.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Redacción publicitaria (*UX copywriting*) enfocada en empatía de comunidad y transparencia de condiciones comerciales.
  - `desarrollo`: Actualización del marcado semántico y textos en el componente Astro.
  - `qa`: `npm run lint` y `npm run build` limpios en 1.67s.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · expansion full-width de club newsletter y limpieza fotografica
- **Qué:** Ajustes de diseño sobre el bloque `ClubNewsletter.astro` atendiendo la retroalimentación del usuario:
  1. **Expansión a Ancho Completo (`w-full`):** El contenedor abarca el 100% del viewport sin límites de `max-w-7xl`, con acolchado horizontal fluido (`px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32`) para eliminar los vacíos blancos a los extremos.
  2. **Fotografía 100% Limpia sin Insignia:** Se eliminó por completo el recuadro blanco de texto superpuesto (`.000 OFF`). La imagen en `src/assets/club-mascotas-bienvenida.jpg` ahora presenta a las dos mascotas (Labrador dorado y gato doméstico) en su estado natural y nítido (560x600 px).
  3. **Escala y Balance:** Se incrementaron las fuentes del titular (`text-3xl sm:text-4xl lg:text-5xl font-black`), el espaciado del formulario y el tamaño del botón de llamado a la acción (`px-7 sm:px-8 py-3.5 sm:py-4`).
- **Archivos clave:** `src/components/ClubNewsletter.astro`, `src/assets/club-mascotas-bienvenida.jpg`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Limpieza visual de la fotografía (eliminación del badge redundante) y extensión de la franja a ancho completo manteniendo el equilibrio compositivo.
  - `desarrollo`: Re-generación de la imagen limpia con Pillow y refactorización de clases Tailwind en `ClubNewsletter.astro`.
  - `qa`: Compilación en 1.57s y linters 100% pasando sin errores.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · rediseño de newsletter como tarjeta vip club market-pet con foto de bienvenida y voucher
- **Qué:** Sustitución de la franja plana y monótona de newsletter por un componente flotante de alta conversión (`ClubNewsletter.astro`):
  1. **Tarjeta Flotante VIP (`rounded-3xl sm:rounded-4xl`):** Contenedor con degradado de rojo carmín a borgoña profundo y sombras envolventes (`shadow-2xl`), ubicado dentro del flujo comercial sin cortar la página de forma brusca.
  2. **Estructura Split de 2 Columnas:**
     - **Columna Izquierda:** Titular persuasivo con resaltado ondulado en amarillo dorado (`$5.000 de descuento`), badge reflectante (*✨ CLUB MARKET-PET · BENEFICIO EXCLUSIVO*), viñetas de valor añadido (cupón inmediato, ofertas flash y consejos veterinarios), input con icono de sobre y botón de llamado a la acción contrastado en amarillo ámbar (*¡Obtener mi cupón! →*).
     - **Columna Derecha:** Fotografía de bienvenida (`club-mascotas-bienvenida.jpg`) con perro labrador y gato doméstico amigables acompañados de un voucher flotante (*🎁 BIENVENIDA · $5.000 OFF*), optimizada a WebP (40 kB).
- **Archivos clave:** `src/components/ClubNewsletter.astro`, `src/assets/club-mascotas-bienvenida.jpg`, `src/pages/index.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Redirección del bloque de captura de leads según estándares de ecommerce moderno (tarjeta flotante, jerarquía de beneficios tangibles, microinteracciones y armonía de color).
  - `desarrollo`: Creación de `ClubNewsletter.astro`, composición gráfica del voucher de bienvenida con Pillow en alta resolución y renderizado con `astro:assets`.
  - `qa`: Compilación limpia en 1.80s (26 imágenes WebP) y ESLint 9 verificado con 0 errores.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · expansion a ancho completo de banner emocional de catalogo
- **Qué:** Expansión del componente `CatalogCtaBanner.astro` para abarcar el 100% del ancho del viewport (`w-full`), eliminando el contenedor restrictivo `max-w-7xl` y redimensionando sus componentes:
  1. **Ocupación de Márgenes Laterales:** El contenedor aprovecha todo el espacio disponible (`px-4 sm:px-8 md:px-12 lg:px-10 xl:px-16 2xl:px-24`), desplazando las duplas de arcos hacia los extremos izquierdo y derecho.
  2. **Arcos de Mascotas a Escala Heroica:** Las 4 cápsulas crecieron en tamaño (de 144px a hasta 240px de ancho y de 224px a 336px de alto en pantallas grandes) con bordes más amplios (`rounded-b-3xl`) y sombras envolventes (`hover:shadow-lg hover:-translate-y-2`).
  3. **Imágenes en Ultra Alta Definición (420x600 px):** Re-procesamiento de las 4 fotos en `src/assets/banner-animals/` para asegurar nitidez visual total en monitores 1080p, 1440p y 4K con compresión WebP de 11 a 16 kB.
  4. **Titular y Botón CTA con Mayor Presencia:** Titular ampliado a `text-4xl xl:text-5xl font-black`, botón píldora más amplio (`pl-8 pr-3 py-3`) con icono circular agrandado (`w-10 h-10`).
- **Archivos clave:** `src/components/CatalogCtaBanner.astro`, `src/assets/banner-animals/*`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de arte full-width responsive para ecommerce, balanceando los pesos visuales de las mascotas en los flancos con el llamado a la acción central.
  - `desarrollo`: Refactorización de clases Tailwind CSS y re-exportación de imágenes a 420x600 px optimizadas con `astro:assets`.
  - `qa`: Linters limpios y compilación estática verificada en 1.52s.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · eliminacion de lineas de separacion artificiales y limpieza visual ux/ui
- **Qué:** Supresión de las 4 líneas grises horizontales de división que cortaban el flujo estético de la página de inicio, evaluadas y resueltas con el especialista de UX/UI:
  1. **Línea entre Categorías y Ofertas:** Eliminado `border-b border-stone-200` en `CircularCategories.astro`. La sección ahora respira con su espaciado vertical nativo.
  2. **Línea bajo Ofertas y en encabezado de Etapas:** Eliminado `border-b border-stone-200/80` en `ProductSlider.astro` y la línea inferior del título en `LifeStageBanners.astro`. El scroll entre carruseles y banners fluye sin interrupciones.
  3. **Líneas en Banner Emocional:** Eliminado `border-y border-stone-200/80` en `CatalogCtaBanner.astro`. Se erradicó el doble borde que chocaba contra el fondo rojo del newsletter.
  4. **Línea sobre el Footer:** Eliminado `border-t border-stone-200` y el margen descolgado en `BaseLayout.astro`. El pie de página enlaza directamente con el newsletter sin líneas flotantes.
- **Archivos clave:** `src/components/CircularCategories.astro`, `src/components/ProductSlider.astro`, `src/components/LifeStageBanners.astro`, `src/components/CatalogCtaBanner.astro`, `src/layouts/BaseLayout.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Evaluación de jerarquía visual y aplicación de la regla de oro de diseño contemporáneo: delimitar secciones mediante espacio en blanco (*whitespace*), ritmo tipográfico y fondos alternados, eliminando bordes que fragmentaban la lectura.
  - `desarrollo`: Refactorización de clases en 5 archivos componentes sin alterar el layout responsive ni la funcionalidad.
  - `qa`: `npm run lint` (0 errores) y `npm run build` (compilación exitosa en 1.66s con 25 imágenes WebP).
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · banner emocional de catalogo con 4 arcos de mascotas y cta destacado
- **Qué:** Reemplazo de la sección anterior de 3 tarjetas de texto ("Despachos Express", "Pagos 100% Seguros", "Garantía de Satisfacción") por un banner dinámico y emocional de llamado al catálogo inspirado en la referencia gráfica:
  1. **Componente `CatalogCtaBanner.astro`:** Estructura en tres columnas (`order-2 lg:order-1` en móvil/desktop):
     - **Flanco Izquierdo:** Dos cápsulas en forma de arco (`rounded-t-full rounded-b-2xl`) con un cachorro Beagle con orejas al viento (fondo lavanda suave) y un gato gris feliz relamiéndose (fondo verde lima pastel).
     - **Centro:** Titular comercial empático en gran escala tipográfica: *"Porque tus peluditos merecen lo mejor, siempre."*, acompañado de bajada explicativa.
     - **Botón CTA de Alta Conversión:** Píldora en Rojo Carmín Retail (`bg-brand-primary` / `bg-rose-600`) con texto *"Ver todo el catálogo"* y un distintivo botón circular blanco con flecha roja que reacciona con microinteracción al hover (`group-hover:translate-x-0.5`).
     - **Flanco Derecho:** Dos cápsulas en arco con un perro Corgi sonriente (fondo amarillo cálido) y un gato atigrado de perfil (fondo rosa pastel).
  2. **Imágenes Optimizadas (`src/assets/banner-animals/*`):** 4 fotografías nítidas procesadas en alta resolución (280x400 px) y convertidas por `astro:assets` a WebP con pesos ultraligeros de 7 a 11 kB.
- **Archivos clave:** `src/components/CatalogCtaBanner.astro`, `src/assets/banner-animals/*`, `src/pages/index.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Adaptación de la composición de la referencia a la estética de Market-Pet, aplicando geometría de arcos (*vault arches*), paleta armónica pastel y botón de conversión con cápsula y flecha.
  - `desarrollo`: Creación de `CatalogCtaBanner.astro`, integración con `astro:assets` `<Image />` (compresión de 28-32 kB a 7-11 kB WebP) y reemplazo limpio en `index.astro`.
  - `qa`: Compilación limpia en 1.60s (25 imágenes WebP), ESLint 9 (0 errores) y verificación en puerto 4321.
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · rediseño de fondos con patrón de huellitas auténtico y botón comprar resaltando
- **Qué:** Rediseño completo de los fondos y estética de los 3 banners de etapas de vida (`src/assets/banners/banner-etapa-*`):
  1. **Patrón Auténtico de Huellitas y Corazones:** Extracción del patrón original con huellitas y corazoncitos translúcidos en `rgba(255, 255, 255, 0.28)` dispersos armoniosamente con rotaciones naturales sobre colores distintivos:
     - **Cachorros y Gatitos:** Celeste brillante `#40C1F0` con cachorro y gatito.
     - **Adultos:** Naranja durazno cálido `#FCA262` con perro labrador y gato doméstico adulto.
     - **Seniors:** Gris plata/pizarra suave `#A8AFBE` con perro senior con pañuelo rojo y gato senior.
  2. **Botón "COMPRAR" Resaltando:** Píldora redondeada en tono coral vibrante (`#FC5E5E`), con tipografía blanca gruesa centrada y sombra de elevación suave que genera gran contraste visual y llamado a la acción.
  3. **Tipografía con Detalle de Marca:** "Especial" con un corazoncito coral como punto de la letra "i", acompañado del nombre de etapa en negrita legible.
  4. **Fusión Suave sin Cortes Duros (Feather Blending):** Los bordes laterales de las fotografías se fusionan progresivamente con el fondo texturizado, eliminando cualquier recuadro o costura visible.
- **Archivos clave:** `src/assets/banners/banner-etapa-cachorros.jpg`, `src/assets/banners/banner-etapa-adultos.jpg`, `src/assets/banners/banner-etapa-seniors.jpg`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Redirección artística de los banners basada en la muestra enviada por el usuario, afinando colores distintivos, botón de conversión y detalles tipográficos.
  - `desarrollo`: Re-generación en alta resolución (720x340 px) con difuminado suave de bordes y procesamiento a WebP mediante `astro:assets`.
  - `qa`: Compilación exitosa en 2.27s (21 imágenes WebP optimizadas), linters 100% pasando y verificación del servidor local en 4321.
  - `docs-seo`: Registro de la actualización en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · banners especiales por etapa de vida (cachorros, adultos y seniors)
- **Qué:** Implementación del bloque de segmentación comercial por ciclo de vida de la mascota según la referencia de retail:
  1. **Componente `LifeStageBanners.astro`:** Grilla responsive de 3 columnas (`grid-cols-1 md:grid-cols-3`) ubicada estratégicamente entre las filas de Ofertas y Novedades. Incluye microinteracciones con elevación suave (`group-hover:-translate-y-1`), zoom sutil en imagen y aparición del llamado a la acción (`Ver productos →`).
  2. **3 Banners Gráficos de Alta Resolución con Patrón de Huellitas:**
     - **Especial Cachorros y Gatitos:** Fondo celeste cielo (`#52bee8`), titular llamativo, botón coral *"COMPRAR"*, y fotografía combinada de cachorro golden y gatito gris juntos. Subtexto inferior: *"Pañales, juguetes de apego, leche maternizada y accesorios ideales para sus primeros pasos."*
     - **Especial Adultos:** Fondo durazno cálido (`#fcdaac`), titular destacado, botón coral *"COMPRAR"*, y fotografía de estudio con perro labrador y gato doméstico adulto juntos. Subtexto inferior: *"Alimento balanceado, antiparasitarios, arneses de paseo y bienestar diario para su mejor momento."*
     - **Especial Seniors:** Fondo gris plata/taupe (`#bcc1c6`), titular destacado, botón coral *"COMPRAR"*, conservando la composición original de perro senior con pañuelo rojo y gato senior juntos. Subtexto inferior: *"Suplementos articulares, camas ortopédicas y nutrición adaptada para su máximo confort."*
  3. **Redirección Interactiva:** Cada tarjeta está completamente envuelta en un enlace con `cursor-pointer` que redirige directamente hacia las secciones relevantes del catálogo (`#ofertas`, `#novedades`), lista para enlazar a las páginas dinámicas de la Fase 2.
- **Archivos clave:** `src/components/LifeStageBanners.astro`, `src/assets/banners/*`, `src/pages/index.astro`, `docs/HISTORIAL.md`.
- **Agente(s) / Skills:**
  - `ux-ui`: Adaptación visual de la referencia de retail a la identidad estética de Market-Pet, aplicando paleta 60-30-10, patrón de huellitas decorativo y jerarquía de textos.
  - `desarrollo`: Creación de `LifeStageBanners.astro`, integración con `astro:assets` `<Image />` (WebP optimizado a 12-17 kB) y colocación rítmica en `index.astro`.
  - `qa`: Verificación de `npm run lint` (0 errores) y `npm run build` (21 imágenes optimizadas en 1.55s).
  - `docs-seo`: Actualización de la memoria técnica en `docs/HISTORIAL.md`.

### 2026-11-17 · `phase/01-design` · sliders compactos de ofertas y novedades con 10 fotos reales por ia
- **Qué:** Reemplazo de la grilla anterior de productos destacados por dos carruseles horizontales compactos y optimizados en espacio vertical (Ofertas y Novedades):
  1. **Componente Reutilizable `ProductSlider.astro`:** Carrusel horizontal de productos con diseño compacto de 5 tarjetas por vista en pantallas de escritorio (`w-[calc(20%-13px)]`), 4 en tablet, 3 en pantallas pequeñas y 2 en móvil con scroll-snap táctil suave. Incluye flechas de navegación izquierda/derecha para desplazar 5 productos a la vez de forma fluida.
  2. **10 Fotografías de Producto Reales Generadas con IA (`image-generator`):**
     - Alimento premium para perros adultos con salmón (`alimento-perro.jpg`).
     - Cama ortopédica viscoelástica Memory Foam en gris marengo (`cama-ortopedica.jpg`).
     - Fuente de agua automática en acero inoxidable con luz LED (`fuente-agua.jpg`).
     - Poste rascador vertical de sisal y madera con pompón (`rascador-poste.jpg`).
     - Snacks dentales de espirulina y clorofila (`snacks-dentales.jpg`).
     - Alimento para gatos esterilizados en tonos rosa y plata (`alimento-gato.jpg`).
     - Arnés ergonómico antitirones reflectante naranja (`arnes-perro.jpg`).
     - Comedero inteligente automático programable con visor WiFi (`comedero-smart.jpg`).
     - Golosinas cremosas tipo Churu de atún y pollo (`churu-gatos.jpg`).
     - Mochila transportadora de viaje con burbuja panorámica (`mochila-viaje.jpg`).
  3. **Dos Filas Comerciales Estratégicas:**
     - Fila 1: **"Productos en Oferta"** (10 productos con badges de descuento `-23%` a `-28% OFF`, precios tachados y precio rebajado en rojo carmín).
     - Fila 2: **"Novedades de la Semana"** (10 productos con badges `NUEVO`, `TOP VENTAS`, `LANZAMIENTO` y precios regulares en CLP).
  4. **Microinteracciones y Carrito:** Botón compacto de agregar con icono `+`, animación de confirmación visual verde y badge contador del carrito en el Header con rebote.
- **Archivos clave:** `src/components/ProductSlider.astro`, `src/pages/index.astro`, `src/assets/products/*`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `image-generator`: Generación de las 10 fotografías comerciales cuadradas en estudio aislado.
  - `ux-ui`: Diseño de tarjetas de producto compactas optimizadas para visualización de 5 columnas, con jerarquía de precios, badges y flechas de navegación.
  - `desarrollo`: Creación de `ProductSlider.astro`, interactividad Vanilla JS y procesamiento de 18 imágenes con `<Image />` de `astro:assets` a WebP.
  - `qa`: Compilación limpia en 2.91s con 18 imágenes WebP optimizadas, ESLint 9 (0 errores) y verificación del servidor local en 4321.
  - `docs-seo`: Actualización de la memoria técnica en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · barra de beneficios comerciales y fotografias realistas de categorias
- **Qué:** Implementación de la barra de confianza/beneficios comercial y modernización fotográfica de las 5 categorías circulares:
  1. **Barra de Beneficios (`TrustBar.astro`):** Maquetada directamente bajo el Hero Carousel siguiendo la referencia visual del usuario con 4 pilares de conversión: Delivery Gratis (compras sobre $29.990), Delivery Express (24/48h), Retiro en Tienda (100% gratis) y Asesoría Especializada con iconos SVG vectoriales.
  2. **Fotografías Realistas de Categorías (`CircularCategories.astro`):** Generadas con IA (`image-generator`) y optimizadas a WebP con `<Image />` de `astro:assets`:
     - Packs Promocionales: Combo de productos con etiqueta roja 3D `SALE`.
     - Alimento Para Perro: Saco premium con packaging comercial y tazón de croquetas.
     - Alimento Para Gato: Bolsa gourmet en tonos dorados con plato cerámico.
     - Juguetes para Perro: Pelota de goma interactiva y cuerda mordedora trenzada.
     - Rascadores & Confort: Torre rascador multinivel moderna en madera y tela gris.
  3. **Eliminación de textos de relleno:** Se removieron los párrafos largos y botones redundantes bajo cada círculo, dejando únicamente la foto destacada con halo hover y el título en negrita limpio y legible.
- **Archivos clave:** `src/components/TrustBar.astro`, `src/components/CircularCategories.astro`, `src/pages/index.astro`, `src/assets/categories/*`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Adaptación de la barra de beneficios, eliminación de textos innecesarios y dirección de arte en los círculos de categorías.
  - `desarrollo`: Creación de `TrustBar.astro`, integración de `<Image />` en `CircularCategories.astro` y montaje en `index.astro`.
  - `qa`: Optimización WebP de 5 imágenes (de ~400kB a ~3kB cada una), verificación de ESLint (0 errores) y compilación limpia (`npm run build` en 1.59s).
  - `docs-seo`: Actualización de la memoria técnica en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · retiro de pills flotantes en hero carousel
- **Qué:** Limpieza visual del Hero Carousel retirando los badges secundarios flotantes (`BELCANDO & LEONARDO`, `MULTI-CAT FORMULA`, `DESCUENTOS EXCLUSIVOS`) que habían quedado aislados en la esquina derecha tras la eliminación de los marcos:
  1. Se eliminó el contenedor derecho residual del banner en `Carousel.astro`.
  2. Se expandió la columna de contenido textual (`lg:col-span-8`) para que los títulos y beneficios fluyan con mayor amplitud.
  3. El lado derecho de cada diapositiva queda 100% limpio y despejado, permitiendo apreciar sin ninguna interferencia a los cachorros, gatos y productos fotográficos de fondo.
- **Archivos clave:** `src/components/Carousel.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Limpieza compositiva, eliminación de ruido visual y priorización del punto focal en la fotografía de mascotas.
  - `desarrollo`: Retiro de `petTag` y elementos residuales en `Carousel.astro`.
  - `qa`: Verificación de sintaxis, linters y build (`npm run build` en 1.52s con 0 errores).
  - `docs-seo`: Actualización de la documentación en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · fondo expandido a sangre en hero carousel eliminando marcos
- **Qué:** Rediseño del fondo del Hero Carousel implementando el efecto "Generative Expand" a sangre completa:
  1. **Expansión a sangre (Full-Bleed):** Se eliminó la tarjeta flotante con marco blanco del lado derecho. Ahora la fotografía de alta resolución generada abarca todo el fondo del banner (`w-full h-full object-cover object-right`), extendiendo el ambiente y color de la escena de borde a borde.
  2. **Degradado de fusión cinematográfico:** Se aplicó una capa de degradado adaptada a la paleta de cada slide (`from-stone-950`, `from-sky-950` y `from-rose-950`) que se disuelve progresivamente hacia la derecha, dejando a las mascotas y productos 100% visibles, al tiempo que garantiza un contraste WCAG AAA para los textos y botones de la izquierda.
  3. **Composición unificada y orgánica:** La transición entre el texto comercial y los animalitos es completamente continua y natural, emulando los banners oficiales de retail de mascotas sin recortes artificiales.
- **Archivos clave:** `src/components/Carousel.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de arte para la eliminación de marcos duros, tratamiento de fondo continuo tipo Generative Expand y calibración de degradados de contraste.
  - `desarrollo`: Refactorización de capas en `Carousel.astro` con posicionamiento absoluto y optimización responsive de Astro `<Image />`.
  - `qa`: Verificación de linters (`npm run lint`), Prettier y compilación estática (`npm run build` en 1.99s con 0 errores).
  - `docs-seo`: Registro de la decisión en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · fotografias generadas por ia y segmentacion editable en carousel hero
- **Qué:** Generación e integración de activos fotográficos de alta resolución para el Hero Carousel y segmentación visual en dos columnas (textos a la izquierda y fotos a la derecha):
  1. **Generación con IA (`image-generator`):** Se generaron 3 fotografías de estudio comercial de alta calidad libres de derechos para el lado derecho de cada slide:
     - Slide 1 (`banner-mascotas-amigos.jpg`): Fotografía de un cachorro Jack Russell y un gato doméstico amigos, sonriendo sentados lado a lado con las patitas apoyadas al frente.
     - Slide 2 (`banner-gato-arena.jpg`): Fotografía de un gato atigrado curioso asomándose entre envases minimalistas ecológicos de arena sanitaria en tonos celestes y blancos.
     - Slide 3 (`banner-pack-ahorro.jpg`): Fotografía de estudio de una moderna torre rascador para gatos, cama ortopédica acolchada y juguetes para mascotas.
  2. **Procesamiento de alto rendimiento con `astro:assets`:** Las imágenes se almacenaron en `src/assets/banners/` y se procesan con `<Image />` de Astro (WebP automático, `width={640}`, `height={480}`, carga `eager` con prioridad alta en el primer slide y `lazy` en los siguientes para 0 CLS). La optimización redujo el peso de ~550 kB a ~15 kB (reducción del 97%).
  3. **Segmentación y modificabilidad completa:** El lado izquierdo contiene todos los títulos, porcentajes de descuento, sellos con checkmarks y botones CTA en HTML/Tailwind CSS puro, permitiendo que cualquier oferta o texto se modifique al instante sin alterar las imágenes.
- **Archivos clave:** `src/assets/banners/*`, `src/components/Carousel.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Dirección de arte para el prompt de las imágenes de estudio, encuadre 4:3 y distribución en dos columnas destacando las mascotas en el lado derecho.
  - `desarrollo`: Integración del componente `<Image />` de `astro:assets`, optimización responsiva y transiciones sutiles hover.
  - `qa`: Compilación de producción con optimización de imágenes (`npm run build` en 1.68s con 3 imágenes WebP generadas), verificación de linters (`npm run lint` -> 0 errores) y recarga del servidor local.
  - `docs-seo`: Registro de la decisión de segmentación en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · integracion de carousel hero moderno, categorias circulares y marca market-pet
- **Qué:** Implementación del nuevo Hero Carousel moderno y categorías circulares inspiradas en Bootstrap 5.3 y en las referencias visuales chilenas provistas por el usuario:
  1. **Branding oficial Market-Pet:** Actualización del logo y copys de cabecera y pie de página de "Patitas & Co." a **Market-Pet**.
  2. **Retiro temporal del botón de modo nocturno:** Siguiendo la indicación del usuario ("Recuerda que el modo nocturno lo vemos más adelante"), se retiró el toggle `#theme-toggle` del navbar para mantener la atención en la navegación y productos, conservando el modo claro luminoso por defecto.
  3. **Hero Carousel Moderno (`Carousel.astro`):** Carrusel de ancho completo con 3 diapositivas comerciales adaptadas de las imágenes de referencia:
     - Slide 1: Belcando & Leonardo Made in Germany holístico (sellos de carne fresca, cocción al vapor y sabor insuperable).
     - Slide 2: Catit Go Natural arenas ecológicas de cáscara de arveja con botón CTA rojo "COMPRAR AQUÍ" y sello Multi-Cat.
     - Slide 3: Packs Promocionales y de ahorro hasta 35% de descuento con despacho express en 24/48h.
     - Navegación con flechas redondeadas estilo Bootstrap, barras indicadoras inferiores, autoplay inteligente (6s) y pausa automática en hover en 100% JavaScript nativo (cero dependencias).
  4. **Categorías con Headings Circulares (`CircularCategories.astro`):** Fila de 5 categorías con círculos de gran formato, badges y botones "Ver catálogo »" inspirada en el ejemplo de Bootstrap Carousel y la referencia de tiendas de mascotas: Packs Promocionales (Rojo SALE), Alimento Perro (Cian), Alimento Gato (Amarillo), Juguetes Perro (Verde) y Juguetes Gato / Rascadores & Confort (Morado).
  5. **Integración limpia en `index.astro`:** Reemplazo del hero estático anterior, respetando la regla cromática 60-30-10 con Rojo Carmín Retail (`#E11D48`) para acentos.
- **Archivos clave:** `src/components/Carousel.astro`, `src/components/CircularCategories.astro`, `src/components/Header.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Adaptación visual de las piezas publicitarias (Belcando Made in Germany, Catit Go Natural) al carrusel, diagramación de headings circulares de categorías con badges flotantes y consistencia en la regla 60-30-10.
  - `desarrollo`: Creación de `Carousel.astro` y `CircularCategories.astro` en JS nativo sin frameworks adicionales, integración en `index.astro`, retiro de `#theme-toggle` en `Header.astro` y actualización de títulos en `BaseLayout.astro`.
  - `qa`: Ejecución de formateo con Prettier, verificación de ESLint (0 errores), compilación estática (`npm run build` en 1.14s) y verificación del hot-reloading en `http://localhost:4321/`.
  - `docs-seo`: Actualización de la documentación en `HISTORIAL.md` con desglose de skills participantes.

### 2026-11-16 · `phase/01-design` · consolidacion de paleta oficial retail carmin y boton de modo nocturno restaurado
- **Qué:** Consolidación definitiva de la identidad visual de la tienda tras la elección de la Opción 1 ("Retail Carmín"):
  1. Se fijó la paleta oficial 60-30-10 en `src/styles/global.css` (60% Blanco Slate `#F8FAFC`, 30% Pizarra Grafito `#0F172A`, 10% Rojo Carmín Retail `#E11D48`) con soporte adaptado de modo nocturno cuando el usuario lo active manualmente.
  2. Se restauró el botón de modo nocturno/claro (`#theme-toggle`) en el Header, ubicado junto al carrito de compras, con iconos accesibles sol/luna y guardado en `localStorage`.
  3. Se eliminaron los servidores auxiliares temporales (puertos 4322 y 4323) y el componente `PaletteSwitcher`, dejando activo únicamente el servidor principal en `http://localhost:4321/`.
- **Archivos clave:** `src/styles/global.css`, `src/components/Header.astro`, `src/layouts/BaseLayout.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Integración armónica del botón de modo nocturno en la cabecera manteniendo la jerarquía de conversión y el diseño 60-30-10.
  - `desarrollo`: Restauración del componente en `Header.astro`, limpieza de `BaseLayout.astro` y ajuste del script anti-FOUC.
  - `qa`: Cierre de puertos dev auxiliares, verificación de build (`npm run build` en 1.34s) y monitoreo de `http://localhost:4321/`.
  - `docs-seo`: Registro de la decisión final de color en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · aplicacion estricta de la regla 60-30-10 con rojo como acento de conversion
- **Qué:** Implementación del sistema cromático profesional 60-30-10 en Tailwind CSS v4 para ecommerce de mascotas, tomando el rojo preferido por el usuario como el 10% de acento de conversión:
  1. **60% Lienzo Dominante:** Fondos aireados y luminosos (Blanco Slate, Crema Avena o Lino) que dan amplitud y permiten resaltar la fotografía de productos.
  2. **30% Estructural & Textos:** Pizarra Grafito, Azul Petróleo o Salvia Botánico para tipografías de alto contraste, bordes y barras de categorías.
  3. **10% Acento de Conversión:** Rojo Carmín Retail (`#E11D48`), Rojo Rubí (`#D90429`) y Rojo Terracota (`#E0533C`) reservados estrictamente para botones de compra ("Agregar al Carrito", "Guardar" en modal), badges de descuento y alertas.
  4. Actualización de `PaletteSwitcher.astro` y sincronización en los 3 servidores locales (4321, 4322, 4323).
- **Archivos clave:** `src/styles/global.css`, `src/components/PaletteSwitcher.astro`, `src/components/RegionModal.astro`, `src/layouts/BaseLayout.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Investigación y conceptualización de 3 paletas equilibradas basadas en la regla 60-30-10 con base roja, eliminando saturaciones innecesarias y garantizando ratios de contraste WCAG AA/AAA.
  - `desarrollo`: Refactorización de variables CSS semánticas en `global.css`, adaptación de `RegionModal.astro` y enlace dinámico de puertos locales con persistencia.
  - `qa`: Validación de compilación limpia (`npm run build` en 1.49s), linters y comprobación de hot-reloading en los 3 puertos concurrentes.
  - `docs-seo`: Actualización de la documentación en `HISTORIAL.md`.

### 2026-11-16 · `phase/01-design` · modal de despacho segun referencia y 3 opciones de paletas en localhost
- **Qué:** Solución definitiva al modo oscuro no deseado, maquetación del modal de despacho según referencia exacta del usuario e implementación de 3 opciones de color en simultáneo:
  1. **Desacoplamiento total del modo oscuro:** Se agregó `@custom-variant dark (&:where(.dark, .dark *));` en `global.css` para evitar que Tailwind CSS v4 active estilos oscuros automáticamente basados en la configuración de Windows. Se limpiaron residuos en `localStorage` y se aseguró fondo blanco luminoso por defecto.
  2. **Modal de Región/Comuna de Chile fiel a la referencia:** Creación de `RegionModal.astro` con diseño calcado a la imagen provista: título "Escoge dónde recibir tus compras", subtítulo informativo, selects en cascada (Región primero, habilitando las comunas correspondientes de Chile) y botones redondeados "Cancelar" y "Guardar" con persistencia en `localStorage`.
  3. **3 Opciones de Color en vivo:** Creación del componente `PaletteSwitcher.astro` y habilitación de 3 servidores de desarrollo simultáneos: Puerto 4321 (Opción 1: Naranja Cálido), Puerto 4322 (Opción 2: Teal Médico) y Puerto 4323 (Opción 3: Rojo Retail Chileno).
- **Archivos clave:** `src/styles/global.css`, `src/components/RegionModal.astro`, `src/components/PaletteSwitcher.astro`, `src/components/Header.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`
- **Agente(s) / Skills:**
  - `ux-ui`: Reproducción pixel-perfect del modal de despacho chileno (Imagen 2), eliminación del modo oscuro forzado y formulación técnica de 3 paletas cromáticas comerciales de alta conversión.
  - `desarrollo`: Creación de `RegionModal.astro` y `PaletteSwitcher.astro`, lógica en cascada JS para comunas de Chile, variables CSS dinámicas y configuración de múltiples puertos dev.
  - `qa`: Pruebas de compilación limpia (`npm run build` en 1.36s), ESLint 9 (0 errores), Prettier (100% pasando) y verificación de los puertos 4321, 4322 y 4323 activos y respondiendo en 30ms.
  - `docs-seo`: Registro de decisiones y memoria en `HISTORIAL.md`.
- **Notas:** Servidores locales 4321, 4322 y 4323 activos para revisión visual inmediata.

### 2026-11-16 · `phase/01-design` · navbar de 2 niveles con megamenu, selector de comuna chile y paleta luminosa
- **Qué:** Rediseño completo de la navegación y la paleta visual para adaptarse a estándares de ecommerce de alta conversión:
  1. Header horizontal dividido en 2 niveles: Fila superior con Logo Patitas & Co., barra de búsqueda prominente, selector interactivo de región/comuna de Chile con persistencia en `localStorage`, enlace Mi Cuenta / Iniciar sesión, botón de carrito con badge dinámico y toggle de tema. Fila inferior con categorías principales (Perros, Gatos, Accesorios, Farmacia, Pequeñas Mascotas, Ofertas) y mega-menú desplegable en hover con subcategorías organizadas en columnas.
  2. Ajuste del script anti-FOUC para inicializar siempre en modo claro por defecto (evitando activar modo oscuro automáticamente por preferencias del sistema del usuario), adoptando una paleta luminosa, fresca y cálida (fondos blanco/crema marfil `#FDFCFB`, acentos naranja/mandarina y detalles esmeralda).
- **Archivos clave:** `src/components/Header.astro`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:**
  - `ux-ui`: Diseño de la arquitectura de información del header en 2 niveles, mega-menú desplegable con subcategorías, selector de comunas para Chile, eliminación del modo oscuro forzado por defecto y propuesta de paletas cromáticas comerciales.
  - `desarrollo`: Componente modular `Header.astro`, interactividad con JavaScript nativo para el selector de comunas, navegación accesible con `focus-within` y refactorización de `BaseLayout.astro`.
  - `qa`: Verificación de sintaxis, linters (`npm run lint`), formateo con Prettier (`npm run format:check`), compilación (`npm run build`) y hot-reloading en servidor dev local.
  - `docs-seo`: Registro de decisiones y avance en `HISTORIAL.md`.
- **Notas:** Servidor de desarrollo respondiendo en tiempo real en `http://localhost:4321/`.

### 2026-11-16 · `phase/01-design` · inicialización de astro 5, tailwind v4 y diseño base con servidor local activo
- **Qué:** Inicialización completa del proyecto ecommerce en Astro 5.18.2 con Tailwind CSS v4 (`@tailwindcss/vite`), ESLint 9 con `eslint-plugin-astro` y Prettier con `prettier-plugin-astro`. Configuración de seguridad HTTP `public/_headers` (anti-clickjacking `DENY`, `nosniff`, CSP restrictiva, Permissions-Policy). Creación de `BaseLayout.astro` con script inline síncrono anti-FOUC para tema oscuro/claro, selector interactivo de tema, metadatos Open Graph en PNG (`/images/og-default.png`) y robots.txt. Portada `index.astro` con Hero cálido, grid de categorías principales, 6 productos destacados con modelo de datos defensivo, garantías comerciales y servidor de desarrollo activo en `http://localhost:4321/`.
- **Archivos clave:** `package.json`, `astro.config.mjs`, `eslint.config.js`, `.prettierrc.mjs`, `public/_headers`, `public/robots.txt`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`
- **Agente(s) / Skills:**
  - `desarrollo`: Configuración de Astro 5, Vite con plugin Tailwind v4, estructura de layouts, componentes y scripts nativos sin frameworks pesados ni TypeScript.
  - `ux-ui`: Dirección de arte cálida y comercial para tienda de mascotas ("Patitas & Co."), paleta 60-30-10 con acentos ámbar/naranja, tipografía con contraste, soporte de modo oscuro y micro-interacción en botón de carrito.
  - `seguridad`: Implementación estricta de `public/_headers` (CSP, frame-ancestors 'none', nosniff), generación de Open Graph en PNG y validación de atributos seguros.
  - `qa`: Verificación de sintaxis, linters (`npm run lint`), formateo (`npm run format:check`), compilación limpia (`npm run build` en 0.9s) y lanzamiento del servidor local.
  - `docs-seo`: Metadatos SEO, Open Graph PNG, robots.txt, actualización de `PLAN.md` y registro en `HISTORIAL.md`.
- **Notas:** Servidor de desarrollo activo de fondo en `http://localhost:4321/` para previsualización inmediata.

### 2026-11-16 · `phase/01-design` · regla de transparencia y visibilidad obligatoria de skills
- **Qué:** Se actualizan `AGENTS.md` y `docs/HISTORIAL.md` estableciendo la regla obligatoria de visibilidad de especialistas: el agente debe desglosar en cada respuesta y en cada registro de cambios qué skills se activaron y el aporte exacto de cada una.
- **Archivos clave:** `AGENTS.md`, `docs/HISTORIAL.md`
- **Agente(s) / Skills:** orquestador (reglas de coordinación), docs-seo (registro en historial)
- **Notas:** Garantiza visibilidad total para el usuario sobre el trabajo de cada especialista.

### 2026-11-16 · `phase/01-design` · integración de frontend-design en skill ux-ui
- **Qué:** Se actualiza `.agents/skills/ux-ui/SKILL.md` incorporando la filosofía de diseño y dirección de arte de la skill `frontend-design` (evitar plantillas genéricas "AI slop", paleta 60-30-10 para ecommerce, diseño de estados completos como carritos vacíos/skeletons, micro-interacciones y diseño para la zona del pulgar en móviles), manteniendo el rigor técnico de Tailwind v4, accesibilidad WCAG AA y la inspección visual con el subagente `browser`.
- **Archivos clave:** `.agents/skills/ux-ui/SKILL.md`, `docs/HISTORIAL.md`
- **Agente(s):** orquestador, ux-ui, docs-seo
- **Notas:** Preparado para dar una identidad visual única y atractiva a la tienda de mascotas.

### 2026-11-16 · `phase/01-design` · inyección de mejoras y lecciones aprendidas
- **Qué:** Se actualizan `AGENTS.md`, `docs/PLAN.md` y `docs/HISTORIAL.md` incorporando las lecciones técnicas de los Proyectos 1 y 2: creación de `public/_headers` desde el inicio, obligatoriedad de `astro:assets` con dimensiones para evitar CLS, metadatos Open Graph en PNG/JPG, anti-FOUC, accesibilidad `prefers-reduced-motion` y reglas de validación en servidor para el ecommerce.
- **Archivos clave:** `AGENTS.md`, `docs/PLAN.md`, `docs/HISTORIAL.md`
- **Agente(s):** orquestador, docs-seo, seguridad
- **Notas:** El repositorio queda blindado documentalmente para iniciar el desarrollo práctico en el nuevo chat sin repetir errores de proyectos anteriores.

### 2026-11-11 · `phase/01-design` · inicial
- **Qué:** Configura plantilla base optimizada para Gemini con `AGENTS.md` y 6 skills en `.agents/skills/`
- **Archivos clave:** `AGENTS.md`, `.agents/skills/*/SKILL.md`, `docs/PLAN.md`, `docs/HISTORIAL.md`, `.github/workflows/ci.yml`
- **Agente(s):** orquestador, docs-seo
- **Notas:** El proyecto está listo para inicializar Astro sin perder los archivos de configuración.

<!-- Copiar el bloque anterior para cada nueva entrada, encima de las existentes. -->

## 4. Mapa del código

_Dónde está cada cosa. Se actualiza solo cuando cambia la estructura._

| Ruta | Qué contiene |
|------|--------------|
| `src/pages/` | Rutas del sitio |
| `src/components/` | Componentes reutilizables `.astro` |
| `src/layouts/` | Layouts base |
| `src/assets/` | Imágenes descargadas localmente y optimizadas con `astro:assets` |
| `src/content.config.js` | Configuración de Content Collections (Astro 5+) |
| `src/content/` | Datos y contenido de las colecciones (Markdown/MDX/JSON) |
| `.agents/skills/` | Skills de especialistas para Gemini (`desarrollo`, `ux-ui`, `backend`, `seguridad`, `qa`, `docs-seo`) |
| `docs/PLAN.md` | Plan general y checklist de fases |

## 5. Convenciones que la IA debe respetar

- Responder y comentar en español.
- Commits atómicos con Conventional Commits.
- Nunca commitear directo a `main`.
- Sin dependencias ni servicios de pago.
- Sin secretos en el repositorio (nunca usar `PUBLIC_` para claves secretas).
- Guardar archivos en codificación UTF-8 limpia sin BOM.
- **Transparencia obligatoria de skills:** En cada entrega del chat y en cada entrada del historial, detallar explícitamente qué skills se activaron y qué aporte realizó cada una (ej. `- **Agente(s) / Skills:** ux-ui (diseño de cards), desarrollo (maquetación Astro), qa (lint y build)`).

## 6. Archivo y límites

- Si la sección 3 supera ~40 entradas, mover las más antiguas a `docs/historial/archivo-AAAA-MM.md` y dejar aquí solo un enlace.
- Mantener la sección 1 corta: es lo único que la IA lee siempre.
