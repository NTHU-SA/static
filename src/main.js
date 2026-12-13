import manifest from "./generated-manifest.json";
import "./styles.css";

const files = manifest.files;
const folders = buildFolders(files);
const folderSet = new Set(folders.map((folder) => folder.path));

const elements = {
  fileCount: document.querySelector("#file-count"),
  folderCount: document.querySelector("#folder-count"),
  sidebarCount: document.querySelector("#sidebar-count"),
  folderTree: document.querySelector("#folder-tree"),
  breadcrumbs: document.querySelector("#breadcrumbs"),
  fileList: document.querySelector("#file-list"),
  resultCount: document.querySelector("#result-count"),
  search: document.querySelector("#resource-search"),
  clearSearch: document.querySelector("#clear-search"),
  year: document.querySelector("#copyright-year"),
};

const state = {
  path: readPath(),
  query: "",
};

function buildFolders(fileList) {
  const folderPaths = new Set();

  for (const file of fileList) {
    const segments = file.folder.split("/").filter(Boolean);
    let current = "";

    for (const segment of segments) {
      current = current ? `${current}/${segment}` : segment;
      folderPaths.add(current);
    }
  }

  return [...folderPaths]
    .map((path) => {
      const prefix = `${path}/`;
      return {
        path,
        name: path.split("/").at(-1),
        count: fileList.filter(
          (file) => file.folder === path || file.folder.startsWith(prefix),
        ).length,
      };
    })
    .sort((a, b) => a.path.localeCompare(b.path, "zh-Hant"));
}

function readPath() {
  let hash = "";

  try {
    hash = decodeURIComponent(window.location.hash.slice(1));
  } catch (error) {
    if (!(error instanceof URIError)) throw error;
    return "";
  }

  const normalized = hash.replace(/^\/|\/$/g, "");
  return normalized;
}

