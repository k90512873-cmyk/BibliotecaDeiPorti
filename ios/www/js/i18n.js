const TRANSLATIONS = {
  en: {
    searchPlaceholder: "Search ports library...",
    clear: "Clear",
    menu: "Menu",
    closeMenu: "Close menu",
    allConsoles: "All consoles",
    allPlatforms: "All platforms",
    consolePrefix: "Console",
    foundCount: "Found: {n}",
    platformsTitle: "Platforms & Consoles",
    databaseTitle: "Database",
    addPort: "+ Add port",
    exportJson: "↓ Export database (JSON)",
    importJson: "↑ Import database (JSON)",
    checkUpdates: "Check for updates...",
    exitApp: "Exit ×",
    modalTitle: "New port in library",
    inpTitlePlaceholder: "Game title (e.g. Hollow Knight)",
    inpVersionPlaceholder: "Version (v1.0)",
    inpSizePlaceholder: "Size (2.1 GB)",
    inpCoverPlaceholder: "Cover URL or path (img/...)",
    inpLinkPlaceholder: "Magnet link, .torrent or URL",
    cancel: "Cancel",
    save: "Save",
    download: "Download",
    copyLinkTitle: "Copy link",
    deleteTitle: "Delete",
    emptyState: "Nothing found. Try another console or add a port from the menu.",
    toastCopied: "Link copied to clipboard",
    toastCopyFail: "Failed to copy link",
    toastRequired: "Enter title and link!",
    toastAdded: "Port added to library",
    toastDeleted: "Entry removed",
    toastExported: "Database exported to JSON",
    toastImported: "Database imported successfully",
    toastImportError: "Error reading JSON file",
    toastUpToDate: "Latest version installed ({v})",
    toastExitHint: "Close the tab or app to exit"
  },
  ru: {
    searchPlaceholder: "Поиск по библиотеке портов...",
    clear: "Очистить",
    menu: "Меню",
    closeMenu: "Закрыть меню",
    allConsoles: "Все консоли",
    allPlatforms: "Все платформы",
    consolePrefix: "Консоль",
    foundCount: "Найдено: {n}",
    platformsTitle: "Платформы и консоли",
    databaseTitle: "Управление базой",
    addPort: "+ Добавить порт",
    exportJson: "↓ Экспорт базы (JSON)",
    importJson: "↑ Импорт базы (JSON)",
    checkUpdates: "Проверить на обновления...",
    exitApp: "Выйти ×",
    modalTitle: "Новый порт в библиотеку",
    inpTitlePlaceholder: "Название игры (например: Hollow Knight)",
    inpVersionPlaceholder: "Версия (v1.0)",
    inpSizePlaceholder: "Размер (2.1 ГБ)",
    inpCoverPlaceholder: "Ссылка на обложку (URL или img/...)",
    inpLinkPlaceholder: "Magnet-ссылка, .torrent или URL",
    cancel: "Отмена",
    save: "Сохранить",
    download: "Скачать",
    copyLinkTitle: "Копировать ссылку",
    deleteTitle: "Удалить",
    emptyState: "Ничего не найдено. Попробуй выбрать другую консоль или добавь порт через меню.",
    toastCopied: "Ссылка скопирована в буфер",
    toastCopyFail: "Не удалось скопировать",
    toastRequired: "Укажи название и ссылку!",
    toastAdded: "Порт добавлен в библиотеку",
    toastDeleted: "Запись удалена",
    toastExported: "База выгружена в JSON",
    toastImported: "База успешно импортирована",
    toastImportError: "Ошибка чтения JSON-файла",
    toastUpToDate: "Установлена актуальная версия ({v})",
    toastExitHint: "Для выхода закройте вкладку или приложение"
  },
  uk: {
    searchPlaceholder: "Пошук по бібліотеці портів...",
    clear: "Очистити",
    menu: "Меню",
    closeMenu: "Закрити меню",
    allConsoles: "Усі консолі",
    allPlatforms: "Усі платформи",
    consolePrefix: "Консоль",
    foundCount: "Знайдено: {n}",
    platformsTitle: "Платформи та консолі",
    databaseTitle: "Керування базою",
    addPort: "+ Додати порт",
    exportJson: "↓ Експорт бази (JSON)",
    importJson: "↑ Імпорт бази (JSON)",
    checkUpdates: "Перевірити оновлення...",
    exitApp: "Вийти ×",
    modalTitle: "Новий порт до бібліотеки",
    inpTitlePlaceholder: "Назва гри (наприклад: Hollow Knight)",
    inpVersionPlaceholder: "Версія (v1.0)",
    inpSizePlaceholder: "Розмір (2.1 ГБ)",
    inpCoverPlaceholder: "Посилання на обкладинку (URL або img/...)",
    inpLinkPlaceholder: "Magnet-посилання, .torrent або URL",
    cancel: "Скасувати",
    save: "Зберегти",
    download: "Завантажити",
    copyLinkTitle: "Копіювати посилання",
    deleteTitle: "Видалити",
    emptyState: "Нічого не знайдено. Спробуй іншу консоль або додай порт через меню.",
    toastCopied: "Посилання скопійовано",
    toastCopyFail: "Не вдалося скопіювати",
    toastRequired: "Вкажи назву та посилання!",
    toastAdded: "Порт додано до бібліотеки",
    toastDeleted: "Запис видалено",
    toastExported: "Базу експортовано у JSON",
    toastImported: "Базу успішно імпортовано",
    toastImportError: "Помилка читання JSON-файлу",
    toastUpToDate: "Встановлено актуальну версію ({v})",
    toastExitHint: "Для виходу закрийте вкладку або додаток"
  },
  it: {
    searchPlaceholder: "Cerca nella libreria dei port...",
    clear: "Cancella",
    menu: "Menu",
    closeMenu: "Chiudi menu",
    allConsoles: "Tutte le console",
    allPlatforms: "Tutte le piattaforme",
    consolePrefix: "Console",
    foundCount: "Trovati: {n}",
    platformsTitle: "Piattaforme e Console",
    databaseTitle: "Database",
    addPort: "+ Aggiungi port",
    exportJson: "↓ Esporta database (JSON)",
    importJson: "↑ Importa database (JSON)",
    checkUpdates: "Controlla aggiornamenti...",
    exitApp: "Esci ×",
    modalTitle: "Nuovo port nella libreria",
    inpTitlePlaceholder: "Titolo del gioco (es. Hollow Knight)",
    inpVersionPlaceholder: "Versione (v1.0)",
    inpSizePlaceholder: "Dimensione (2.1 GB)",
    inpCoverPlaceholder: "URL copertina o percorso (img/...)",
    inpLinkPlaceholder: "Link magnet, .torrent o URL",
    cancel: "Annulla",
    save: "Salva",
    download: "Scarica",
    copyLinkTitle: "Copia link",
    deleteTitle: "Elimina",
    emptyState: "Nessun risultato. Prova un'altra console o aggiungi un port dal menu.",
    toastCopied: "Link copiato negli appunti",
    toastCopyFail: "Impossibile copiare il link",
    toastRequired: "Inserisci titolo e link!",
    toastAdded: "Port aggiunto alla libreria",
    toastDeleted: "Voce eliminata",
    toastExported: "Database esportato in JSON",
    toastImported: "Database importato con successo",
    toastImportError: "Errore durante la lettura del JSON",
    toastUpToDate: "Versione più recente installata ({v})",
    toastExitHint: "Chiudi la scheda o l'app per uscire"
  },
  es: {
    searchPlaceholder: "Buscar en la biblioteca de ports...",
    clear: "Limpiar",
    menu: "Menú",
    closeMenu: "Cerrar menú",
    allConsoles: "Todas las consolas",
    allPlatforms: "Todas las plataformas",
    consolePrefix: "Consola",
    foundCount: "Encontrados: {n}",
    platformsTitle: "Plataformas y Consolas",
    databaseTitle: "Base de datos",
    addPort: "+ Añadir port",
    exportJson: "↓ Exportar base (JSON)",
    importJson: "↑ Importar base (JSON)",
    checkUpdates: "Buscar actualizaciones...",
    exitApp: "Salir ×",
    modalTitle: "Nuevo port en la biblioteca",
    inpTitlePlaceholder: "Título del juego (ej. Hollow Knight)",
    inpVersionPlaceholder: "Versión (v1.0)",
    inpSizePlaceholder: "Tamaño (2.1 GB)",
    inpCoverPlaceholder: "URL de portada o ruta (img/...)",
    inpLinkPlaceholder: "Enlace magnet, .torrent o URL",
    cancel: "Cancelar",
    save: "Guardar",
    download: "Descargar",
    copyLinkTitle: "Copiar enlace",
    deleteTitle: "Eliminar",
    emptyState: "No se encontró nada. Prueba otra consola o añade un port desde el menú.",
    toastCopied: "Enlace copiado al portapapeles",
    toastCopyFail: "No se pudo copiar el enlace",
    toastRequired: "¡Introduce título y enlace!",
    toastAdded: "Port añadido a la biblioteca",
    toastDeleted: "Entrada eliminada",
    toastExported: "Base de datos exportada a JSON",
    toastImported: "Base de datos importada",
    toastImportError: "Error al leer el archivo JSON",
    toastUpToDate: "Tienes la última versión ({v})",
    toastExitHint: "Cierra la pestaña o la app para salir"
  }
};

// Автоматическое определение системного языка телефона
function detectSystemLanguage() {
  const rawLang = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  const shortCode = rawLang.toLowerCase().split("-")[0];
  return TRANSLATIONS[shortCode] ? shortCode : "en";
}

const CURRENT_LANG = detectSystemLanguage();
document.documentElement.lang = CURRENT_LANG;

// Функция получения перевода с подстановкой параметров ({n}, {v})
function t(key, vars = {}) {
  const dict = TRANSLATIONS[CURRENT_LANG] || TRANSLATIONS.en;
  let text = dict[key] || TRANSLATIONS.en[key] || key;
  for (const [k, val] of Object.entries(vars)) {
    text = text.replace(`{${k}}`, val);
  }
  return text;
}

// Перевод всех статических элементов в HTML
function applyStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
}
