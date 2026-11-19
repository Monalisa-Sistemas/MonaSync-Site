(() => {
  const repo = "Monalisa-Sistemas/MonaSync-Updates";
  const api = "https://api.github.com/repos/" + repo;
  const semanticTag = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
  const versionOrder = new Intl.Collator("en", { numeric: true });
  const pageSize = 100;
  const historyLength = 3;
  const page = "https://github.com/" + repo + "/releases";
  const buttons = [...document.querySelectorAll("[data-download]")];
  const list = document.getElementById("release-list");
  const status = document.getElementById("release-status");
  const dateFormat = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
  const downloadForm = document.getElementById("baixar-monasync");
  const referenceDownload = installerUrl(downloadForm.dataset.referenceTag);
  let downloadTarget = referenceDownload;
  let lastCheck = 0;
  let pending;
  let confirmedRows;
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
      release.tag_name !== tag ||
      release.draft ||
      release.prerelease
    )
      return null;
    const version = versionOf(tag);
    const url = installerUrl(tag);
    const asset = release.assets?.find(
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
        cache: "no-cache",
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

  async function resolveChannel() {
    const tags = await stableTags();
    const rows = [];
    const versions = new Set();
    // A tag may exist without a published release, or share its numeric version
    // with a prefixed tag. Only complete Windows installers enter the result.
    for (
      let offset = 0;
      offset < tags.length && rows.length < historyLength;
      offset += historyLength
    ) {
      const batch = tags.slice(offset, offset + historyLength);
      const releases = await Promise.allSettled(
        batch.map(async (tag) => {
          const response = await request(api + "/releases/tags/" + tag, true);
          return fromRelease(response.data, tag);
        }),
      );
      for (const result of releases) {
        if (rows.length === historyLength) break;
        if (result.status === "rejected") {
          if (rows.length) return { rows, partial: true };
          throw result.reason;
        }
        const row = result.value;
        if (row && !versions.has(row.version)) {
          rows.push(row);
          versions.add(row.version);
        }
      }
    }
    return { rows, partial: false };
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
      const link = document.createElement("a");
      link.href = page + "/tag/" + encodeURIComponent(row.tag);
      link.textContent = "Ver release no GitHub ↗";
      body.append(link);
      panel.append(summary, body);
      return panel;
    });
    list.replaceChildren(...details);
  }
  function display(rows, fresh) {
    const row = rows[0];
    const href = row?.url || page;
    downloadTarget = href;
    for (const button of buttons) {
      button.setAttribute(
        "aria-label",
        row
          ? "Baixar MonaSync " + row.version + " para Windows"
          : "Consultar versões do MonaSync",
      );
    }
    document
      .querySelector(".version-chip")
      .toggleAttribute("data-confirmed", Boolean(row && fresh));
    const fileSize = row
      ? (row.size / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) +
        " MB"
      : "";
    document.getElementById("kit-version").textContent = row
      ? "MonaSync " + row.version
      : "MonaSync para Windows";
    document.getElementById("kit-file").textContent = row
      ? "Windows x64 · " + fileSize
      : "Consulte o canal de distribuição";
    document.getElementById("version-chip").textContent = row
      ? fresh
        ? "Versão " + row.version + " disponível"
        : "Instalador de referência · " + row.version
      : "Canal de versões";
    document.getElementById("download-label").textContent = row
      ? "Baixar para Windows"
      : "Consultar versões";
    document.getElementById("file-info").textContent = row
      ? "Instalador .exe · " + fileSize
      : "Instalador indisponível";
    renderHistory(rows);
    return href;
  }

  async function refresh() {
    try {
      const { rows, partial } = await resolveChannel();
      confirmedRows = rows;
      status.textContent = !rows.length
        ? "O canal público está sem instalador completo estável do MonaSync."
        : partial
          ? "A consulta às versões anteriores está temporariamente indisponível."
          : "";
      return display(rows, true);
    } catch {
      status.textContent =
        "Consulta ao GitHub indisponível. Exibindo o instalador de referência da revisão do site.";
      if (confirmedRows !== undefined) {
        status.textContent = confirmedRows.length
          ? "Consulta ao GitHub indisponível. Exibindo a última versão verificada nesta sessão."
          : "Consulta ao GitHub indisponível. Na última consulta o canal estava sem instalador elegível.";
        return display(confirmedRows, false);
      }
      if (location.protocol === "file:") return referenceDownload;
      try {
        const { data } = await request("./notes.json");
        const saved = data.filter(
          (row) =>
            semanticTag.test(row.tag) &&
            row.version === versionOf(row.tag) &&
            row.url === installerUrl(row.tag) &&
            row.size > 0 &&
            Number.isFinite(Date.parse(row.date)),
        );
        if (saved.length && saved[0].url === referenceDownload)
          return display(saved, false);
      } catch {
        /* The HTML already links to the individually checked installer. */
      }
      return referenceDownload;
    } finally {
      lastCheck = Date.now();
    }
  }

  function check() {
    pending ??= refresh().finally(() => {
      pending = undefined;
    });
    return pending;
  }
  if (downloadForm.hasAttribute("data-download-page")) {
    const button = downloadForm.querySelector("button");
    async function startDownload() {
      button.disabled = true;
      status.textContent = "Consultando a versão para Windows…";
      let message;
      try {
        const { rows } = await resolveChannel();
        downloadTarget = rows[0]?.url;
        message = downloadTarget ? "Seu download está pronto." : "O canal está sem instalador completo disponível.";
      } catch {
        downloadTarget = referenceDownload;
        message = "Consulta indisponível. Usando o instalador de referência.";
      }
      button.disabled = !downloadTarget;
      status.textContent = message;
      if (downloadTarget) location.assign(downloadTarget);
    }
    downloadForm.addEventListener("submit", event => {
      event.preventDefault();
      if (downloadTarget) location.assign(downloadTarget);
    });
    window.addEventListener("load", startDownload, { once: true });
    return;
  }

  downloadForm.addEventListener("submit", async event => {
    event.preventDefault();
    const target = Date.now() - lastCheck < 60000 ? downloadTarget : await check();
    location.assign(target);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastCheck >= 60000) check();
  });
  setInterval(() => {
    if (!document.hidden && Date.now() - lastCheck >= 60000) check();
  }, 300000);
  check();
})();
