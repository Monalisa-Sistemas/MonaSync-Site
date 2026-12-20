(() => {
  const repo = "Monalisa-Sistemas/MonaSync-Updates";
  const api = "https://api.github.com/repos/" + repo;
  const semanticTag = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
  const versionOrder = new Intl.Collator("en", { numeric: true });
  const pageSize = 100;
  const historyLength = 3;
  const page = "https://github.com/" + repo + "/releases";
  const list = document.getElementById("release-list");
  const status = document.getElementById("release-status");
  const dateFormat = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
  const downloadForm = document.getElementById("baixar-monasync");
  let lastCheck = 0;
  let pending;
  let renderedHistory = "";

  function versionOf(tag) {
    return tag.replace(/^v/, "");
  }

  function installerUrl(tag) {
    return (
      page + "/download/" + tag + "/MonaSync-Setup-" + versionOf(tag) + ".exe"
    );
  }

  function fromRelease(release, tag) {
    if (
      !release ||
      typeof tag !== "string" ||
      !semanticTag.test(tag) ||
      release.tag_name !== tag ||
      release.draft !== false ||
      release.prerelease !== false ||
      !Array.isArray(release.assets)
    )
      return null;
    const version = versionOf(tag);
    const url = installerUrl(tag);
    const asset = release.assets.find(
      (asset) =>
        asset.name === "MonaSync-Setup-" + version + ".exe" &&
        asset.browser_download_url === url &&
        asset.state === "uploaded" &&
        Number.isSafeInteger(asset.size) &&
        asset.size > 0,
    );
    if (!asset || !Number.isFinite(Date.parse(release.published_at)))
      return null;
    return {
      tag,
      version,
      url,
      size: asset.size,
      date: release.published_at,
      body: release.body || "",
    };
  }

  async function request(url, allowMissing = false) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        cache: "no-store",
      });
      if (allowMissing && response.status === 404) return { data: null };
      if (!response.ok) throw Error("Canal indisponível");
      return {
        data: await response.json(),
        link: response.headers.get("Link"),
      };
    } finally {
      clearTimeout(timer);
    }
  }

  async function stableTags() {
    const tags = new Set();
    for (let number = 1; ; number++) {
      const { data, link } = await request(
        api + "/tags?per_page=" + pageSize + "&page=" + number,
      );
      if (!Array.isArray(data)) throw Error("Listagem inválida");
      for (const entry of data) {
        if (typeof entry.name === "string" && semanticTag.test(entry.name))
          tags.add(entry.name);
      }
      const hasNext = link ? /rel="next"/.test(link) : data.length === pageSize;
      if (!hasNext) break;
    }
    return [...tags].sort((a, b) =>
      versionOrder.compare(versionOf(b), versionOf(a)),
    );
  }

  async function resolveChannel(limit = historyLength) {
    const tags = await stableTags();
    const rows = [];
    const versions = new Set();
    // A tag may exist without a published release, or share its numeric version
    // with a prefixed tag. Only complete Windows installers enter the result.
    for (
      let offset = 0;
      offset < tags.length && rows.length < limit;
      offset += limit
    ) {
      const batch = tags.slice(offset, offset + limit);
      const releases = await Promise.allSettled(
        batch.map(async (tag) => {
          const response = await request(api + "/releases/tags/" + tag, true);
          return fromRelease(response.data, tag);
        }),
      );
      for (const result of releases) {
        if (rows.length === limit) break;
        if (result.status === "rejected") {
          if (rows.length) return rows;
          throw result.reason;
        }
        const row = result.value;
        if (row && !versions.has(row.version)) {
          rows.push(row);
          versions.add(row.version);
        }
      }
    }
    return rows;
  }

  function notes(text, container) {
    const distributionInfo = /github|git\.io\b|authenticode|sha[-\s]?256/i;
    const blocks = text
      .trim()
      .replace(/\r/g, "")
      .split(/\n\s*\n/);
    for (const block of blocks) {
      if (/^#\s+MonaSync\s+v?\d/i.test(block)) continue;
      if (/^[-*] /.test(block)) {
        const ul = document.createElement("ul");
        for (const line of block.split(/\n(?=[-*] )/)) {
          if (distributionInfo.test(line)) continue;
          const li = document.createElement("li");
          li.textContent = line
            .replace(/^[-*] /, "")
            .replace(/\s*\n\s*/g, " ")
            .replaceAll("`", "");
          ul.append(li);
        }
        if (ul.childElementCount) container.append(ul);
      } else {
        if (distributionInfo.test(block)) continue;
        const p = document.createElement("p");
        p.textContent = block
          .replace(/^#{1,6}\s+/, "")
          .replace(/\s*\n\s*/g, " ");
        container.append(p);
      }
    }
  }
  function renderHistory(rows) {
    const signature = JSON.stringify(rows);
    if (signature === renderedHistory) return;
    renderedHistory = signature;
    const details = rows.map((row, index) => {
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
      panel.append(summary, body);
      return panel;
    });
    list.replaceChildren(...details);
  }
  // Nunca reutilize um endereço das notas, de outra aba ou de um clique anterior.
  async function latestInstaller() {
    const { data } = await request(api + "/releases/latest?check=" + Date.now());
    if (data?.tag_name?.startsWith("print-agent-")) {
      // O agente de impressão tem seu próprio versionamento no mesmo canal.
      return (await resolveChannel(1))[0];
    }
    return fromRelease(data, data?.tag_name);
  }

  if (downloadForm.hasAttribute("data-download-page")) {
    const button = downloadForm.querySelector("button");
    async function startDownload() {
      if (button.disabled) return;
      button.disabled = true;
      status.textContent = "Consultando a versão mais recente…";
      try {
        const installer = await latestInstaller();
        if (installer) {
          status.textContent = "Download solicitado para o MonaSync " + installer.version + ".";
          location.assign(installer.url);
          return;
        }
      } catch {
        // Uma falha de rede ou limite da API não autoriza baixar outra versão.
      } finally {
        button.disabled = false;
        button.textContent = "Tentar novamente";
      }
      status.textContent = "Não foi possível confirmar o instalador. Abrindo a versão oficial no GitHub…";
      location.assign(page + "/latest");
    }
    downloadForm.addEventListener("submit", (event) => {
      event.preventDefault();
      startDownload();
    });
    startDownload();
    return;
  }

  // Os formulários de recursos.html sempre navegam para baixar.html.
  // A consulta de histórico só atualiza informações visuais.
  function display(rows) {
    const row = rows[0];
    status.textContent = row ? "" : "Não foi possível atualizar as notas de versão.";
    document.getElementById("history-label").hidden = Boolean(row);
    document.querySelector(".version-chip").toggleAttribute("data-confirmed", Boolean(row));
    const fileSize = row
      ? " · " + (row.size / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " MB"
      : "";
    document.getElementById("kit-version").textContent = row
      ? "MonaSync " + row.version
      : "MonaSync para Windows";
    document.getElementById("kit-file").textContent = "Windows x64" + fileSize;
    document.getElementById("version-chip").textContent = row
      ? "Versão " + row.version + " disponível"
      : "Notas de versão";
    document.getElementById("file-info").textContent = "Instalador .exe" + fileSize;
    if (row) renderHistory(rows);
  }

  function check() {
    pending ??= resolveChannel()
      .then(display, () => display([]))
      .finally(() => {
        pending = undefined;
        lastCheck = Date.now();
      });
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastCheck >= 60000) check();
  });
  setInterval(() => {
    if (!document.hidden && Date.now() - lastCheck >= 60000) check();
  }, 300000);
  check();
})();
