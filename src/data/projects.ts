import type { Project } from './types'

// ✏️  TUS PROYECTOS. El orden de este arreglo es el orden en la galería.
// - featured: true  → aparece en "Proyectos destacados" del inicio (recomendado: 3 o 4).
// - Imágenes: colócalas en public/projects/<slug>/ (PNG, JPG, WEBP o SVG; 16:10 recomendado, ~1600×1000).
// - Consejo de reclutador: cuenta el problema, qué hiciste TÚ y el resultado con cifras.

const img = (slug: string, file: string) => `projects/${slug}/${file}`

export const projects: Project[] = [
  {
    slug: 'gestor-inventario',
    title: { es: 'StockFlow · Gestión de inventarios', en: 'StockFlow · Inventory management' },
    summary: {
      es: 'Plataforma web para que pymes controlen stock, compras y ventas en tiempo real.',
      en: 'Web platform for small businesses to track stock, purchases and sales in real time.',
    },
    description: {
      es: 'StockFlow nació como mi proyecto de tesis y hoy lo usan tres negocios reales. Centraliza productos, proveedores, compras y ventas, y avisa automáticamente cuando un producto está por agotarse.',
      en: 'StockFlow started as my thesis project and is now used by three real businesses. It centralizes products, suppliers, purchases and sales, and automatically alerts when a product is running low.',
    },
    category: 'web',
    featured: true,
    year: 2024,
    status: 'completed',
    role: { es: 'Desarrollador Full-Stack (único desarrollador)', en: 'Full-Stack Developer (sole developer)' },
    duration: { es: '6 meses', en: '6 months' },
    team: { es: 'Individual, con 2 usuarios piloto', en: 'Solo, with 2 pilot users' },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    cover: img('gestor-inventario', 'cover.svg'),
    images: [
      { src: img('gestor-inventario', 'screen-1.svg'), alt: { es: 'Panel principal con indicadores de stock', en: 'Main dashboard with stock indicators' } },
      { src: img('gestor-inventario', 'screen-2.svg'), alt: { es: 'Formulario de registro de compras', en: 'Purchase registration form' } },
    ],
    links: { demo: 'https://example.com', repo: 'https://github.com/tu-usuario/stockflow' },
    problem: {
      es: 'Los negocios piloto llevaban el inventario en hojas de cálculo. Los errores de conteo provocaban quiebres de stock y compras duplicadas, y nadie sabía con certeza qué productos daban más margen.',
      en: 'The pilot businesses tracked inventory in spreadsheets. Counting errors caused stock-outs and duplicate purchases, and nobody knew for sure which products had the best margins.',
    },
    solution: {
      es: 'Diseñé una SPA en React conectada a una API REST en Node.js con PostgreSQL. Modelé la base de datos con Prisma, añadí roles (administrador, vendedor), alertas de stock mínimo y reportes exportables. Todo se despliega con Docker en un VPS.',
      en: 'I designed a React SPA connected to a Node.js REST API backed by PostgreSQL. I modeled the database with Prisma, added roles (admin, seller), low-stock alerts and exportable reports. Everything is deployed with Docker on a VPS.',
    },
    features: {
      es: ['Control de stock con alertas de mínimo', 'Registro de compras y ventas con historial', 'Roles y permisos por usuario', 'Reportes de rotación y margen exportables a Excel', 'Búsqueda y filtros instantáneos'],
      en: ['Stock control with low-stock alerts', 'Purchase and sales records with history', 'Per-user roles and permissions', 'Turnover and margin reports exportable to Excel', 'Instant search and filters'],
    },
    challenges: {
      es: ['Evitar inconsistencias cuando dos vendedores registran ventas del mismo producto a la vez: lo resolví con transacciones y bloqueo a nivel de fila.', 'Hacer que reportes con miles de registros cargaran rápido: añadí índices y paginación en el servidor.'],
      en: ['Avoiding inconsistencies when two sellers record sales of the same product at once: solved with transactions and row-level locking.', 'Making reports with thousands of rows load fast: added indexes and server-side pagination.'],
    },
    results: {
      es: ['Quiebres de stock reducidos en 60 % en los primeros 3 meses', 'Cierre de caja diario pasó de 45 a 10 minutos', 'Adoptado por 3 negocios con 12 usuarios activos'],
      en: ['Stock-outs reduced by 60% in the first 3 months', 'Daily cash closing went from 45 to 10 minutes', 'Adopted by 3 businesses with 12 active users'],
    },
    learnings: {
      es: ['La importancia de validar el flujo con usuarios reales antes de pulir la interfaz.', 'Modelado de datos relacional y concurrencia en bases de datos.'],
      en: ['The importance of validating flows with real users before polishing the UI.', 'Relational data modeling and database concurrency.'],
    },
  },
  {
    slug: 'api-reservas',
    title: { es: 'BookIt API · Reservas de espacios', en: 'BookIt API · Space booking' },
    summary: {
      es: 'API REST segura y documentada para reservar salas, canchas y laboratorios.',
      en: 'Secure, documented REST API to book rooms, courts and labs.',
    },
    description: {
      es: 'Backend para un sistema de reservas multi-sede. Expone una API REST con autenticación JWT, validación de horarios y notificaciones por correo, pensada para ser consumida por web y móvil.',
      en: 'Backend for a multi-location booking system. It exposes a REST API with JWT authentication, schedule validation and email notifications, designed to be consumed by web and mobile clients.',
    },
    category: 'backend',
    featured: true,
    year: 2023,
    status: 'completed',
    role: { es: 'Desarrollador Backend', en: 'Backend Developer' },
    duration: { es: '3 meses', en: '3 months' },
    team: { es: 'Equipo de 3 (backend, frontend, QA)', en: 'Team of 3 (backend, frontend, QA)' },
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'Swagger', 'Docker', 'GitHub Actions'],
    cover: img('api-reservas', 'cover.svg'),
    images: [
      { src: img('api-reservas', 'screen-1.svg'), alt: { es: 'Documentación de la API en Swagger', en: 'API documentation in Swagger' } },
      { src: img('api-reservas', 'screen-2.svg'), alt: { es: 'Diagrama de arquitectura', en: 'Architecture diagram' } },
    ],
    links: { repo: 'https://github.com/tu-usuario/bookit-api' },
    problem: {
      es: 'Las reservas se hacían por correo y había reservas cruzadas casi todas las semanas. Se necesitaba una fuente única de verdad que también pudiera usar una futura app móvil.',
      en: 'Bookings were made by email and double bookings happened almost every week. A single source of truth was needed that a future mobile app could also use.',
    },
    solution: {
      es: 'Construí una API con Spring Boot siguiendo arquitectura por capas, autenticación JWT con refresh tokens y validación de solapamiento de horarios en la base de datos. La documenté con OpenAPI/Swagger y automaticé pruebas y despliegue con GitHub Actions.',
      en: 'I built a Spring Boot API using a layered architecture, JWT authentication with refresh tokens and schedule-overlap validation at the database level. I documented it with OpenAPI/Swagger and automated tests and deployment with GitHub Actions.',
    },
    features: {
      es: ['Autenticación JWT con roles', 'Validación de solapamiento de reservas', 'Notificaciones por correo', 'Documentación interactiva con Swagger', 'Pipeline CI/CD con pruebas automáticas'],
      en: ['JWT authentication with roles', 'Booking overlap validation', 'Email notifications', 'Interactive Swagger documentation', 'CI/CD pipeline with automated tests'],
    },
    challenges: {
      es: ['Manejar zonas horarias entre sedes: guardé todo en UTC y convertí en el cliente.', 'Garantizar que no hubiera reservas cruzadas bajo concurrencia: usé restricciones de exclusión en PostgreSQL.'],
      en: ['Handling time zones across locations: stored everything in UTC and converted on the client.', 'Guaranteeing no double bookings under concurrency: used PostgreSQL exclusion constraints.'],
    },
    results: {
      es: ['0 reservas cruzadas desde su lanzamiento', '85 % de cobertura de pruebas', 'Tiempo de respuesta promedio < 120 ms'],
      en: ['0 double bookings since launch', '85% test coverage', 'Average response time < 120 ms'],
    },
    learnings: {
      es: ['Diseño de APIs pensando en múltiples clientes.', 'Buenas prácticas de seguridad y documentación.'],
      en: ['Designing APIs for multiple clients.', 'Security and documentation best practices.'],
    },
  },
  {
    slug: 'app-finanzas',
    title: { es: 'Monedero · Finanzas personales', en: 'Monedero · Personal finance' },
    summary: {
      es: 'App móvil para registrar gastos, crear presupuestos y ver estadísticas mensuales.',
      en: 'Mobile app to track expenses, set budgets and view monthly statistics.',
    },
    description: {
      es: 'Aplicación móvil multiplataforma que ayuda a jóvenes a entender en qué gastan su dinero. Funciona sin conexión y sincroniza los datos cuando vuelve el internet.',
      en: 'Cross-platform mobile app that helps young people understand where their money goes. It works offline and syncs data when the connection returns.',
    },
    category: 'mobile',
    featured: true,
    year: 2024,
    status: 'in-progress',
    role: { es: 'Desarrollador Mobile y diseño UI', en: 'Mobile Developer and UI design' },
    duration: { es: 'En curso', en: 'Ongoing' },
    team: { es: 'Equipo de 2', en: 'Team of 2' },
    stack: ['Flutter', 'Dart', 'Firebase', 'SQLite', 'Figma'],
    cover: img('app-finanzas', 'cover.svg'),
    images: [
      { src: img('app-finanzas', 'screen-1.svg'), alt: { es: 'Pantalla de resumen mensual', en: 'Monthly summary screen' } },
      { src: img('app-finanzas', 'screen-2.svg'), alt: { es: 'Pantalla de presupuestos', en: 'Budgets screen' } },
    ],
    links: { repo: 'https://github.com/tu-usuario/monedero' },
    problem: {
      es: 'En una encuesta a 80 estudiantes, el 70 % no sabía cuánto gastaba al mes. Las apps existentes eran complejas o pedían conectar cuentas bancarias.',
      en: 'In a survey of 80 students, 70% did not know how much they spent per month. Existing apps were complex or required linking bank accounts.',
    },
    solution: {
      es: 'Diseñé en Figma una experiencia de registro en 3 toques y la implementé en Flutter con almacenamiento local en SQLite y sincronización con Firebase.',
      en: 'I designed a 3-tap expense entry flow in Figma and built it in Flutter with local SQLite storage and Firebase sync.',
    },
    features: {
      es: ['Registro de gastos en 3 toques', 'Presupuestos por categoría con alertas', 'Gráficos mensuales', 'Modo sin conexión con sincronización', 'Tema claro y oscuro'],
      en: ['3-tap expense entry', 'Per-category budgets with alerts', 'Monthly charts', 'Offline mode with sync', 'Light and dark theme'],
    },
    challenges: {
      es: ['Resolver conflictos de sincronización entre dispositivos usando marcas de tiempo por registro.'],
      en: ['Resolving sync conflicts across devices using per-record timestamps.'],
    },
    results: {
      es: ['Beta cerrada con 40 usuarios', 'Calificación promedio de 4,6/5 en la encuesta de la beta'],
      en: ['Closed beta with 40 users', 'Average rating of 4.6/5 in the beta survey'],
    },
    learnings: {
      es: ['Diseño centrado en el usuario y pruebas de usabilidad.', 'Arquitectura offline-first.'],
      en: ['User-centered design and usability testing.', 'Offline-first architecture.'],
    },
  },
  {
    slug: 'dashboard-ventas',
    title: { es: 'Insight · Dashboard de ventas', en: 'Insight · Sales dashboard' },
    summary: {
      es: 'Dashboard interactivo que convierte datos de ventas en decisiones de negocio.',
      en: 'Interactive dashboard that turns sales data into business decisions.',
    },
    description: {
      es: 'Herramienta de análisis que limpia y consolida datos de ventas de varias fuentes y los presenta en un dashboard con filtros, tendencias y predicción simple de demanda.',
      en: 'Analytics tool that cleans and consolidates sales data from multiple sources and presents it in a dashboard with filters, trends and simple demand forecasting.',
    },
    category: 'data',
    featured: true,
    year: 2023,
    status: 'completed',
    role: { es: 'Desarrollador de datos', en: 'Data Developer' },
    duration: { es: '2 meses', en: '2 months' },
    team: { es: 'Individual', en: 'Solo' },
    stack: ['Python', 'Pandas', 'Streamlit', 'PostgreSQL'],
    cover: img('dashboard-ventas', 'cover.svg'),
    images: [
      { src: img('dashboard-ventas', 'screen-1.svg'), alt: { es: 'Vista general de ventas', en: 'Sales overview' } },
      { src: img('dashboard-ventas', 'screen-2.svg'), alt: { es: 'Gráfico de tendencias por región', en: 'Trend chart by region' } },
    ],
    links: { demo: 'https://example.com', repo: 'https://github.com/tu-usuario/insight-dashboard' },
    problem: {
      es: 'El área comercial tardaba dos días cada mes en armar el reporte de ventas a mano a partir de varios archivos.',
      en: 'The sales team spent two days every month building the sales report by hand from several files.',
    },
    solution: {
      es: 'Automaticé la extracción y limpieza con Python y Pandas, guardé los datos consolidados en PostgreSQL y construí un dashboard en Streamlit con filtros por fecha, región y producto.',
      en: 'I automated extraction and cleaning with Python and Pandas, stored the consolidated data in PostgreSQL and built a Streamlit dashboard with filters by date, region and product.',
    },
    features: {
      es: ['ETL automático diario', 'Filtros por fecha, región y producto', 'Indicadores clave (ventas, ticket promedio, crecimiento)', 'Predicción de demanda con media móvil'],
      en: ['Automated daily ETL', 'Filters by date, region and product', 'Key metrics (sales, average ticket, growth)', 'Demand forecasting with moving averages'],
    },
    challenges: {
      es: ['Unificar formatos inconsistentes de fechas y nombres de productos entre fuentes.'],
      en: ['Unifying inconsistent date formats and product names across sources.'],
    },
    results: {
      es: ['El reporte mensual pasó de 2 días a estar disponible al instante', 'Usado semanalmente por 8 personas del área comercial'],
      en: ['The monthly report went from 2 days to instantly available', 'Used weekly by 8 people in the sales team'],
    },
    learnings: {
      es: ['Limpieza y modelado de datos.', 'Cómo presentar datos para que un público no técnico tome decisiones.'],
      en: ['Data cleaning and modeling.', 'How to present data so non-technical audiences can make decisions.'],
    },
  },
  {
    slug: 'chat-tiempo-real',
    title: { es: 'Pulse · Chat en tiempo real', en: 'Pulse · Real-time chat' },
    summary: {
      es: 'Aplicación de chat con salas, indicador de escritura y mensajes en tiempo real.',
      en: 'Chat app with rooms, typing indicators and real-time messages.',
    },
    description: {
      es: 'Proyecto personal para aprender comunicación en tiempo real con WebSockets. Permite crear salas, enviar mensajes y ver quién está conectado.',
      en: 'Personal project to learn real-time communication with WebSockets. Users can create rooms, send messages and see who is online.',
    },
    category: 'web',
    featured: false,
    year: 2022,
    status: 'completed',
    role: { es: 'Desarrollador Full-Stack', en: 'Full-Stack Developer' },
    duration: { es: '1 mes', en: '1 month' },
    team: { es: 'Individual', en: 'Solo' },
    stack: ['React', 'Node.js', 'Socket.IO', 'MongoDB', 'Tailwind CSS'],
    cover: img('chat-tiempo-real', 'cover.svg'),
    images: [{ src: img('chat-tiempo-real', 'screen-1.svg'), alt: { es: 'Sala de chat', en: 'Chat room' } }],
    links: { demo: 'https://example.com', repo: 'https://github.com/tu-usuario/pulse-chat' },
    problem: {
      es: 'Quería entender cómo funcionan las aplicaciones en tiempo real más allá de las peticiones HTTP tradicionales.',
      en: 'I wanted to understand how real-time applications work beyond traditional HTTP requests.',
    },
    solution: {
      es: 'Construí un servidor con Node.js y Socket.IO, con persistencia de mensajes en MongoDB y una interfaz en React con Tailwind CSS.',
      en: 'I built a Node.js server with Socket.IO, message persistence in MongoDB and a React interface with Tailwind CSS.',
    },
    features: {
      es: ['Salas públicas y privadas', 'Indicador de "escribiendo…"', 'Usuarios conectados en vivo', 'Historial de mensajes'],
      en: ['Public and private rooms', '"Typing…" indicator', 'Live online users', 'Message history'],
    },
    challenges: {
      es: ['Reconectar a los usuarios sin perder mensajes cuando se cae la conexión.'],
      en: ['Reconnecting users without losing messages when the connection drops.'],
    },
    results: {
      es: ['Soporta 200 usuarios concurrentes en pruebas de carga'],
      en: ['Handles 200 concurrent users in load tests'],
    },
    learnings: {
      es: ['WebSockets, eventos y manejo de estado en tiempo real.'],
      en: ['WebSockets, events and real-time state management.'],
    },
  },
  {
    slug: 'portafolio',
    title: { es: 'Este portafolio', en: 'This portfolio' },
    summary: {
      es: 'Sitio personal bilingüe, accesible y con modo oscuro, desplegado en GitHub Pages.',
      en: 'Bilingual, accessible personal site with dark mode, deployed on GitHub Pages.',
    },
    description: {
      es: 'El sitio que estás viendo. Lo diseñé pensando en que un reclutador encuentre en segundos quién soy, qué sé hacer y cómo contactarme.',
      en: 'The site you are looking at. I designed it so a recruiter can find out in seconds who I am, what I can do and how to reach me.',
    },
    category: 'web',
    featured: false,
    year: 2026,
    status: 'completed',
    role: { es: 'Diseño y desarrollo', en: 'Design and development' },
    duration: { es: '2 semanas', en: '2 weeks' },
    team: { es: 'Individual', en: 'Solo' },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Actions'],
    cover: img('portafolio', 'cover.svg'),
    images: [{ src: img('portafolio', 'cover.svg'), alt: { es: 'Página de inicio del portafolio', en: 'Portfolio home page' } }],
    links: { repo: 'https://github.com/tu-usuario/tu-usuario.github.io' },
    problem: {
      es: 'Necesitaba un lugar único y profesional para mostrar mis proyectos, más completo que un CV en PDF.',
      en: 'I needed a single, professional place to showcase my projects, richer than a PDF résumé.',
    },
    solution: {
      es: 'Una SPA en React + TypeScript con contenido separado en archivos de datos, soporte de dos idiomas, tema claro/oscuro y despliegue automático con GitHub Actions.',
      en: 'A React + TypeScript SPA with content separated into data files, two-language support, light/dark theme and automatic deployment with GitHub Actions.',
    },
    features: {
      es: ['Español e inglés', 'Modo claro y oscuro', 'Galería con filtros y búsqueda', 'Diseño responsive y accesible'],
      en: ['Spanish and English', 'Light and dark mode', 'Gallery with filters and search', 'Responsive, accessible design'],
    },
    challenges: {
      es: ['Que las rutas funcionen en GitHub Pages, que solo sirve archivos estáticos: usé enrutamiento por hash.'],
      en: ['Making routes work on GitHub Pages, which only serves static files: I used hash-based routing.'],
    },
    results: {
      es: ['Puntuación de 90+ en Lighthouse'],
      en: ['90+ Lighthouse score'],
    },
    learnings: {
      es: ['Diseño de interfaces pensando en la experiencia del visitante.'],
      en: ['Designing interfaces around the visitor experience.'],
    },
  },
]
