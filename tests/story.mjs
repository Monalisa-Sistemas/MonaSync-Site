import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium, devices, expect } from "@playwright/test";

import { base, preview } from "../scripts/server.mjs";
import { once } from "node:events";


let url = process.env.MONASYNC_SITE_URL;
let server;
const timeout = 15_000;
const assertion = expect.configure({ timeout });
let browser;

before(async () => {
  if (!url) {
    server = preview().listen(0, "127.0.0.1");
    await once(server, "listening");
    url = "http://127.0.0.1:" + server.address().port + base;
  }
  browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_BROWSER_CHANNEL ?? "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
});
after(async () => {
  await browser?.close();
  server?.close();

});

async function visit({ disableWebGL = false, ...options }, check) {
  const page = await browser.newPage(options);
  page.setDefaultTimeout(timeout);
  if (disableWebGL) {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        if (type === "webgl2") return null;
        return getContext.call(this, type, ...args);
      };
    });
  }
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  try {
    const response = await page.goto(url);
    assert.ok(response?.ok(), `Site responded with HTTP ${response?.status()}`);
    await check(page);
    assert.deepEqual(errors, [], "The browser must report no unhandled errors");
  } catch (error) {
    if (errors.length) throw new AggregateError([error, ...errors], errors.join("\n"));
    throw error;
  } finally {
    await page.close();
  }
}

function navButton(page, name) {
  return page.getByRole("navigation", { name: "Capítulos" }).getByRole("button", { name, exact: true });
}

async function expectChapter(page, name, index) {
  await assertion(page.getByRole("link", { name: "Baixar para Windows" })).toBeInViewport({ ratio: 1 });
  await assertion(navButton(page, name)).toHaveAttribute("aria-current", "step");
  await page.waitForFunction(
    (target) =>
      Math.abs(window.scrollY - (document.documentElement.scrollHeight - innerHeight) * target) < 4,
    index / 5,
    { timeout },
  );
}

async function scrollToFraction(page, fraction) {
  await page.evaluate(
    (value) => window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * value),
    fraction,
  );
}

test("navega pelos capítulos, inclusive pelo botão de rever", async () => {
  await visit({ viewport: { width: 1280, height: 800 } }, async (page) => {
    await expectChapter(page, "Caixa", 0);
    await page.getByRole("button", { name: "Explorar a jornada" }).click();
    await expectChapter(page, "Pagamento", 1);
    await navButton(page, "Impressão").click();
    await expectChapter(page, "Impressão", 2);
    await navButton(page, "Envio").click();
    await expectChapter(page, "Envio", 3);
    await navButton(page, "Sincronização").click();
    await expectChapter(page, "Sincronização", 4);
    await navButton(page, "Gestão").click();
    await expectChapter(page, "Gestão", 5);
    await assertion(page.getByRole("heading", { level: 1 })).toContainText("na gestão");
    await assertion(page.locator("article p")).toContainText("R$ 48,90");
    await page.getByRole("button", { name: "Rever a jornada" }).click();
    await expectChapter(page, "Caixa", 0);
  });
});

test("renderiza em WebGL e a rolagem muda a imagem 3D dentro do mesmo capítulo", async () => {
  await visit({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 1 }, async (page) => {
    const canvas = page.locator("canvas");
    await assertion(canvas).toBeVisible();
    await assertion(page.locator(".stage picture")).toHaveCount(0);
    await assertion
      .poll(() =>
        canvas.evaluate((node) => {
          const gl = node.getContext("webgl2");
          return Boolean(gl && !gl.isContextLost() && gl.drawingBufferWidth > 0);
        }),
      )
      .toBe(true);
    await scrollToFraction(page, 2 / 5);
    await expectChapter(page, "Impressão", 2);
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    // This region excludes the HTML copy, navigation, and footer.
    const region = { x: 720, y: 150, width: 340, height: 525 };
    const atStart = await page.screenshot({ clip: region });
    await scrollToFraction(page, 2.33 / 5);
    await page.waitForFunction(
      () => parseFloat(document.documentElement.style.getPropertyValue("--progress")) > 0.46,
    );
    await assertion(navButton(page, "Impressão")).toHaveAttribute("aria-current", "step");
    await assertion
      .poll(async () => {
        const afterScroll = await page.screenshot({ clip: region });
        return afterScroll.equals(atStart);
      })
      .toBe(false);
    await scrollToFraction(page, 2 / 5);
    await expectChapter(page, "Impressão", 2);
    await assertion
      .poll(async () => (await page.screenshot({ clip: region })).equals(atStart))
      .toBe(true);
    await scrollToFraction(page, 4 / 5);
    await expectChapter(page, "Sincronização", 4);
    await assertion(page.locator("canvas")).toHaveCount(1);
  });
});

