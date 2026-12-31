const STORAGE_KEY = "biblioteca_dei_porti_android_v1";
const APP_VERSION = "1.0.0";

let games = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [...DEFAULT_GAMES];
let activePlatform = "ALL";
let searchQuery = "";

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const consoleStrip = document.getElementById("consoleStrip");
const drawerConsoles = document.getElementById("drawerConsoles");
const currentFilterLabel = document.getElementById("currentFilterLabel");
const gamesCount = document.getElementById("gamesCount");
const gamesGrid = document.getElementById("gamesGrid");

const sideDrawer = document.getElementById("sideDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const addModal = document.getElementById("addModal");
const toastEl = document.getElementById("toast");

// Применяем системный язык ко всем статическим элементам интерфейса
applyStaticTranslations();

// Инициализация фильтров консолей
function renderPlatformControls() {
  consoleStrip.innerHTML = PLATFORMS.map(plat => {
    const label = plat === "ALL" ? t("allConsoles") : plat;
    const active = activePlatform === plat ? "active" : "";
    return `<button class="chip ${active}" data-plat="${plat}">${label}</button>`;
  }).join("");

  drawerConsoles.innerHTML = PLATFORMS.map(plat => {
    const label = plat === "ALL" ? t("allPlatforms") : plat;
    const count = plat === "ALL"
      ? games.length
      : games.filter(g => g.platform === plat).length;
    const active = activePlatform === plat ? "active" : "";
    return `
      <button class="drawer-item ${active}" data-plat="${plat}">
        <span>${label}</span>
        <span style="opacity:0.6;font-size:0.8rem;">${count}</span>
      </button>
    `;
  }).join("");

  const selectEl = document.getElementById("inpPlatform");
  selectEl.innerHTML = PLATFORMS
    .filter(p => p !== "ALL")
    .map(p => `<option value="${p}">${p}</option>`)
    .join("");
}

// Отрисовка сетки игр
function renderGames() {
  const q = searchQuery.trim().toLowerCase();

  const filtered = games.filter(game => {
    const matchesPlatform = activePlatform === "ALL" || game.platform === activePlatform;
    const matchesSearch = game.title.toLowerCase().includes(q);
    return matchesPlatform && matchesSearch;
  });

  currentFilterLabel.textContent = activePlatform === "ALL"
    ? t("allPlatforms")
    : `${t("consolePrefix")}: ${activePlatform}`;
  gamesCount.textContent = t("foundCount", { n: filtered.length });

  if (filtered.length === 0) {
    gamesGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:40px 16px;color:var(--muted);">
        ${t("emptyState")}
      </div>
    `;
    return;
  }

  gamesGrid.innerHTML = filtered.map(g => `
    <article class="card">
      <div class="cover-wrap">
        <span class="badge-platform">${g.platform}</span>
        <img class="cover" src="${g.cover || 'https://placehold.co'}" alt="${g.title}" loading="lazy">
      </div>
      <div class="card-body">
        <div class="card-title">${g.title}</div>
        <div class="card-meta">${g.version || "v1.0"} • ${g.size || "—"}</div>
        <div class="card-actions">
          <a class="btn-dl" href="${g.link}" target="_blank">${t("download")}</a>
          <button class="btn-copy" onclick="copyLink('${encodeURIComponent(g.link)}')" title="${t("copyLinkTitle")}">📋</button>
          <button class="btn-del" onclick="removeGame(${g.id})" title="${t("deleteTitle")}">✕</button>
        </div>
      </div>
    </article>
  `).join("");
}

function selectPlatform(plat) {
  activePlatform = plat;
  renderPlatformControls();
  renderGames();
  closeDrawer();
}

consoleStrip.addEventListener("click", e => {
  const btn = e.target.closest("[data-plat]");
  if (btn) selectPlatform(btn.dataset.plat);
});

drawerConsoles.addEventListener("click", e => {
  const btn = e.target.closest("[data-plat]");
  if (btn) selectPlatform(btn.dataset.plat);
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  clearSearch.classList.toggle("visible", searchQuery.length > 0);
  renderGames();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearch.classList.remove("visible");
  renderGames();
});

function openDrawer() {
  sideDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
}

function closeDrawer() {
  sideDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
}

document.getElementById("openMenuBtn").addEventListener("click", openDrawer);
document.getElementById("closeMenuBtn").addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

function copyLink(encodedLink) {
  const link = decodeURIComponent(encodedLink);
  navigator.clipboard.writeText(link).then(() => {
    showToast(t("toastCopied"));
  }).catch(() => {
    showToast(t("toastCopyFail"));
  });
}

document.getElementById("openAddModalBtn").addEventListener("click", () => {
  closeDrawer();
  addModal.classList.add("open");
});

document.getElementById("cancelAddBtn").addEventListener("click", () => {
  addModal.classList.remove("open");
});

document.getElementById("saveGameBtn").addEventListener("click", () => {
  const title = document.getElementById("inpTitle").value.trim();
  const platform = document.getElementById("inpPlatform").value;
  const version = document.getElementById("inpVersion").value.trim() || "v1.0";
  const size = document.getElementById("inpSize").value.trim() || "—";
  const cover = document.getElementById("inpCover").value.trim();
  const link = document.getElementById("inpLink").value.trim();

  if (!title || !link) {
    showToast(t("toastRequired"));
    return;
  }

  games.unshift({ id: Date.now(), title, platform, version, size, cover, link });
  saveGames();
  addModal.classList.remove("open");

  ["inpTitle", "inpVersion", "inpSize", "inpCover", "inpLink"].forEach(id => {
    document.getElementById(id).value = "";
  });

  showToast(t("toastAdded"));
});

function removeGame(id) {
  games = games.filter(g => g.id !== id);
  saveGames();
  showToast(t("toastDeleted"));
}

function saveGames() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
  renderPlatformControls();
  renderGames();
}

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(games, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "BibliotecaDeiPorti_android.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast(t("toastExported"));
});

document.getElementById("importJsonInput").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (Array.isArray(parsed)) {
        games = parsed;
        saveGames();
        closeDrawer();
        showToast(t("toastImported"));
      }
    } catch {
      showToast(t("toastImportError"));
    }
  };
  reader.readAsText(file);
});

document.getElementById("checkUpdatesBtn").addEventListener("click", () => {
  showToast(t("toastUpToDate", { v: APP_VERSION }));
});

document.getElementById("exitAppBtn").addEventListener("click", () => {
  if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
    window.Capacitor.Plugins.App.exitApp();
  } else {
    window.close();
    showToast(t("toastExitHint"));
  }
});

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

renderPlatformControls();
renderGames();
