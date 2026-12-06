/**
 * The short interface texts: menu labels, buttons, tags and headings that
 * belong to the page templates. Long page text lives in `content/`.
 *
 * English is the source. Spanish must have exactly the same keys; the type
 * check fails if one is missing.
 */
import type { Locale } from "./config";

const en = {
  skip: "Skip to main content",
  draftBanner:
    "Draft site. This content is still being checked and may be wrong. Please do not share it yet.",
  nav: {
    label: "Main menu",
    home: "Home",
    gate13: "Gate 13",
    plan: "Plan a visit",
    projects: "Projects",
    calendar: "Calendar",
    resources: "Resources",
    about: "About",
    involved: "Get involved",
    open: "Menu",
    close: "Close",
  },
  lang: {
    label: "Language",
    other: "Español",
    otherLong: "Ver esta página en español",
  },
  footer: {
    blurb:
      "An official Sudden Valley club of volunteers working on recreation, access and safety in and around Sudden Valley, Washington.",
    contact: "Contact",
    follow: "Follow SVSC",
    find: "Find your way",
    site: "About this site",
    updates: "Updates",
    faq: "Questions and answers",
    privacy: "Privacy",
    accessibility: "Accessibility",
    wave: "Built by neighbors in Sudden Valley. Wave at each other out there.",
    license: "Text on this site is free to share with credit (CC BY 4.0).",
  },
  common: {
    updated: "Last updated",
    translationPending: "Translation pending review",
    notTranslated: "This page is not available in Spanish yet, so it is shown in English.",
    todoLabel: "To do before launch",
    breadcrumb: "You are here",
    sources: "Sources",
    table: "Table. Scroll sideways to see all of it.",
    inEnglish: "In English",
  },
  home: {
    answersLabel: "Quick answers",
    primaryCta: "Get involved",
    secondaryCta: "See what we are working on",
    boardTitle: "On the notice board",
    boardLead: "What is happening now, pinned where neighbors can see it.",
    noticeLabel: "Notice",
    gate13What: "What happened",
    gate13Park: "Where can I park?",
    gate13Act: "Take action",
    latestUpdate: "Latest update",
    allUpdates: "All updates",
    nextUp: "Coming up",
    fullCalendar: "Full calendar",
    noEvents: "Nothing is scheduled yet. Check back soon.",
    stayTitle: "Stay connected",
    stayText:
      "Get SVSC updates by email. Write to us and ask to be added. A sign-up form is on the way.",
    stayCta: "Email us to join",
    workTitle: "Lend a hand",
    workText:
      "Work parties are where trails get built and looked after. Dates go on the calendar as soon as they are set.",
    workCta: "How to join in",
    projectsTitle: "What we are working on",
    projectsLead:
      "Trails, crossings and places to ride. Each project shows where it stands, so an idea is never mistaken for a done deal.",
    allProjects: "All projects",
    photosTitle: "Out on the trails",
    involveWork: "Come to a work party",
    involveSpeak: "Write to the County",
    involveMore: "All the ways to take part",
    aboutCta: "More about SVSC",
  },
  gate13: {
    inShort: "In short",
    positionLabel: "SVSC's position",
    positionNote:
      "This part is our view. Everything above it is what was decided or reported.",
    signCaption: "What we are asking for. This is not the current speed limit.",
    signAlt: "A road sign that reads: speed limit 25",
    proposed: "Proposed",
    doNow: "What you can do now",
    doNowText: "Check where you can park before you head out, and tell the County what you think.",
    parkCta: "Where can I park?",
    actCta: "Write to the County",
    follow: "Follow progress",
    nextDecision: "Next decision point",
    noUpdates: "No updates yet.",
  },
  parking: {
    title: "Where can I park?",
    seoTitle: "Where to park for Galbraith Mountain from Sudden Valley",
    description:
      "Where you can park to reach Galbraith Mountain and Lookout Mountain from Sudden Valley now that Lake Louise Road has a no-parking zone, with a route from each spot.",
    lead: "Shoulder parking on Lake Louise Road near Western Lane is no longer allowed. These are the places we have looked at, with a route from each one. Rules can change, so always follow posted signs.",
    unverified:
      "We are still verifying these locations. Please do not rely on an entry marked Not yet verified.",
    managedBy: "Managed by",
    verifiedOn: "Verified {date} by {by}",
    notVerified: "Not yet verified",
    stillChecking: "Still checking:",
    routes: "Routes to Galbraith from here",
    noRoutes: "No mapped route from here yet.",
    distance: "Distance",
    climb: "Climb",
    time: "Ride time",
    estimate: "estimate",
    miles: "mi",
    feet: "ft",
    minutes: "min",
    surface: "Surface",
    trail: "trail",
    dirtRoad: "dirt road",
    paved: "paved",
    map: "Route map on Trailforks",
    listUpdated: "List last updated",
    whyChanged: "Why did the parking change?",
    print: "Print this guide",
    parkAt: "Park at",
    route: "Route to Galbraith",
    checked: "Checked",
    verifiedShort: "Verified {date}",
    printMore: "For the current list and route maps, scan the code or go to {url}",
    printFrom: "Printed from the Sudden Valley Safe Cycling website.",
    qrLabel: "QR code that opens this page",
  },
  action: {
    title: "Take action",
    seoTitle: "Ask Whatcom County for safer access on Lake Louise Road",
    description:
      "An email to the Whatcom County Council and others about parking and safety on Lake Louise Road. Edit it, then send it from your own email in a few minutes.",
    step1: "Who it goes to",
    step2: "Subject",
    step3: "Your message",
    editHint: "Change anything you like. Add your name and how you use the trailhead at the end.",
    signReminder:
      "Before you send: replace the lines in [square brackets] at the end with your name and how you use the trailhead.",
    open: "Open in my email app",
    copyTo: "Copy addresses",
    copySubject: "Copy subject",
    copyBody: "Copy message",
    copied: "Copied.",
    copyFail: "Could not copy. Select the text and copy it by hand.",
    fallback:
      "If the button does not open your email, copy each part and paste it into a new message.",
    useEs: "Use the Spanish text",
    useEn: "Use the English text",
    langNote: "You can send this message in English or in Spanish.",
    selectOne: "Choose at least one recipient.",
    privacy:
      "You send this yourself, from your own address. We never see it unless you keep our address on the list.",
    back: "Back to the Gate 13 page",
  },
  calendar: {
    title: "Calendar",
    seoTitle: "SVSC calendar: work parties, meetings and deadlines",
    description:
      "Upcoming Sudden Valley Safe Cycling work parties and meetings, plus public meetings and deadlines that affect recreation and road safety in Sudden Valley.",
    lead: "Work parties, SVSC meetings, and the public meetings and deadlines worth knowing about.",
    upcoming: "Coming up",
    past: "Past events",
    none: "Nothing is scheduled yet. Check back soon.",
    photoAlt:
      "A group of volunteers and a dog, seen from behind, walk up a dirt trail through green forest toward the day's work.",
    photoCaption: "Walking in at a Bottoms Up trail day. Dogs help too.",
    subscribe: "Subscribe to this calendar",
    subscribeHint:
      "Adds SVSC events to the calendar on your phone or computer and keeps them up to date.",
    add: "Add to my calendar",
    agenda: "Official agenda or record",
    takePart: "How to take part",
    where: "Where",
    allDay: "All day",
    tentative: "Tentative",
    join: "Meeting link",
    kinds: {
      "work-party": "Work party",
      "svsc-meeting": "SVSC meeting",
      "public-meeting": "Public meeting",
      deadline: "Deadline",
      community: "Community event",
    },
  },
  projects: {
    title: "Projects and priorities",
    seoTitle: "Sudden Valley recreation projects: pumptrack, trails and safer crossings",
    description:
      "What Sudden Valley Safe Cycling is working on, from a pumptrack and new trails to safer crossings on Lake Louise Road, with the current status of each project.",
    lead: "Every project shows where it stands. An idea is something people have suggested. A proposal has been formally put forward. Neither is a promise.",
    photoAlt:
      "A few volunteers, small among tall mossy trees, carry buckets and tools along a muddy trail.",
    photoCaption: "Alongside these projects, volunteers keep up the trails. This is a trail day on Bottoms Up.",
    status: "Status",
    where: "Where",
    involved: "Who is involved",
    publicCan: "What you can do",
    links: "Read more",
    all: "All projects",
    statuses: {
      idea: "Idea",
      proposed: "Proposed",
      "being-studied": "Being studied",
      funded: "Funded",
      "in-progress": "In progress",
      complete: "Complete",
      "to-confirm": "Status to be confirmed",
    },
  },
  resources: {
    title: "Resources and contacts",
    seoTitle: "Who to contact about roads, parks and trails in Sudden Valley",
    description:
      "Find the right organization for a question about Lake Louise Road, parking, County parks, Sudden Valley rules, buses or trails, with a link to each one.",
    lead: "Roads, parks, streets and trails here belong to different organizations. Start with what you are trying to do and we will point you to the right door.",
    finderTitle: "What are you trying to do?",
    orgsTitle: "Who handles what",
    note: "We help route questions. We cannot answer for another organization.",
  },
  faq: {
    title: "Questions and answers",
    seoTitle: "Sudden Valley Safe Cycling: questions and answers",
    description:
      "Common questions about Sudden Valley Safe Cycling, including how it relates to the Whatcom Mountain Bike Coalition, plus plain definitions of local abbreviations.",
    glossaryTitle: "Local names and abbreviations",
    more: "Have a different question?",
    ask: "Email us",
  },
  updates: {
    title: "Updates",
    seoTitle: "SVSC updates",
    description:
      "Dated updates from Sudden Valley Safe Cycling on Lake Louise Road, parking, projects and public decisions, each with links to its sources.",
    lead: "What changed and when, with a link to the source every time.",
    rss: "Follow by RSS",
    next: "Next decision point",
    none: "No updates yet.",
    back: "All updates",
  },
  notFound: {
    title: "This trail does not go through",
    text: "The page you were looking for is not here. It may have moved.",
    home: "Back to the trailhead",
  },
  // The picture shown when a link to the site is shared.
  share: {
    tagline: "Recreation, access and safety in and around Sudden Valley",
  },
};

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Messages = Widen<typeof en>;

