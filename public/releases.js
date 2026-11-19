(() => {
  const repo = "Monalisa-Sistemas/MonaSync-Updates";
  const api = "https://api.github.com/repos/" + repo + "/releases";
  const page = "https://github.com/" + repo + "/releases";
  const links = [...document.querySelectorAll("[data-download]")];
  const list = document.getElementById("release-list");
  const status = document.getElementById("release-status");
  const dateFormat = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
  let lastCheck = 0,
    pending,
    current;
  function fromRelease(release) {
    const tag = release.tag_name || "";
    if (!/^v?\d+\.\d+\.\d+$/.test(tag) || release.draft || release.prerelease)
      return null;
    const version = tag.replace(/^v/, "");
    const name = "MonaSync-Setup-" + version + ".exe";
    const url = page + "/download/" + tag + "/" + name;
    const asset = release.assets?.find(
      (a) =>
        a.name === name &&
        a.browser_download_url === url &&
        a.state === "uploaded" &&
        a.size > 0,
    );
    if (!asset || !Number.isFinite(Date.parse(release.published_at)))
      return null;
    return {
      tag,
      version,
      size: asset.size,
      url,
      date: release.published_at,
      body: release.body || "",
    };
  }
  async function json(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        cache: "no-cache",
      });
      if (!response.ok) throw Error("Release indisponível");
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }
  function notes(text, container) {
    const blocks = text
      .trim()
      .replace(/\r/g, "")
      .split(/\n\s*\n/);
    for (const block of blocks) {
      if (/^#\s+MonaSync\s+v?\d/i.test(block)) continue;
      if (/^[-*] /.test(block)) {
        const ul = document.createElement("ul");
        for (const line of block.split(/\n(?=[-*] )/)) {
          const li = document.createElement("li");
          li.textContent = line
            .replace(/^[-*] /, "")
            .replace(/\s*\n\s*/g, " ")
            .replaceAll("`", "");
          ul.append(li);
        }
        container.append(ul);
      } else {
        const p = document.createElement("p");
        p.textContent = block
          .replace(/^#{1,6}\s+/, "")
          .replace(/\s*\n\s*/g, " ");
        container.append(p);
      }
    }
  }
  function renderHistory(rows) {
    const details = rows.slice(0, 3).map((row, index) => {
      const panel = document.createElement("details");
      panel.open = index === 0;
      const summary = document.createElement("summary");
      const date = document.createElement("time");
      date.dateTime = row.date;
      date.textContent = dateFormat.format(new Date(row.date));
      const toggle = document.createElement("span");
      toggle.className = "release-toggle";
      toggle.setAttribute("aria-hidden", "true");
      summary.append("MonaSync " + row.version, date, toggle);
      const body = document.createElement("div");
      body.className = "release-body";
      notes(row.body, body);
      const link = document.createElement("a");
      link.href = page + "/tag/" + encodeURIComponent(row.tag);
      link.textContent = "Ver release no GitHub ↗";
      body.append(link);
      panel.append(summary, body);
      return panel;
    });
    list.replaceChildren(...details);
  }
  function displayLatest(row) {
    current = row;
    lastCheck = Date.now();
    for (const link of links) link.href = row?.url || page + "/latest";
    document
      .querySelector(".version-chip")
      .toggleAttribute("data-confirmed", Boolean(row));
    document.getElementById("kit-version").textContent = row
      ? "MonaSync " + row.version
      : "MonaSync para Windows";
    const fileSize = row
      ? (row.size / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) +
        " MB"
      : "";
    document.getElementById("kit-file").textContent = row
      ? "Windows x64 · " + fileSize
      : "Instalador oficial · x64";
    document.getElementById("version-chip").textContent = row
      ? "Versão " + row.version + " disponível"
      : "Canal estável";
    document.getElementById("download-label").textContent = row
      ? "Baixar para Windows"
      : "Abrir download oficial";
    document.getElementById("file-info").textContent = row
      ? "Instalador .exe · " + fileSize
      : "Instalador .exe";
  }
  function latest() {
    if (!pending)
      pending = json(api + "/latest")
        .then(fromRelease)
        .catch(() => null)
        .then((row) => {
          displayLatest(row);
          return row;
        })
        .finally(() => {
          pending = null;
        });
    return pending;
  }
  async function initialize() {
    const [latestRow, history] = await Promise.all([
      latest(),
      json(api + "?per_page=20").catch(() => null),
    ]);
    let rows = Array.isArray(history)
      ? history.map(fromRelease).filter(Boolean)
      : [];
    if (latestRow)
      rows = [latestRow, ...rows.filter((r) => r.tag !== latestRow.tag)];
    status.textContent = "";
    if (!history || !rows.length) {
      try {
        const saved = await json("./notes.json");
        const known = new Set(rows.map((r) => r.tag));
        rows.push(...saved.filter((r) => !known.has(r.tag)));
        status.textContent = "O histórico inclui notas da cópia local.";
      } catch {
        status.textContent = "Consulte o histórico completo no GitHub.";
      }
    }
    if (!latestRow)
      status.textContent =
        "Versão atual não confirmada. Consulte o download oficial no GitHub. " +
        status.textContent;
    renderHistory(rows);
  }
  for (const link of links)
    link.addEventListener("click", async (event) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        (current && Date.now() - lastCheck < 60000)
      )
        return;
      event.preventDefault();
      const row = await latest();
      location.assign(row?.url || page + "/latest");
    });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastCheck > 60000) initialize();
  });
  initialize();
})();
