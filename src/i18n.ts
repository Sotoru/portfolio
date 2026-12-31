// Lingue del sito: l'italiano è su "/", le altre su "/<codice>/".
export const lingue = ["it", "en", "es", "fr", "de"] as const;
export type Lingua = (typeof lingue)[number];
export const lingueEstere = lingue.filter((l) => l !== "it");
export const nomiLingue: Record<Lingua, string> = { it: "Italiano", en: "English", es: "Español", fr: "Français", de: "Deutsch" };

/** Testo uguale in tutte le lingue (stringa) o tradotto in ognuna. */
export type Testo = string | Record<Lingua, string>;
export const tr = (t: Testo, l: Lingua) => (typeof t === "string" ? t : t[l]);

/** Indirizzo di una pagina in una lingua; `pagina` è il resto del percorso, es. "pedagogicpoint/". */
export const indirizzo = (l: Lingua, pagina = "") => (l === "it" ? "/" : `/${l}/`) + pagina;

const ui = {
  appBreve: { it: "Portfolio", en: "Portfolio", es: "Portafolio", fr: "Portfolio", de: "Portfolio" },
  offlineTitolo: { it: "Sei offline", en: "You’re offline", es: "Estás sin conexión", fr: "Vous êtes hors ligne", de: "Du bist offline" },
  offlineTesto: {
    it: "Questa pagina non è ancora salvata sul dispositivo. Le pagine già visitate restano disponibili anche senza connessione.",
    en: "This page isn’t saved on your device yet. Pages you’ve already visited stay available without a connection.",
    es: "Esta página aún no está guardada en tu dispositivo. Las páginas que ya visitaste siguen disponibles sin conexión.",
    fr: "Cette page n’est pas encore enregistrée sur votre appareil. Les pages déjà visitées restent disponibles hors ligne.",
    de: "Diese Seite ist noch nicht auf deinem Gerät gespeichert. Bereits besuchte Seiten bleiben auch ohne Verbindung verfügbar.",
  },
  nonTrovataTitolo: { it: "Pagina non trovata", en: "Page not found", es: "Página no encontrada", fr: "Page introuvable", de: "Seite nicht gefunden" },
  nonTrovataTesto: {
    it: "Questo indirizzo non esiste o è stato spostato. Dalla home trovi tutti i progetti.",
    en: "This address doesn’t exist or has moved. You’ll find every project on the home page.",
    es: "Esta dirección no existe o se ha movido. En el inicio encontrarás todos los proyectos.",
    fr: "Cette adresse n’existe pas ou a été déplacée. Tous les projets sont sur la page d’accueil.",
    de: "Diese Adresse gibt es nicht oder sie wurde verschoben. Alle Projekte findest du auf der Startseite.",
  },
  riprova: { it: "Riprova", en: "Try again", es: "Reintentar", fr: "Réessayer", de: "Erneut versuchen" },
  scrivimi: { it: "Oppure scrivimi", en: "Or email me", es: "O escríbeme", fr: "Ou écris-moi", de: "Oder schreib mir" },
  tornaHome: { it: "Torna alla home", en: "Back to home", es: "Volver al inicio", fr: "Retour à l’accueil", de: "Zur Startseite" },
  saltaContenuto: { it: "Vai al contenuto", en: "Skip to content", es: "Ir al contenido", fr: "Aller au contenu", de: "Zum Inhalt springen" },
  homeTitolo: { it: "Paolo Laddomada · Portfolio", en: "Paolo Laddomada · Portfolio", es: "Paolo Laddomada · Portafolio", fr: "Paolo Laddomada · Portfolio", de: "Paolo Laddomada · Portfolio" },
  homeDescrizione: {
    it: "Portfolio di Paolo Laddomada, Front End Developer.",
    en: "Portfolio of Paolo Laddomada, Front End Developer.",
    es: "Portafolio de Paolo Laddomada, Front End Developer.",
    fr: "Portfolio de Paolo Laddomada, développeur front-end.",
    de: "Portfolio von Paolo Laddomada, Front-End-Entwickler.",
  },
  tema: { it: "Tema", en: "Theme", es: "Tema", fr: "Thème", de: "Darstellung" },
  temaChiaro: { it: "Tema chiaro", en: "Light theme", es: "Tema claro", fr: "Thème clair", de: "Helles Design" },
  temaSistema: { it: "Tema di sistema", en: "System theme", es: "Tema del sistema", fr: "Thème du système", de: "Systemdesign" },
  temaScuro: { it: "Tema scuro", en: "Dark theme", es: "Tema oscuro", fr: "Thème sombre", de: "Dunkles Design" },
  copiata: { it: "Copiata", en: "Copied", es: "Copiado", fr: "Copié", de: "Kopiert" },
  nuovaScheda: {
    it: "(si apre in una nuova scheda)",
    en: "(opens in a new tab)",
    es: "(se abre en una pestaña nueva)",
    fr: "(s’ouvre dans un nouvel onglet)",
    de: "(öffnet in neuem Tab)",
  },
  codice: { it: "Codice di questo progetto", en: "Source code of this project", es: "Código de este proyecto", fr: "Code de ce projet", de: "Code dieses Projekts" },
  suGithub: { it: "su GitHub", en: "on GitHub", es: "en GitHub", fr: "sur GitHub", de: "auf GitHub" },
  lingua: { it: "Lingua", en: "Language", es: "Idioma", fr: "Langue", de: "Sprache" },
  carriera: { it: "Carriera", en: "Career", es: "Carrera", fr: "Carrière", de: "Laufbahn" },
  carrieraSopra: { it: "Percorso", en: "Journey", es: "Trayectoria", fr: "Parcours", de: "Werdegang" },
  carrieraSotto: {
    it: "Esperienze, studio e certificazioni.",
    en: "Experience, education and certifications.",
    es: "Experiencia, formación y certificaciones.",
    fr: "Expérience, études et certifications.",
    de: "Erfahrung, Ausbildung und Zertifizierungen.",
  },
  extra: { it: "Fuori dal codice", en: "Beyond the code", es: "Más allá del código", fr: "Au-delà du code", de: "Abseits des Codes" },
  extraSopra: { it: "Extra", en: "Extra", es: "Extra", fr: "Extra", de: "Extra" },
  extraSotto: {
    it: "Musica, film, videogiochi e altri interessi.",
    en: "Music, films, video games and other interests.",
    es: "Música, películas, videojuegos y otros intereses.",
    fr: "Musique, films, jeux vidéo et autres centres d’intérêt.",
    de: "Musik, Filme, Videospiele und weitere Interessen.",
  },
  setup: { it: "Setup", en: "Setup", es: "Setup", fr: "Setup", de: "Setup" },
  setupSopra: { it: "Strumenti", en: "Toolkit", es: "Herramientas", fr: "Outils", de: "Werkzeuge" },
  setupSotto: {
    it: "Le skill di Claude Code, il software e la casa.",
    en: "My Claude Code skills, software and home.",
    es: "Mis skills de Claude Code, el software y la casa.",
    fr: "Mes skills Claude Code, les logiciels et la maison.",
    de: "Meine Claude-Code-Skills, Software und mein Zuhause.",
  },
  chiudi: { it: "Chiudi", en: "Close", es: "Cerrar", fr: "Fermer", de: "Schließen" },
  tornaIndietro: { it: "Torna indietro", en: "Go back", es: "Volver", fr: "Retour", de: "Zurück" },
  navigazione: { it: "Navigazione", en: "Navigation", es: "Navegación", fr: "Navigation", de: "Navigation" },
  vaiAlSito: { it: "Vai al sito", en: "Visit site", es: "Ir al sitio", fr: "Voir le site", de: "Zur Website" },
  sezioniProgetto: { it: "Sezioni del progetto", en: "Project sections", es: "Secciones del proyecto", fr: "Sections du projet", de: "Projektabschnitte" },
  panoramica: { it: "Panoramica", en: "Overview", es: "Resumen", fr: "Aperçu", de: "Überblick" },
  interfaccia: { it: "Interfaccia", en: "Interface", es: "Interfaz", fr: "Interface", de: "Oberfläche" },
  linguaggio: { it: "Linguaggio", en: "Language", es: "Lenguaje", fr: "Langage", de: "Designsprache" },
  componenti: { it: "Componenti", en: "Components", es: "Componentes", fr: "Composants", de: "Komponenten" },
  titoloInterfaccia: {
    it: "L’interfaccia, da vicino.",
    en: "The interface, up close.",
    es: "La interfaz, de cerca.",
    fr: "L’interface, de près.",
    de: "Die Oberfläche aus der Nähe.",
  },
  titoloLinguaggio: {
    it: "Il linguaggio del progetto.",
    en: "The project’s design language.",
    es: "El lenguaje del proyecto.",
    fr: "Le langage du projet.",
    de: "Die Designsprache des Projekts.",
  },
  titoloComponenti: { it: "Dalla pagina alla story.", en: "From page to story.", es: "De la página a la story.", fr: "De la page à la story.", de: "Von der Seite zur Story." },
  introComponenti: {
    it: "Scegli un componente e provalo: sono le story vere di Storybook.",
    en: "Pick a component and try it: these are the real Storybook stories.",
    es: "Elige un componente y pruébalo: son las stories reales de Storybook.",
    fr: "Choisissez un composant et essayez-le : ce sont les vraies stories Storybook.",
    de: "Wähle eine Komponente und probiere sie aus: Das sind die echten Storybook-Stories.",
  },
  prossimo: { it: "Prossimo progetto", en: "Next project", es: "Siguiente proyecto", fr: "Projet suivant", de: "Nächstes Projekt" },
  tipografia: { it: "Tipografia", en: "Typography", es: "Tipografía", fr: "Typographie", de: "Typografie" },
  palette: { it: "Palette", en: "Palette", es: "Paleta", fr: "Palette", de: "Palette" },
  tipografiaSb: {
    it: "Tipografia in Storybook",
    en: "Typography in Storybook",
    es: "Tipografía en Storybook",
    fr: "Typographie dans Storybook",
    de: "Typografie in Storybook",
  },
  coloriSb: { it: "Colori in Storybook", en: "Colors in Storybook", es: "Colores en Storybook", fr: "Couleurs dans Storybook", de: "Farben in Storybook" },
  caricamento: { it: "Caricamento…", en: "Loading…", es: "Cargando…", fr: "Chargement…", de: "Wird geladen…" },
  sbInArrivo: {
    it: "Storybook in arrivo: le story saranno provabili qui.",
    en: "Storybook coming soon: you’ll be able to try the stories here.",
    es: "Storybook muy pronto: aquí podrás probar las stories.",
    fr: "Storybook bientôt disponible : vous pourrez tester les stories ici.",
    de: "Storybook folgt bald: Hier kannst du dann die Stories ausprobieren.",
  },
  interagisci: {
    it: "Interagisci con il componente o aprilo in Storybook.",
    en: "Interact with the component or open it in Storybook.",
    es: "Interactúa con el componente o ábrelo en Storybook.",
    fr: "Interagissez avec le composant ou ouvrez-le dans Storybook.",
    de: "Interagiere mit der Komponente oder öffne sie in Storybook.",
  },
  anteprimaNo: {
    it: "Anteprima non ancora disponibile.",
    en: "Preview not available yet.",
    es: "Vista previa aún no disponible.",
    fr: "Aperçu pas encore disponible.",
    de: "Vorschau noch nicht verfügbar.",
  },
  apriStory: { it: "Apri la story", en: "Open the story", es: "Abrir la story", fr: "Ouvrir la story", de: "Story öffnen" },
  e: { it: "e", en: "and", es: "y", fr: "et", de: "und" },
  carosello: { it: "carosello", en: "carousel", es: "carrusel", fr: "carrousel", de: "Karussell" },
  precedenti: { it: "precedenti", en: "previous", es: "anteriores", fr: "précédents", de: "vorherige" },
  successivi: { it: "successivi", en: "next", es: "siguientes", fr: "suivants", de: "nächste" },
  slide: { it: "elemento", en: "slide", es: "elemento", fr: "élément", de: "Element" },
  posizione: { it: "{i} di {n}", en: "{i} of {n}", es: "{i} de {n}", fr: "{i} sur {n}", de: "{i} von {n}" },
  titoli: { it: "titoli", en: "titles", es: "títulos", fr: "titres", de: "Titel" },
  copertinaDi: { it: "Copertina di", en: "Cover of", es: "Portada de", fr: "Couverture de", de: "Cover von" },
  anni: { it: "{n} anni", en: "{n} years", es: "{n} años", fr: "{n} ans", de: "{n} Jahre" },
  tecnologie: { it: "Tecnologie", en: "Technologies", es: "Tecnologías", fr: "Technologies", de: "Technologien" },
  installaTitolo: { it: "Installa in Orca", en: "Install in Orca", es: "Instalar en Orca", fr: "Installer dans Orca", de: "In Orca installieren" },
  installaNota: {
    it: "Incolla il comando in un terminale: Orca chiede di approvare il plugin, poi lo trovi nella sidebar.",
    en: "Paste the command into a terminal: Orca asks you to approve the plugin, then it shows up in the sidebar.",
    es: "Pega el comando en una terminal: Orca te pide aprobar el plugin y luego aparece en la barra lateral.",
    fr: "Collez la commande dans un terminal : Orca vous demande d’approuver le plugin, puis il apparaît dans la barre latérale.",
    de: "Füge den Befehl in ein Terminal ein: Orca fragt nach deiner Freigabe, danach erscheint das Plugin in der Seitenleiste.",
  },
  copia: { it: "Copia", en: "Copy", es: "Copiar", fr: "Copier", de: "Kopieren" },
  pannelloOrca: {
    it: "il pannello nella sidebar di Orca",
    en: "the panel in Orca’s sidebar",
    es: "el panel en la barra lateral de Orca",
    fr: "le panneau dans la barre latérale d’Orca",
    de: "das Panel in Orcas Seitenleiste",
  },
  web: { it: "Web", en: "Web", es: "Web", fr: "Web", de: "Web" },
  mobile: { it: "Mobile", en: "Mobile", es: "Móvil", fr: "Mobile", de: "Mobil" },
} satisfies Record<string, Record<Lingua, string>>;

// Parole che ruotano nell'etichetta in home: la prima è il titolo vero, tutte iniziano con la stessa lettera.
export const parole: Record<Lingua, string[]> = {
  it: ["Portfolio", "Progetti", "Paolo", "Prototipi", "Percorso"],
  en: ["Portfolio", "Projects", "Paolo", "Prototypes", "Path"],
  es: ["Portafolio", "Proyectos", "Paolo", "Prototipos", "Perfil"],
  fr: ["Portfolio", "Projets", "Paolo", "Prototypes", "Parcours"],
  de: ["Portfolio", "Projekte", "Paolo", "Prototypen", "Profil"],
};

/** Lingua della pagina (dal parametro di percorso) e funzione per i testi dell'interfaccia. */
export function i18n(params: Record<string, string | undefined>) {
  const l = (lingue.includes(params.lang as Lingua) ? params.lang : "it") as Lingua;
  return { l, t: (chiave: keyof typeof ui) => ui[chiave][l] };
}