const es: Messages = {
  skip: "Saltar al contenido principal",
  draftBanner:
    "Sitio en borrador. Este contenido aún se está revisando y puede tener errores. Por favor, no lo compartas todavía.",
  nav: {
    label: "Menú principal",
    home: "Inicio",
    gate13: "Gate 13",
    plan: "Planea tu visita",
    projects: "Proyectos",
    calendar: "Calendario",
    resources: "Recursos",
    about: "Quiénes somos",
    involved: "Participa",
    open: "Menú",
    close: "Cerrar",
  },
  lang: {
    label: "Idioma",
    other: "English",
    otherLong: "View this page in English",
  },
  footer: {
    blurb:
      "Un club oficial de Sudden Valley, formado por voluntarios, que trabaja por la recreación, el acceso y la seguridad en Sudden Valley, Washington, y sus alrededores.",
    contact: "Contacto",
    follow: "Sigue a SVSC",
    find: "Encuentra tu camino",
    site: "Sobre este sitio",
    updates: "Novedades",
    faq: "Preguntas y respuestas",
    privacy: "Privacidad",
    accessibility: "Accesibilidad",
    wave: "Hecho por vecinos de Sudden Valley. Salúdense allá afuera.",
    license: "El texto de este sitio se puede compartir dando crédito (CC BY 4.0).",
  },
  common: {
    updated: "Última actualización",
    translationPending: "Traducción pendiente de revisión",
    notTranslated: "Esta página aún no está disponible en español, por eso se muestra en inglés.",
    todoLabel: "Pendiente antes del lanzamiento",
    breadcrumb: "Estás aquí",
    sources: "Fuentes",
    table: "Tabla. Desliza hacia los lados para verla completa.",
    inEnglish: "En inglés",
  },
  home: {
    answersLabel: "Respuestas rápidas",
    primaryCta: "Participa",
    secondaryCta: "Mira en qué estamos trabajando",
    boardTitle: "En el tablero de avisos",
    boardLead: "Lo que está pasando ahora, puesto donde los vecinos lo puedan ver.",
    noticeLabel: "Aviso",
    gate13What: "Qué pasó",
    gate13Park: "¿Dónde puedo estacionarme?",
    gate13Act: "Actúa",
    latestUpdate: "Última novedad",
    allUpdates: "Todas las novedades",
    nextUp: "Lo que viene",
    fullCalendar: "Calendario completo",
    noEvents: "Todavía no hay nada programado. Vuelve pronto.",
    stayTitle: "Mantente en contacto",
    stayText:
      "Recibe las novedades de SVSC por correo. Escríbenos y pide que te agreguen. Pronto habrá un formulario de inscripción.",
    stayCta: "Escríbenos para unirte",
    workTitle: "Echa una mano",
    workText:
      "En las jornadas de trabajo se construyen y se cuidan los senderos. Las fechas se publican en el calendario en cuanto se definen.",
    workCta: "Cómo participar",
    projectsTitle: "En qué estamos trabajando",
    projectsLead:
      "Senderos, cruces y lugares para pedalear. Cada proyecto muestra en qué etapa está, para que una idea nunca se confunda con algo ya decidido.",
    allProjects: "Todos los proyectos",
    photosTitle: "En los senderos",
    involveWork: "Ven a una jornada de trabajo",
    involveSpeak: "Escribe al Condado",
    involveMore: "Todas las formas de participar",
    aboutCta: "Más sobre SVSC",
  },
  gate13: {
    inShort: "En resumen",
    positionLabel: "La postura de SVSC",
    positionNote:
      "Esta parte es nuestra opinión. Todo lo anterior es lo que se decidió o se informó.",
    signCaption: "Lo que estamos pidiendo. Este no es el límite de velocidad actual.",
    signAlt: "Una señal de tránsito que dice: límite de velocidad 25",
    proposed: "Propuesta",
    doNow: "Lo que puedes hacer ahora",
    doNowText:
      "Revisa dónde puedes estacionarte antes de salir y dile al Condado lo que piensas.",
    parkCta: "¿Dónde puedo estacionarme?",
    actCta: "Escribe al Condado",
    follow: "Sigue el avance",
    nextDecision: "Próxima decisión",
    noUpdates: "Todavía no hay novedades.",
  },
  parking: {
    title: "¿Dónde puedo estacionarme?",
    seoTitle: "Dónde estacionarse para ir a Galbraith Mountain desde Sudden Valley",
    description:
      "Dónde puedes estacionarte para llegar a Galbraith Mountain y Lookout Mountain desde Sudden Valley ahora que se prohíbe estacionar en Lake Louise Road, con una ruta desde cada lugar.",
    lead: "Ya no se permite estacionarse en la orilla de Lake Louise Road cerca de Western Lane. Estos son los lugares que hemos revisado, con una ruta desde cada uno. Las reglas pueden cambiar, así que sigue siempre las señales del lugar.",
    unverified:
      "Todavía estamos verificando estos lugares. Por favor, no confíes en una entrada marcada como Aún sin verificar.",
    managedBy: "Lo administra",
    verifiedOn: "Verificado el {date} por {by}",
    notVerified: "Aún sin verificar",
    stillChecking: "Falta confirmar:",
    routes: "Rutas a Galbraith desde aquí",
    noRoutes: "Todavía no hay una ruta trazada desde aquí.",
    distance: "Distancia",
    climb: "Subida",
    time: "Tiempo en bicicleta",
    estimate: "aproximado",
    miles: "mi",
    feet: "pies",
    minutes: "min",
    surface: "Superficie",
    trail: "sendero",
    dirtRoad: "camino de tierra",
    paved: "pavimento",
    map: "Mapa de la ruta en Trailforks (en inglés)",
    listUpdated: "Lista actualizada el",
    whyChanged: "¿Por qué cambió el estacionamiento?",
    print: "Imprimir esta guía",
    parkAt: "Estaciónate en",
    route: "Ruta a Galbraith",
    checked: "Revisado",
    verifiedShort: "Verificado el {date}",
    printMore: "Para ver la lista actual y los mapas de las rutas, escanea el código o visita {url}",
    printFrom: "Impreso desde el sitio web de Sudden Valley Safe Cycling.",
    qrLabel: "Código QR que abre esta página",
  },
  action: {
    title: "Actúa",
    seoTitle: "Pide al Condado de Whatcom un acceso más seguro en Lake Louise Road",
    description:
      "Un correo para el Concejo del Condado de Whatcom y otras personas sobre el estacionamiento y la seguridad en Lake Louise Road. Edítalo y envíalo desde tu propio correo en pocos minutos.",
    step1: "A quién le llega",
    step2: "Asunto",
    step3: "Tu mensaje",
    editHint:
      "Cambia lo que quieras. Al final, agrega tu nombre y cómo usas el acceso a los senderos.",
    signReminder:
      "Antes de enviar: cambia las líneas entre [corchetes] del final por tu nombre y cómo usas el acceso a los senderos.",
    open: "Abrir en mi correo",
    copyTo: "Copiar direcciones",
    copySubject: "Copiar asunto",
    copyBody: "Copiar mensaje",
    copied: "Copiado.",
    copyFail: "No se pudo copiar. Selecciona el texto y cópialo a mano.",
    fallback:
      "Si el botón no abre tu correo, copia cada parte y pégala en un mensaje nuevo.",
    useEs: "Usar el texto en español",
    useEn: "Usar el texto en inglés",
    langNote: "Puedes enviar este mensaje en inglés o en español.",
    selectOne: "Elige al menos un destinatario.",
    privacy:
      "Tú lo envías, desde tu propia dirección. Nosotros no lo vemos, a menos que dejes nuestra dirección en la lista.",
    back: "Volver a la página de Gate 13",
  },
  calendar: {
    title: "Calendario",
    seoTitle: "Calendario de SVSC: jornadas de trabajo, reuniones y fechas límite",
    description:
      "Próximas jornadas de trabajo y reuniones de Sudden Valley Safe Cycling, además de reuniones públicas y fechas límite que afectan la recreación y la seguridad vial en Sudden Valley.",
    lead: "Jornadas de trabajo, reuniones de SVSC y las reuniones públicas y fechas límite que conviene conocer.",
    upcoming: "Lo que viene",
    past: "Eventos pasados",
    none: "Todavía no hay nada programado. Vuelve pronto.",
    photoAlt:
      "Un grupo de personas voluntarias y un perro, vistos de espaldas, suben por un sendero de tierra entre el bosque verde hacia el trabajo del día.",
    photoCaption: "Llegando a una jornada de trabajo en Bottoms Up. Los perros también ayudan.",
    subscribe: "Suscríbete a este calendario",
    subscribeHint:
      "Agrega los eventos de SVSC al calendario de tu teléfono o computadora y los mantiene al día.",
    add: "Agregar a mi calendario",
    agenda: "Agenda o registro oficial (en inglés)",
    takePart: "Cómo participar",
    where: "Dónde",
    allDay: "Todo el día",
    tentative: "Por confirmar",
    join: "Enlace de la reunión",
    kinds: {
      "work-party": "Jornada de trabajo",
      "svsc-meeting": "Reunión de SVSC",
      "public-meeting": "Reunión pública",
      deadline: "Fecha límite",
      community: "Evento comunitario",
    },
  },
  projects: {
    title: "Proyectos y prioridades",
    seoTitle: "Proyectos de recreación en Sudden Valley: pumptrack, senderos y cruces más seguros",
    description:
      "En qué trabaja Sudden Valley Safe Cycling, desde un pumptrack y nuevos senderos hasta cruces más seguros en Lake Louise Road, con la etapa actual de cada proyecto.",
    lead: "Cada proyecto muestra en qué etapa está. Una idea es algo que la gente ha sugerido. Una propuesta ya se presentó formalmente. Ninguna de las dos es una promesa.",
    photoAlt:
      "Varias personas voluntarias, pequeñas entre árboles altos cubiertos de musgo, llevan cubetas y herramientas por un sendero lodoso.",
    photoCaption:
      "Además de estos proyectos, el voluntariado cuida los senderos. Esta es una jornada de trabajo en Bottoms Up.",
    status: "Etapa",
    where: "Dónde",
    involved: "Quiénes participan",
    publicCan: "Lo que puedes hacer",
    links: "Leer más",
    all: "Todos los proyectos",
    statuses: {
      idea: "Idea",
      proposed: "Propuesto",
      "being-studied": "En estudio",
      funded: "Con fondos",
      "in-progress": "En marcha",
      complete: "Terminado",
      "to-confirm": "Etapa por confirmar",
    },
  },
  resources: {
    title: "Recursos y contactos",
    seoTitle: "A quién contactar sobre carreteras, parques y senderos en Sudden Valley",
    description:
      "Encuentra la organización indicada para una pregunta sobre Lake Louise Road, estacionamiento, parques del Condado, reglas de Sudden Valley, autobuses o senderos, con un enlace a cada una.",
    lead: "Aquí las carreteras, los parques, las calles y los senderos pertenecen a organizaciones distintas. Empieza por lo que quieres hacer y te indicamos a qué puerta tocar.",
    finderTitle: "¿Qué quieres hacer?",
    orgsTitle: "Quién se encarga de qué",
    note: "Ayudamos a dirigir las preguntas. No podemos responder por otra organización.",
  },
  faq: {
    title: "Preguntas y respuestas",
    seoTitle: "Sudden Valley Safe Cycling: preguntas y respuestas",
    description:
      "Preguntas frecuentes sobre Sudden Valley Safe Cycling, incluida su relación con la Whatcom Mountain Bike Coalition, y definiciones sencillas de las siglas locales.",
    glossaryTitle: "Nombres y siglas locales",
    more: "¿Tienes otra pregunta?",
    ask: "Escríbenos",
  },
  updates: {
    title: "Novedades",
    seoTitle: "Novedades de SVSC",
    description:
      "Novedades con fecha de Sudden Valley Safe Cycling sobre Lake Louise Road, estacionamiento, proyectos y decisiones públicas, cada una con enlaces a sus fuentes.",
    lead: "Qué cambió y cuándo, siempre con un enlace a la fuente.",
    rss: "Seguir por RSS",
    next: "Próxima decisión",
    none: "Todavía no hay novedades.",
    back: "Todas las novedades",
  },
  notFound: {
    title: "Este sendero no tiene salida",
    text: "La página que buscabas no está aquí. Puede que se haya movido.",
    home: "Volver al inicio del sendero",
  },
  share: {
    tagline: "Recreación, acceso y seguridad en Sudden Valley y sus alrededores",
  },
};

const all: Record<Locale, Messages> = { en, es };

export function getMessages(locale: Locale): Messages {
  return all[locale];
}

/** Fill {placeholders} in a message. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? `{${key}}`);
}
