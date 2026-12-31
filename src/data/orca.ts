// I tre plugin per Orca: una sola pagina, una sezione per plugin. Le funzioni citate vengono dai README dei repository.
import designmd from "../assets/progetti/orca-plugins/designmd-pannello.png";
import fallow from "../assets/progetti/orca-plugins/fallow-pannello.png";
import versionlens from "../assets/progetti/orca-plugins/versionlens-pannello.png";
import type { Testo } from "../i18n";

export const orca = {
  titolo: { it: "Plugin", en: "Plugins", es: "Plugins", fr: "Plugins", de: "Plugins" } as Testo,
  nome: "Orca Plugins",
  descrizione: {
    it: "Tre plugin che ho scritto per Orca: design system, codice morto e dipendenze.",
    en: "Three plugins I wrote for Orca: design system, dead code and dependencies.",
    es: "Tres plugins que escribí para Orca: design system, código muerto y dependencias.",
    fr: "Trois plugins que j’ai écrits pour Orca : design system, code mort et dépendances.",
    de: "Drei Plugins, die ich für Orca geschrieben habe: Designsystem, toter Code und Abhängigkeiten.",
  } as Testo,
  panoramica: {
    titolo: { it: "Quello che mi mancava in Orca.", en: "What I was missing in Orca.", es: "Lo que me faltaba en Orca.", fr: "Ce qui me manquait dans Orca.", de: "Was mir in Orca gefehlt hat." } as Testo,
    testo: {
      it: "Orca è l’app in cui lavoro con gli agenti. Per controllare il design system, cercare codice inutilizzato o aggiornare le dipendenze dovevo uscire e usare altri strumenti, così ho scritto tre plugin che lo fanno in un pannello accanto al codice. Quando trovano qualcosa da sistemare, posso passarlo all’agente senza copiare niente.",
      en: "Orca is the app where I work with agents. To check the design system, find unused code or update dependencies I had to leave it for other tools, so I wrote three plugins that do it in a panel next to the code. When they find something to fix, I can hand it to the agent without copying anything.",
      es: "Orca es la app en la que trabajo con agentes. Para revisar el design system, buscar código sin usar o actualizar dependencias tenía que salir y usar otras herramientas, así que escribí tres plugins que lo hacen en un panel junto al código. Cuando encuentran algo que arreglar, se lo paso al agente sin copiar nada.",
      fr: "Orca est l’app où je travaille avec des agents. Pour vérifier le design system, trouver du code inutilisé ou mettre à jour les dépendances, je devais en sortir et passer par d’autres outils. J’ai donc écrit trois plugins qui le font dans un panneau à côté du code. Quand ils trouvent quelque chose à corriger, je le confie à l’agent sans rien copier.",
      de: "Orca ist die App, in der ich mit Agenten arbeite. Um das Designsystem zu prüfen, ungenutzten Code zu finden oder Abhängigkeiten zu aktualisieren, musste ich sie verlassen und andere Tools nutzen. Also habe ich drei Plugins geschrieben, die das in einem Panel neben dem Code erledigen. Finden sie etwas, übergebe ich es dem Agenten, ohne etwas zu kopieren.",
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
      titolo: { it: "Un DESIGN.md che si controlla da solo.", en: "A DESIGN.md that checks itself.", es: "Un DESIGN.md que se revisa solo.", fr: "Un DESIGN.md qui se vérifie tout seul.", de: "Eine DESIGN.md, die sich selbst prüft." } as Testo,
      testo: {
        it: "Il DESIGN.md è il file in cui descrivo colori, font e componenti di un progetto. Il plugin lo passa al linter di Google e me lo mostra in forma leggibile: i colori con il loro contrasto, la tipografia, le spaziature. Vedo cosa è cambiato dall’ultimo commit e posso esportare i token per Tailwind o in formato DTCG.",
        en: "DESIGN.md is the file where I describe a project’s colors, fonts and components. The plugin runs it through Google’s linter and shows it in a readable form: colors with their contrast, type, spacing. I can see what changed since the last commit and export the tokens to Tailwind or DTCG.",
        es: "El DESIGN.md es el archivo donde describo los colores, las fuentes y los componentes de un proyecto. El plugin lo pasa por el linter de Google y me lo muestra de forma legible: los colores con su contraste, la tipografía, los espaciados. Veo qué cambió desde el último commit y puedo exportar los tokens a Tailwind o en formato DTCG.",
        fr: "Le DESIGN.md est le fichier où je décris les couleurs, les polices et les composants d’un projet. Le plugin le passe au linter de Google et me l’affiche de façon lisible : les couleurs et leur contraste, la typographie, les espacements. Je vois ce qui a changé depuis le dernier commit et je peux exporter les tokens vers Tailwind ou au format DTCG.",
        de: "In der DESIGN.md beschreibe ich Farben, Schriften und Komponenten eines Projekts. Das Plugin prüft sie mit Googles Linter und zeigt sie lesbar an: Farben mit ihrem Kontrast, Typografie, Abstände. Ich sehe, was sich seit dem letzten Commit geändert hat, und kann die Tokens für Tailwind oder als DTCG exportieren.",
      } as Testo,
    },
    {
      id: "fallow",
      nome: "Fallow",
      repo: "https://github.com/Sotoru/orca-fallow",
      installa: "orca plugin install Sotoru/orca-fallow",
      immagine: fallow,
      titolo: { it: "Il codice che non serve più.", en: "The code nobody needs anymore.", es: "El código que ya no sirve.", fr: "Le code qui ne sert plus.", de: "Der Code, den keiner mehr braucht." } as Testo,
      testo: {
        it: "Fallow trova file, export e dipendenze che nessuno usa più, codice duplicato, import circolari e funzioni troppo complicate, in JavaScript e TypeScript. Il plugin mette tutto in un pannello di Orca. Prima di correggere mostra cosa cambierà, e tocca solo file che Git può ripristinare.",
        en: "Fallow finds files, exports and dependencies nobody uses anymore, duplicated code, circular imports and overly complicated functions in JavaScript and TypeScript. The plugin puts all of it in an Orca panel. Before fixing anything it shows what will change, and it only touches files Git can restore.",
        es: "Fallow encuentra archivos, exports y dependencias que ya nadie usa, código duplicado, imports circulares y funciones demasiado complicadas en JavaScript y TypeScript. El plugin lo reúne todo en un panel de Orca. Antes de corregir muestra qué va a cambiar, y solo toca archivos que Git puede restaurar.",
        fr: "Fallow trouve les fichiers, exports et dépendances que plus personne n’utilise, le code dupliqué, les imports circulaires et les fonctions trop compliquées en JavaScript et TypeScript. Le plugin rassemble tout dans un panneau d’Orca. Avant de corriger, il montre ce qui va changer, et il ne touche que des fichiers que Git peut restaurer.",
        de: "Fallow findet Dateien, Exporte und Abhängigkeiten, die niemand mehr nutzt, doppelten Code, zirkuläre Importe und zu komplizierte Funktionen in JavaScript und TypeScript. Das Plugin zeigt alles in einem Orca-Panel. Vor einer Korrektur zeigt es, was sich ändert, und es fasst nur Dateien an, die Git wiederherstellen kann.",
      } as Testo,
    },
    {
      id: "versionlens",
      nome: "Version Lens",
      repo: "https://github.com/Sotoru/versionlens",
      installa: "orca plugin install Sotoru/versionlens",
      immagine: versionlens,
      titolo: { it: "Quali dipendenze aggiornare.", en: "Which dependencies to update.", es: "Qué dependencias actualizar.", fr: "Quelles dépendances mettre à jour.", de: "Welche Abhängigkeiten ein Update brauchen." } as Testo,
      testo: {
        it: "Legge package.json, pubspec.yaml, Cargo.toml e composer.json e accanto a ogni dipendenza mi dice se c’è una versione più recente. La aggiorno con un clic e il prefisso ^ o ~ resta com’era. Dallo stesso pannello apro il changelog e vedo se ci sono conflitti con altri pacchetti o vulnerabilità note.",
        en: "It reads package.json, pubspec.yaml, Cargo.toml and composer.json and tells me, next to each dependency, whether a newer version is out. I update it with one click and the ^ or ~ prefix stays as it was. From the same panel I open the changelog and see any conflicts with other packages or known vulnerabilities.",
        es: "Lee package.json, pubspec.yaml, Cargo.toml y composer.json y junto a cada dependencia me dice si hay una versión más reciente. La actualizo con un clic y el prefijo ^ o ~ se queda como estaba. Desde el mismo panel abro el changelog y veo si hay conflictos con otros paquetes o vulnerabilidades conocidas.",
        fr: "Il lit package.json, pubspec.yaml, Cargo.toml et composer.json et m’indique, à côté de chaque dépendance, s’il existe une version plus récente. Je la mets à jour en un clic et le préfixe ^ ou ~ reste tel quel. Depuis le même panneau, j’ouvre le changelog et je vois les conflits avec d’autres paquets ou les vulnérabilités connues.",
        de: "Es liest package.json, pubspec.yaml, Cargo.toml und composer.json und zeigt mir neben jeder Abhängigkeit, ob es eine neuere Version gibt. Ein Klick aktualisiert sie, und das Präfix ^ oder ~ bleibt, wie es war. Im selben Panel öffne ich das Changelog und sehe Konflikte mit anderen Paketen oder bekannte Schwachstellen.",
      } as Testo,
    },
  ],
};
