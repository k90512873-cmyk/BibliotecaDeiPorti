// Список всех поддерживаемых платформ и консолей для Android-версии
const PLATFORMS = [
  "ALL",
  "Android",
  "Switch",
  "PS Vita",
  "PSP",
  "3DS",
  "NDS",
  "GBA",
  "Wii",
  "Wii U",
  "GameCube",
  "N64",
  "PS1",
  "PS2",
  "Dreamcast"
];

// Стартовая база портов и homebrew (примеры для проверки)
const DEFAULT_GAMES = [
  {
    id: 1,
    title: "OpenLara (Tomb Raider Engine)",
    platform: "Android",
    version: "v1.0",
    size: "18 MB",
    cover: "https://placehold.co",
    link: "https://github.com"
  },
  {
    id: 2,
    title: "Ship of Harkinian (Zelda OoT)",
    platform: "Switch",
    version: "v8.0.5",
    size: "45 MB",
    cover: "https://placehold.co",
    link: "magnet:?xt=urn:btih:EXAMPLE_HASH_1"
  },
  {
    id: 3,
    title: "DevilutionX (Diablo 1 Port)",
    platform: "PS Vita",
    version: "v1.5.2",
    size: "24 MB",
    cover: "https://placehold.co",
    link: "magnet:?xt=urn:btih:EXAMPLE_HASH_2"
  }
];
