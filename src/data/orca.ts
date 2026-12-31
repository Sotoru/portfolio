// I tre plugin per Orca: una sola pagina, una sezione per plugin. Testi dai README dei repository.
import designmd from "../assets/progetti/orca-plugins/designmd-pannello.png";
import fallow from "../assets/progetti/orca-plugins/fallow-pannello.png";
import versionlens from "../assets/progetti/orca-plugins/versionlens-pannello.png";
import type { Testo } from "../i18n";

export const orca = {
  titolo: { it: "Plugin", en: "Plugins", es: "Plugins", fr: "Plugins", de: "Plugins" } as Testo,
  nome: "Orca Plugins",
  descrizione: {
    it: "Tre pannelli per Orca: design system, codice morto e dipendenze.",
    en: "Three panels for Orca: design system, dead code and dependencies.",
    es: "Tres paneles para Orca: design system, código muerto y dependencias.",
    fr: "Trois panneaux pour Orca : design system, code mort et dépendances.",
    de: "Drei Panels für Orca: Designsystem, toter Code und Abhängigkeiten.",
  } as Testo,
  panoramica: {
    titolo: { it: "L’editor, un pannello alla volta.", en: "The editor, one panel at a time.", es: "El editor, panel a panel.", fr: "L’éditeur, un panneau à la fois.", de: "Der Editor, Panel für Panel." } as Testo,
    testo: {
      it: "Plugin per Orca, l’ambiente in cui lavoro con gli agenti. Ognuno aggiunge un pannello laterale e una voce nella barra di stato, si aggiorna da solo quando cambia il workspace e può affidare la correzione a un agente.",
      en: "Plugins for Orca, the environment where I work with agents. Each one adds a sidebar panel and a status bar item, refreshes on its own when the workspace changes and can hand the fix to an agent.",
      es: "Plugins para Orca, el entorno en el que trabajo con agentes. Cada uno añade un panel lateral y un elemento en la barra de estado, se actualiza solo cuando cambia el workspace y puede encargar la corrección a un agente.",
      fr: "Des plugins pour Orca, l’environnement où je travaille avec des agents. Chacun ajoute un panneau latéral et un élément dans la barre d’état, se met à jour tout seul quand le workspace change et peut confier la correction à un agent.",
      de: "Plugins für Orca, die Umgebung, in der ich mit Agenten arbeite. Jedes fügt ein Seitenpanel und einen Eintrag in der Statusleiste hinzu, aktualisiert sich selbst, wenn sich der Workspace ändert, und kann die Korrektur einem Agenten übergeben.",
    } as Testo,
    stack: "TypeScript · Orca Plugin API · Node.js",
  },
  plugin: [
    {
      id: "designmd",
      nome: "DESIGN.md",
      repo: "https://github.com/Sotoru/orca-designmd",
      installa: "orca plugin install Sotoru/orca-designmd",
      immagine: designmd,
      titolo: { it: "Il design system, verificato.", en: "Your design system, linted.", es: "El design system, verificado.", fr: "Le design system, vérifié.", de: "Das Designsystem, geprüft." } as Testo,
      testo: {
        it: "Verifica il DESIGN.md del workspace con il linter di Google e mostra cosa descrive: colori con il loro contrasto, tipografia, spaziature e componenti. Segnala cosa è cambiato dall’ultimo commit ed esporta i token per Tailwind o DTCG.",
        en: "Lints the workspace’s DESIGN.md with Google’s linter and shows what it describes: colors with their contrast, type, spacing and components. It flags what changed since the last commit and exports the tokens to Tailwind or DTCG.",
        es: "Revisa el DESIGN.md del workspace con el linter de Google y muestra lo que describe: colores con su contraste, tipografía, espaciados y componentes. Señala qué cambió desde el último commit y exporta los tokens a Tailwind o DTCG.",
        fr: "Vérifie le DESIGN.md du workspace avec le linter de Google et montre ce qu’il décrit : couleurs et leur contraste, typographie, espacements et composants. Il signale ce qui a changé depuis le dernier commit et exporte les tokens vers Tailwind ou DTCG.",
        de: "Prüft die DESIGN.md des Workspaces mit Googles Linter und zeigt, was sie beschreibt: Farben mit ihrem Kontrast, Typografie, Abstände und Komponenten. Es markiert Änderungen seit dem letzten Commit und exportiert die Tokens für Tailwind oder DTCG.",
      } as Testo,
    },
    {
      id: "fallow",
      nome: "Fallow",
      repo: "https://github.com/Sotoru/orca-fallow",
      installa: "orca plugin install Sotoru/orca-fallow",
      immagine: fallow,
      titolo: { it: "Meno codice, stessa app.", en: "Less code, same app.", es: "Menos código, la misma app.", fr: "Moins de code, même app.", de: "Weniger Code, gleiche App." } as Testo,
      testo: {
        it: "Porta Fallow dentro Orca: file, export e dipendenze inutilizzati, duplicazioni, import circolari e funzioni troppo complesse in JavaScript e TypeScript. Le correzioni si vedono in anteprima e toccano solo file che Git può ripristinare.",
        en: "Brings Fallow into Orca: unused files, exports and dependencies, duplication, circular imports and overly complex functions in JavaScript and TypeScript. Fixes are previewed first and only touch files Git can restore.",
        es: "Lleva Fallow a Orca: archivos, exports y dependencias sin usar, duplicados, imports circulares y funciones demasiado complejas en JavaScript y TypeScript. Las correcciones se previsualizan y solo tocan archivos que Git puede restaurar.",
        fr: "Intègre Fallow à Orca : fichiers, exports et dépendances inutilisés, duplications, imports circulaires et fonctions trop complexes en JavaScript et TypeScript. Les corrections sont prévisualisées et ne touchent que des fichiers que Git peut restaurer.",
        de: "Bringt Fallow in Orca: ungenutzte Dateien, Exporte und Abhängigkeiten, Duplikate, zirkuläre Importe und zu komplexe Funktionen in JavaScript und TypeScript. Korrekturen gibt es zuerst als Vorschau, und sie ändern nur Dateien, die Git wiederherstellen kann.",
      } as Testo,
    },
    {
      id: "versionlens",
      nome: "Version Lens",
      repo: "https://github.com/Sotoru/versionlens",
      installa: "orca plugin install Sotoru/versionlens",
      immagine: versionlens,
      titolo: { it: "Aggiornamenti, prima che mordano.", en: "Updates, before they bite.", es: "Actualizaciones, antes de que muerdan.", fr: "Les mises à jour, avant qu’elles mordent.", de: "Updates, bevor sie beißen." } as Testo,
      testo: {
        it: "Mostra le versioni più recenti di ogni dipendenza in package.json, pubspec.yaml, Cargo.toml e composer.json e le aggiorna sul posto. Apre i changelog e avvisa di conflitti tra peer e vulnerabilità note.",
        en: "Shows newer versions of every dependency in package.json, pubspec.yaml, Cargo.toml and composer.json and updates them in place. It opens changelogs and warns about peer conflicts and known vulnerabilities.",
        es: "Muestra las versiones más recientes de cada dependencia en package.json, pubspec.yaml, Cargo.toml y composer.json y las actualiza en el sitio. Abre los changelogs y avisa de conflictos entre peers y vulnerabilidades conocidas.",
        fr: "Affiche les versions plus récentes de chaque dépendance dans package.json, pubspec.yaml, Cargo.toml et composer.json et les met à jour sur place. Il ouvre les changelogs et signale les conflits de peers et les vulnérabilités connues.",
        de: "Zeigt neuere Versionen jeder Abhängigkeit in package.json, pubspec.yaml, Cargo.toml und composer.json und aktualisiert sie direkt in der Datei. Es öffnet Changelogs und warnt vor Peer-Konflikten und bekannten Schwachstellen.",
      } as Testo,
    },
  ],
};