function icon(name, className = "icon") {
  return `<svg class="${className}" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileKind(extension) {
  if (["png", "jpg", "jpeg", "gif", "webp", "svg", "avif"].includes(extension)) {
    return { label: "圖片", icon: "image" };
  }

  if (["pdf"].includes(extension)) return { label: "PDF", icon: "file" };
  if (["zip", "rar", "7z", "tar", "gz"].includes(extension)) {
    return { label: "壓縮檔", icon: "file" };
  }
  if (["txt", "md", "csv", "json", "yaml", "yml"].includes(extension)) {
    return { label: extension.toUpperCase(), icon: "file" };
  }

  return {
    label: extension ? extension.toUpperCase() : "檔案",
    icon: "file",
  };
}

function getImmediateChildren(path, query = "") {
  if (query) {
    const normalizedQuery = query.trim().toLocaleLowerCase("zh-Hant");
    const matchingFiles = files.filter((file) =>
      `${file.name} ${file.path}`.toLocaleLowerCase("zh-Hant").includes(normalizedQuery),
    );

    return { childFolders: [], childFiles: matchingFiles };
  }

  const pathPrefix = path ? `${path}/` : "";
  const childFolderPaths = new Set();

  for (const folder of folders) {
    if (!folder.path.startsWith(pathPrefix)) continue;
    const remaining = folder.path.slice(pathPrefix.length);
    if (!remaining || remaining.includes("/")) continue;
    childFolderPaths.add(folder.path);
  }

  return {
    childFolders: folders.filter((folder) => childFolderPaths.has(folder.path)),
    childFiles: files.filter((file) => file.folder === path),
  };
}

function navigateTo(path) {
  state.path = path;
  state.query = "";
  elements.search.value = "";
  window.location.hash = path ? encodeURIComponent(path).replaceAll("%2F", "/") : "";
  render();
}

function renderTree() {
  const visibleFolders = folders.filter((folder) => {
    if (!folder.path.includes("/")) return true;
    return (
      state.path === folder.path ||
      state.path.startsWith(`${folder.path}/`) ||
      folder.path.startsWith(`${state.path}/`) && folder.path.slice(state.path.length + 1).split("/").length === 1
    );
  });

  elements.folderTree.innerHTML = `
    <button class="tree-item ${state.path === "" ? "is-active" : ""}" type="button" data-path="">
      ${icon("grid")}
      <span>全部資源</span>
      <span class="tree-count">${files.length}</span>
    </button>
    ${visibleFolders
      .map((folder) => {
        const depth = folder.path.split("/").length - 1;
        const isActive =
          state.path === folder.path || state.path.startsWith(`${folder.path}/`);
        return `
          <button
            class="tree-item ${isActive ? "is-active" : ""}"
            type="button"
            data-path="${escapeHtml(folder.path)}"
            style="--tree-depth: ${Math.min(depth, 3)}"
            ${state.path === folder.path ? 'aria-current="page"' : ""}
          >
            ${icon("folder")}
            <span>${escapeHtml(folder.name)}</span>
            <span class="tree-count">${folder.count}</span>
          </button>
        `;
      })
      .join("")}
  `;
}

function renderBreadcrumbs() {
  const parts = state.path.split("/").filter(Boolean);
  let current = "";

  elements.breadcrumbs.innerHTML = `
    <button type="button" data-path="" ${parts.length === 0 ? 'aria-current="page"' : ""}>全部資源</button>
    ${parts
      .map((part) => {
        current = current ? `${current}/${part}` : part;
        const isLast = current === state.path;
        return `
          ${icon("chevron-right", "breadcrumb-divider")}
          <button type="button" data-path="${escapeHtml(current)}" ${isLast ? 'aria-current="page"' : ""}>
            ${escapeHtml(part)}
          </button>
        `;
      })
      .join("")}
  `;
}

function folderRow(folder) {
  return `
    <div class="file-row folder-row">
      <button class="file-name folder-link" type="button" data-path="${escapeHtml(folder.path)}">
        <span class="file-icon folder-icon">${icon("folder")}</span>
        <span>
          <strong>${escapeHtml(folder.name)}</strong>
          <small>${folder.count} 個檔案</small>
        </span>
      </button>
      <span class="file-type">資料夾</span>
      <span class="file-size">—</span>
      <button class="icon-action open-folder" type="button" data-path="${escapeHtml(folder.path)}" aria-label="開啟 ${escapeHtml(folder.name)} 資料夾">
        ${icon("chevron-right")}
      </button>
    </div>
  `;
}

function fileRow(file) {
  const kind = fileKind(file.extension);
  const locationText = state.query
    ? `<small>${escapeHtml(file.folder || "根目錄")}</small>`
    : "";

  return `
    <div class="file-row">
      <a class="file-name" href="${file.url}" target="_blank" rel="noreferrer">
        <span class="file-icon">${icon(kind.icon)}</span>
        <span>
          <strong>${escapeHtml(file.name)}</strong>
          ${locationText}
        </span>
      </a>
      <span class="file-type">${escapeHtml(kind.label)}</span>
      <span class="file-size">${formatSize(file.size)}</span>
      <span class="file-actions">
        <a class="icon-action" href="${file.url}" target="_blank" rel="noreferrer" aria-label="在新分頁開啟 ${escapeHtml(file.name)}">
          ${icon("external")}
        </a>
        <a class="icon-action" href="${file.url}" download aria-label="下載 ${escapeHtml(file.name)}">
          ${icon("download")}
        </a>
      </span>
    </div>
  `;
}

function renderList() {
  const { childFolders, childFiles } = getImmediateChildren(state.path, state.query);
  const total = childFolders.length + childFiles.length;
  const queryMode = Boolean(state.query);

  elements.resultCount.textContent = queryMode
    ? `找到 ${total} 個結果`
    : `${childFolders.length} 個資料夾 · ${childFiles.length} 個檔案`;

  if (total === 0) {
    elements.fileList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">${icon(queryMode ? "search" : "folder")}</span>
        <h3>${queryMode ? "找不到相符的檔案" : "這個資料夾目前沒有檔案"}</h3>
        <p>${queryMode ? "試試較短的關鍵字，或清除搜尋回到目前資料夾。" : "公開檔案加入這個目錄後，會在下次部署時顯示。"}</p>
        ${queryMode ? '<button class="secondary-button" type="button" data-clear-search>清除搜尋</button>' : ""}
      </div>
    `;
    return;
  }

  elements.fileList.innerHTML = [
    ...childFolders.map(folderRow),
    ...childFiles.map(fileRow),
  ].join("");
}

function render() {
  if (state.path && !folderSet.has(state.path)) {
    state.path = "";
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }

  elements.fileCount.textContent = files.length.toLocaleString("zh-Hant");
  elements.folderCount.textContent = folders.length.toLocaleString("zh-Hant");
  elements.sidebarCount.textContent = folders.length.toLocaleString("zh-Hant");
  elements.clearSearch.hidden = !state.query;
  renderTree();
  renderBreadcrumbs();
  renderList();
}

document.addEventListener("click", (event) => {
  const pathControl = event.target.closest("[data-path]");
  if (pathControl) {
    navigateTo(pathControl.dataset.path);
    document.querySelector("#browser-title").scrollIntoView({ block: "nearest" });
    return;
  }

  if (event.target.closest("[data-clear-search]")) {
    state.query = "";
    elements.search.value = "";
    elements.search.focus();
    render();
  }
});

elements.search.addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  render();
});

elements.clearSearch.addEventListener("click", () => {
  state.query = "";
  elements.search.value = "";
  elements.search.focus();
  render();
});

window.addEventListener("hashchange", () => {
  state.path = readPath();
  render();
});

elements.year.textContent = new Date().getFullYear();
render();

