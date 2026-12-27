// Hier stehen alle Projekte des Hubs. Reihenfolge = Reihenfolge auf der Seite.
//   name      Anzeigename
//   text      ein kurzer Satz
//   link      wohin ein Klick führt, knopf = Beschriftung dazu
//   repo      Name des GitHub-Repos (optional, ergibt den Code-Link)
//   bild      Bild im Ordner bilder/, bildtext = Beschreibung für Screenreader
//   farbe, schrift   Fläche und Textfarbe unter dem Bild
//   art       Schriftklasse aus style.css (optional)
//   logo      Bild statt Schriftzug (optional)
//   hinweis   kleine Zusatzzeile (optional)
const GITHUB = 'ChromeFragsSMP';

const PROJEKTE = [
  {
    name: 'Space Tycoon', repo: 'SpaceTycoon', art: 'space',
    text: 'Raketen aus Einzelteilen bauen, auf Mond und Mars landen, Basen errichten und heil zurückkommen.',
    link: 'https://chromefragssmp.github.io/SpaceTycoon/', knopf: 'Spielen',
    bild: 'space.jpg', bildtext: 'Rakete und Astronaut mit Flagge auf dem Mond',
    farbe: '#17635d', schrift: '#ffffff'
  },
  {
    name: 'Nougat', repo: 'nougat', logo: 'nougat-schriftzug.png',
    text: 'Minecraft-Mod mit Engeln auf Himmelsinseln, Dönerläden im Dorf und einem Baron ganz unten in der Mine.',
    link: 'https://chromefragssmp.github.io/nougat/', knopf: 'Zur Mod',
    bild: 'nougat.jpg', bildtext: 'Schwebende Inseln mit Tempeln und Kirschbäumen',
    farbe: '#2f55a4', schrift: '#ffffff'
  },
  {
    name: 'Wingbert', repo: 'wingbert', art: 'wingbert',
    text: 'Eine Ente im Imbisswagen füttern, baden und kraulen. Der Waschbär wohnt auch da.',
    link: 'https://chromefragssmp.github.io/wingbert/', knopf: 'Spielen',
    bild: 'wingbert.jpg', bildtext: 'Die Ente Wingbert mit Mütze und Schal im Imbisswagen',
    farbe: '#2b1a3f', schrift: '#ffffff'
  },
  {
    name: 'Spezi Tycoon', repo: 'SpeziTycoon', art: 'spezi',
    text: 'Vom Klapptisch bis zum Werk auf dem Mond: abfüllen, verkaufen, Konkurrenz schlucken.',
    link: 'https://chromefragssmp.github.io/SpeziTycoon/', knopf: 'Spielen',
    bild: 'spezi.jpg', bildtext: 'Kleines Getränkewerk mit großer Flasche zwischen Straße und Bahngleis',
    farbe: '#f7941d', schrift: '#3a1510'
  },
  {
    name: 'Royal Vegas 3D', art: 'vegas',
    text: 'Casino in 3D mit Spielgeld: Roulette, Blackjack, Poker und mehr. Wer pleite ist, landet auf der Straße.',
    link: 'https://claude.ai/artifact/DVK9AbgZauhKU7XimprhGG', knopf: 'Spielen',
    hinweis: 'Privat, öffnet nur für den Besitzer',
    bild: 'vegas.svg', bildtext: 'Roulettekessel und Spielchips auf grünblauem Tisch',
    farbe: '#7a0e20', schrift: '#f8eedb'
  }
];