test("abre a apresentação e devolve o foco ao fechar com Escape", async () => {
  await visit({}, async (page) => {
    const trigger = page.getByRole("button", { name: "Sobre o MonaSync" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Sobre o MonaSync" });
    await assertion(dialog).toBeVisible();
    await assertion(dialog).toContainText("dados fictícios");
    await page.keyboard.press("Escape");
    await assertion(dialog).toBeHidden();
    await assertion(trigger).toBeFocused();
  });
});

test("respeita a preferência de movimento reduzido e permite mudar o modo", async () => {
  await visit({ reducedMotion: "reduce" }, async (page) => {
    const activate = page.getByRole("button", { name: "Ativar movimento" });
    await assertion(activate).toHaveAttribute("aria-pressed", "true");
    await scrollToFraction(page, 0.08);
    await page.waitForFunction(
      () => parseFloat(document.documentElement.style.getPropertyValue("--progress")) > 0.07,
    );
    await assertion(navButton(page, "Caixa")).toHaveAttribute("aria-current", "step");
    assert.equal(
      await page.evaluate(() => document.documentElement.style.getPropertyValue("--fade")),
      "0",
    );
    await navButton(page, "Envio").click();
    await expectChapter(page, "Envio", 3);
    await activate.click();
    await assertion(page.getByRole("button", { name: "Reduzir movimento" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });
});

test("mostra o Canvas, o texto e os controles na área visível em celular", async () => {
  await visit({ ...devices["iPhone 13"], reducedMotion: "reduce" }, async (page) => {
    await assertion(page.locator("canvas")).toBeInViewport({ ratio: 0.95 });
    await assertion(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
    await assertion(page.getByRole("button", { name: "Explorar a jornada" })).toBeInViewport({
      ratio: 1,
    });
    await navButton(page, "Gestão").tap();
    await expectChapter(page, "Gestão", 5);
    await assertion(page.getByRole("button", { name: "Rever a jornada" })).toBeInViewport({ ratio: 1 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      await page.evaluate(() => innerWidth),
    );
  });
});

test("mantém a jornada navegável com imagens quando WebGL está indisponível", async () => {
  await visit({ disableWebGL: true, reducedMotion: "reduce" }, async (page) => {
    const preview = page.locator(".stage picture img");
    await assertion.poll(() => preview.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
    const firstPreview = await preview.evaluate((image) => image.currentSrc);
    await assertion(page.locator("canvas")).toHaveCount(0);
    await navButton(page, "Gestão").click();
    await expectChapter(page, "Gestão", 5);
    await assertion
      .poll(() =>
        preview.evaluate(
          (image, initial) => image.complete && image.naturalWidth > 0 && image.currentSrc !== initial,
          firstPreview,
        ),
      )
      .toBe(true);
    await assertion(page.locator("canvas")).toHaveCount(0);
  });
});

test("recupera a prévia se o navegador perder o contexto da cena", async () => {
  await visit({}, async (page) => {
    const canvas = page.locator("canvas");
    await assertion(canvas).toBeVisible();
    await assertion(page.locator(".stage picture")).toHaveCount(0);
    await canvas.evaluate((node) =>
      node.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
    );
    await assertion(canvas).toHaveCount(0);
    await assertion(page.locator(".stage picture img")).toBeVisible();
    await navButton(page, "Envio").click();
    await expectChapter(page, "Envio", 3);
  });
});

test("mantém navegação e ação visíveis em telas pequenas, tablets e monitores", async () => {
  await visit({ reducedMotion: "reduce", disableWebGL: true }, async (page) => {
    for (const [width, height] of [
      [320, 480], [320, 568],
      [390, 844],
      [568, 320],
      [844, 390],
      [768, 1024],
      [1024, 768],
      [1366, 768],
      [1920, 1080],
      [2560, 1080],
      [3840, 2160],
    ]) {
      await page.setViewportSize({ width, height });
      await assertion(navButton(page, "Sincronização")).toBeInViewport({ ratio: 0.99 });
      await assertion(page.getByRole("link", { name: "Baixar para Windows" })).toBeInViewport({ ratio: 1 });
      const outside = await page.evaluate(() => {
        const buttons = [...document.querySelectorAll("header a, header button, article button, footer button")];
        const boxes = buttons.map((b) => b.getBoundingClientRect());
        return boxes.some(
          (r, i) =>
            r.width === 0 ||
            r.left < 0 ||
            r.top < 0 ||
            r.right > innerWidth + 1 ||
            r.bottom > innerHeight + 1 ||
            boxes
              .slice(i + 1)
              .some(
                (other) =>
                  r.left < other.right &&
                  r.right > other.left &&
                  r.top < other.bottom &&
                  r.bottom > other.top,
              ),
        );
      });
      assert.equal(outside, false, "Controles sobrepostos ou fora da tela em " + width + "x" + height);
    }
  });
});

test("o download inicial seleciona o instalador estável completo do canal oficial", async () => {
  await visit({ disableWebGL: true }, async (page) => {
    const channel = "https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases/download/";
    const file = "MonaSync-Setup-3.0.1.exe";
    const target = channel + "v3.0.1/" + file;
    await page.route("https://api.github.com/**", (route) => {
      const path = new URL(route.request().url()).pathname;
      const tag = path.split("/").pop();
      const json = path.endsWith("/latest")
        ? { tag_name: "print-agent-1.2.0" }
        : path.endsWith("/tags")
        ? [{ name: "v3.0.1" }, { name: "v3.0.2" }]
        : { tag_name: tag, draft: false, prerelease: false, published_at: "2026-01-01T00:00:00Z",
            assets: [{ name: tag === "v3.0.1" ? file : "delta.zip",
              browser_download_url: target, state: "uploaded", size: 1234 }] };
      return route.fulfill({ json });
    });
    await page.route("https://github.com/**", (route) => route.fulfill({ status: 204 }));
    const requested = page.waitForRequest(channel + "**");
    await page.getByRole("link", { name: "Baixar para Windows" }).click();
    assert.equal((await requested).url(), target);
    await assertion(page.getByRole("link", { name: /Consultar notas/ })).toHaveAttribute(
      "href", "./recursos.html#versoes",
    );
  });
});

test("links antigos abrem as notas locais mesmo sem acesso à API", async () => {
  await visit({ disableWebGL: true }, async (page) => {
    await page.route("https://api.github.com/**", (route) => route.abort());
    await page.goto(new URL("index.html#versoes", url).href);
    await page.waitForURL("**/recursos.html#versoes");
    await assertion(page.locator("#release-list")).not.toBeEmpty();
  });
});

const apiRoot = "https://api.github.com/repos/Monalisa-Sistemas/MonaSync-Updates";
const releaseRoot = "https://github.com/Monalisa-Sistemas/MonaSync-Updates/releases";
function releaseFixture(tag) {
  const name = "MonaSync-Setup-" + tag.replace(/^v/, "") + ".exe";
  return {
    tag_name: tag, draft: false, prerelease: false, published_at: "2026-01-01T00:00:00Z",
    assets: [{ name, browser_download_url: releaseRoot + "/download/" + tag + "/" + name,
      size: 1234, state: "uploaded" }],
  };
}

async function downloadTarget(page, navigate) {
  const requested = page.waitForRequest(releaseRoot + "/**");
  await navigate();
  return (await requested).url();
}

async function interceptDownloads(page, api) {
  await page.route("https://github.com/**", (route) => route.fulfill({ status: 204 }));
  await page.route("https://api.github.com/**", api);
}

test("download consulta latest a cada clique, inclusive após publicar outra versão", async () => {
  await visit({ disableWebGL: true }, async (page) => {
    let release = releaseFixture("v3.0.1");
    const calls = [];
    await interceptDownloads(page, (route) => {
      calls.push(route.request().url());
      return route.fulfill({ json: release });
    });
    const first = await downloadTarget(page, () => page.locator("a.download").click());
    assert.equal(first, release.assets[0].browser_download_url);
    release = releaseFixture("3.0.2");
    const retry = await downloadTarget(page, () => page.getByRole("button", { name: "Tentar novamente" }).click());
    assert.equal(retry, release.assets[0].browser_download_url);
    assert.equal(calls.length, 2);
    assert.ok(calls.every((address) => address.startsWith(apiRoot + "/releases/latest?")));
    assert.notEqual(calls[0], calls[1]);
  });
});

for (const [scenario, reply] of [
  ["limite da API", (route) => route.fulfill({ status: 403 })],
  ["rede indisponível", (route) => route.abort()],
  ["consulta sem resposta", () => {}],
  ["pré-lançamento", (route) => route.fulfill({ json: { ...releaseFixture("3.0.2"), prerelease: true } })],
  ["rascunho", (route) => route.fulfill({ json: { ...releaseFixture("3.0.2"), draft: true } })],
  ["instalador ausente", (route) => route.fulfill({ json: { ...releaseFixture("3.0.2"), assets: [] } })],
  ["link de outra versão", (route) => {
    const release = releaseFixture("3.0.2");
    release.assets[0].browser_download_url = releaseFixture("3.0.1").assets[0].browser_download_url;
    return route.fulfill({ json: release });
  }],
]) {
  test("download abre a página oficial sem escolher versão antiga em caso de " + scenario, async () => {
    await visit({ disableWebGL: true }, async (page) => {
      await interceptDownloads(page, reply);
      const target = await downloadTarget(page, () =>
        page.goto(new URL("baixar.html", url).href, { waitUntil: "commit" }),
      );
      assert.equal(target, releaseRoot + "/latest");
    });
  });
}

test("download sem JavaScript abre a versão atual no canal oficial", async () => {
  await visit({ javaScriptEnabled: false }, async (page) => {
    await interceptDownloads(page, (route) => route.abort());
    const target = await downloadTarget(page, () => page.locator("a.download").click());
    assert.equal(target, releaseRoot + "/latest");
  });
});

test("download dos três botões ignora a versão das notas mesmo após falha no canal", async () => {
  await visit({ disableWebGL: true }, async (page) => {
    const current = releaseFixture("3.0.2");
    let offline = false;
    await interceptDownloads(page, (route) => {
      const path = new URL(route.request().url()).pathname;
      if (path.endsWith("/latest"))
        return offline ? route.abort() : route.fulfill({ json: current });
      return route.fulfill({ json: path.endsWith("/tags") ? [{ name: "3.0.1" }] : releaseFixture("3.0.1") });
    });
    for (const selector of [".header-download", ".hero-actions [data-download]", ".kit-download"]) {
      await page.goto(new URL("recursos.html", url).href);
      await assertion(page.locator("#kit-version")).toHaveText("MonaSync 3.0.1");
      const target = await downloadTarget(page, () => page.locator(selector).click());
      assert.equal(target, offline ? releaseRoot + "/latest" : current.assets[0].browser_download_url);
      offline = true;
    }
  });
});
