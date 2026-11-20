// Test delle interazioni lato client, nel browser vero: `npm test` (richiede Google Chrome installato, come `npm run shots`).
// Gira contro `astro dev`, così gli script dei componenti arrivano con le source map e la coverage torna ai file .astro.
// `npm run test:coverage` scrive anche .coverage/coverage-final.json, che .fallowrc.json passa a Fallow: va rigenerato prima di `npx fallow`.
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const radice = fileURLToPath(new URL("..", import.meta.url));
const porta = 4398;
const base = `http://localhost:${porta}`;
let server;
let browser;
const coperture = [];

before(async () => {
  server = spawn("npx", ["astro", "dev", "--port", String(porta), "--ignore-lock"], { cwd: radice, stdio: "pipe" });
  for (let i = 0; i < 100; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  browser = await chromium.launch({ channel: "chrome" });
});

after(async () => {
  await browser?.close();
  server?.kill();
  if (process.env.COPERTURA) await salvaCopertura(process.env.COPERTURA);
});

// Ogni test apre una pagina nuova: lo stato (tema salvato, scroll) non passa da un test all'altro.
const apri = async (percorso, viewport = { width: 1280, height: 900 }) => {
  const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
  // Gli Storybook esterni non servono ai test e li renderebbero lenti e instabili.
  await page.route(/storybook\.vercel\.app/, (r) => r.fulfill({ body: "<html></html>", contentType: "text/html" }));
  await page.coverage.startJSCoverage({ resetOnNavigation: false });
  await page.goto(base + percorso, { waitUntil: "networkidle" });
  page.chiudi = async () => {
    coperture.push(...(await page.coverage.stopJSCoverage()));
    await page.close();
  };
  return page;
};

describe("SelettoreTema", () => {
  test("il primo click apre il gruppo, il secondo sceglie il tema", async () => {
    const page = await apri("/");
    // Chiuso, il gruppo mostra solo la voce attiva: il primo click la apre senza cambiare tema.
    await page.locator('.selettore-tema [data-tema="sistema"]').click();
    assert.equal(await page.locator(".selettore-tema[data-aperto]").count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), undefined);

    const scuro = page.locator('.selettore-tema [data-tema="scuro"]');
    await scuro.click();
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), "scuro");
    assert.equal(await page.evaluate(() => localStorage.getItem("tema")), "scuro");
    assert.equal(await scuro.getAttribute("aria-checked"), "true");
    assert.equal(await page.locator(".selettore-tema[data-aperto]").count(), 0);
    const meta = await page.$$eval('meta[name="theme-color"]', (ms) => ms.map((m) => [m.media, m.content]));
    assert.deepEqual(meta, [["all", "#050A14"], ["all", "#050A14"]]);
    await page.chiudi();
  });

  test("tornare a sistema toglie la scelta salvata e ripristina i meta", async () => {
    const page = await apri("/");
    await page.evaluate(() => localStorage.setItem("tema", "chiaro"));
    const sistema = page.locator('.selettore-tema [data-tema="sistema"]');
    await sistema.click();
    await sistema.click();
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), undefined);
    assert.equal(await page.evaluate(() => localStorage.getItem("tema")), null);
    const meta = await page.$$eval('meta[name="theme-color"]', (ms) => ms.map((m) => [m.media, m.content]));
    assert.deepEqual(meta, [
      ["(prefers-color-scheme: light)", "#EFF2FB"],
      ["(prefers-color-scheme: dark)", "#050A14"],
    ]);
    await page.chiudi();
  });

  test("le frecce scelgono il tema vicino, con giro; Esc chiude", async () => {
    const page = await apri("/");
    await page.locator('.selettore-tema [data-tema="sistema"]').focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), "scuro");
    assert.equal(await page.locator(".selettore-tema[data-aperto]").count(), 1);
    await page.keyboard.press("ArrowRight");
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), "chiaro");
    assert.equal(await page.evaluate(() => document.activeElement.dataset.tema), "chiaro");
    await page.keyboard.press("ArrowUp");
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), "scuro");
    await page.keyboard.press("a");
    assert.equal(await page.evaluate(() => document.documentElement.dataset.tema), "scuro");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator(".selettore-tema[data-aperto]").count(), 0);
    await page.chiudi();
  });

  test("un click fuori chiude il gruppo", async () => {
    const page = await apri("/");
    await page.locator('.selettore-tema [data-tema="sistema"]').click();
    assert.equal(await page.locator(".selettore-tema[data-aperto]").count(), 1);
    await page.mouse.click(5, 800);
    assert.equal(await page.locator(".selettore-tema[data-aperto]").count(), 0);
    await page.chiudi();
  });
});

describe("Carosello", () => {
  const stato = (page) =>
    page.locator(".carosello").first().evaluate((c) => {
      const riga = c.querySelector(".riga");
      const carte = [...riga.children];
      const copia = carte[carte.length / 3].offsetLeft - carte[0].offsetLeft;
      return { scroll: riga.scrollLeft, copia, annuncio: c.querySelector(".annuncio").textContent };
    });
  // I caroselli stanno nel dialog di "Fuori dal codice", chiuso al caricamento.
  const apriDialogo = (page) => page.locator('[commandfor="dialogo-extra"]').click();
  const fermo = (page) =>
    page.waitForFunction(() => {
      const r = document.querySelector(".carosello .riga");
      const prima = r.scrollLeft;
      return new Promise((ok) => setTimeout(() => ok(r.scrollLeft === prima), 300));
    });

  test("parte dalla copia centrale e annuncia la posizione solo dopo un click", async () => {
    const page = await apri("/");
    await apriDialogo(page);
    await page.waitForFunction(() => document.querySelector(".carosello .riga").scrollLeft > 0);
    const s = await stato(page);
    assert.ok(s.copia > 0);
    assert.equal(s.scroll, s.copia);
    assert.equal(s.annuncio, "");

    await page.locator('.carosello [data-passo="1"]').first().click();
    await fermo(page);
    const dopo = await stato(page);
    assert.ok(dopo.scroll > s.scroll);
    assert.match(dopo.annuncio, /\d/);
    await page.chiudi();
  });

  test("oltre la copia centrale salta di una copia intera", async () => {
    const page = await apri("/");
    await apriDialogo(page);
    await page.waitForFunction(() => document.querySelector(".carosello .riga").scrollLeft > 0);
    const { copia } = await stato(page);
    for (const passo of ["-1", "-1", "-1"]) {
      await page.locator(`.carosello [data-passo="${passo}"]`).first().click();
      await fermo(page);
    }
    const s = await stato(page);
    assert.ok(s.scroll >= copia * 0.5 - 1 && s.scroll <= copia * 1.5 + 1, `scroll ${s.scroll} fuori dalla copia centrale (${copia})`);
    await page.chiudi();
  });
});

describe("VetrinaComponenti", () => {
  const tabs = (page) => page.locator(".vetrina [role=tab]");
  const selezionato = (page) => page.locator('.vetrina [role=tab][aria-selected="true"]').getAttribute("id");

  test("il click seleziona la tab e carica la sua story", async () => {
    const page = await apri("/pedagogicpoint");
    await page.locator(".vetrina").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector(".vetrina iframe").getAttribute("src"));
    const terza = tabs(page).nth(2);
    await terza.click();
    assert.equal(await selezionato(page), await terza.getAttribute("id"));
    assert.equal(await page.locator(".vetrina [role=tabpanel]").getAttribute("aria-labelledby"), await terza.getAttribute("id"));
    assert.equal(await page.locator(".vetrina .apri").getAttribute("href"), await terza.getAttribute("data-href"));
    const src = await terza.getAttribute("data-src");
    // L'iframe è di un'altra origine: la pagina non ne legge l'URL, Playwright sì.
    const frame = await page.locator(".vetrina iframe").elementHandle().then((h) => h.contentFrame());
    await frame.waitForURL(src);
    const altezza = await page.locator(".vetrina [role=tabpanel] > div").first().evaluate((d) => d.style.height);
    assert.equal(altezza, `${await terza.getAttribute("data-altezza")}px`);
    // Un secondo click sulla tab già scelta non ricarica nulla.
    await terza.click();
    assert.equal(await selezionato(page), await terza.getAttribute("id"));
    await page.chiudi();
  });

  test("la story scelta prima che l'iframe parta aspetta il caricamento", async () => {
    const page = await apri("/pedagogicpoint");
    const seconda = tabs(page).nth(1);
    await seconda.dispatchEvent("click");
    const iframe = await page.locator(".vetrina iframe").evaluate((f) => ({ src: f.getAttribute("src"), dataSrc: f.dataset.src }));
    assert.equal(iframe.src, null);
    assert.equal(iframe.dataSrc, await seconda.getAttribute("data-src"));
    await page.chiudi();
  });

  test("le frecce spostano solo il focus, Home e End vanno agli estremi", async () => {
    const page = await apri("/pedagogicpoint");
    const n = await tabs(page).count();
    const iniziale = await selezionato(page);
    await tabs(page).first().focus();
    const focus = () => page.evaluate(() => document.activeElement.id);

    await page.keyboard.press("ArrowDown");
    assert.equal(await focus(), await tabs(page).nth(1).getAttribute("id"));
    assert.equal(await selezionato(page), iniziale);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowUp");
    assert.equal(await focus(), await tabs(page).nth(n - 1).getAttribute("id"));
    await page.keyboard.press("Home");
    assert.equal(await focus(), await tabs(page).first().getAttribute("id"));
    await page.keyboard.press("End");
    assert.equal(await focus(), await tabs(page).nth(n - 1).getAttribute("id"));
    assert.equal(await tabs(page).nth(n - 1).getAttribute("tabindex"), "0");
    await page.keyboard.press("x");
    assert.equal(await focus(), await tabs(page).nth(n - 1).getAttribute("id"));
    await page.keyboard.press("Enter");
    assert.equal(await selezionato(page), await tabs(page).nth(n - 1).getAttribute("id"));
    await page.chiudi();
  });

  test("su mobile la tab col focus scorre dentro la lista", async () => {
    const page = await apri("/pedagogicpoint", { width: 390, height: 844 });
    await tabs(page).first().focus();
    await page.keyboard.press("End");
    const { scroll, visibile } = await page.locator(".vetrina [role=tablist]").evaluate((l) => {
      const t = document.activeElement.getBoundingClientRect();
      const r = l.getBoundingClientRect();
      return { scroll: l.scrollLeft, visibile: t.left >= r.left && t.right <= r.right };
    });
    assert.ok(scroll > 0);
    assert.ok(visibile, "la tab col focus resta fuori dalla lista");
    await page.keyboard.press("Home");
    assert.equal(await page.locator(".vetrina [role=tablist]").evaluate((l) => l.scrollLeft), 0);
    await page.chiudi();
  });
});

describe("IndiceSezioni", () => {
  const attiva = (page) => page.locator(".indice a[aria-current]").getAttribute("href");

  test("il click porta alla sezione, la segna attiva e le dà il focus", async () => {
    const page = await apri("/pedagogicpoint");
    await page.locator('.indice a[href="#componenti"]').click();
    await page.waitForFunction(() => document.activeElement?.id === "componenti");
    assert.equal(await attiva(page), "#componenti");
    assert.equal(await page.evaluate(() => location.hash), "#componenti");
    await page.chiudi();
  });

  test("lo scroll della pagina aggiorna la voce attiva", async () => {
    const page = await apri("/pedagogicpoint");
    await page.evaluate(() => document.getElementById("linguaggio").scrollIntoView());
    await page.waitForFunction(() => document.querySelector(".indice a[aria-current]")?.hash === "#linguaggio");
    await page.chiudi();
  });

  test("su mobile la voce attiva viene centrata nella riga", async () => {
    const page = await apri("/pedagogicpoint", { width: 360, height: 740 });
    await page.evaluate(() => document.getElementById("componenti").scrollIntoView());
    await page.waitForFunction(() => document.querySelector(".indice a[aria-current]")?.hash === "#componenti");
    await page.waitForFunction(() => {
      const riga = document.querySelector(".indice");
      const li = riga.querySelector("a[aria-current]").parentElement;
      return riga.scrollLeft > 0 && li.offsetLeft + li.offsetWidth - riga.scrollLeft <= riga.clientWidth;
    });
    assert.equal(await page.locator(".indice").evaluate((r) => r.closest("nav").hasAttribute("data-agganciata")), true);
    await page.chiudi();
  });
});

// Coverage in formato Istanbul (coverage-final.json) per `fallow health --coverage`.
// Gli script dei componenti arrivano da Vite con una source map inline verso il loro <script>, senza righe vuote
// e con l'indentazione cambiata: le righe si ritrovano nel file .astro per testo, nell'ordine.
// Ogni funzione conta le esecuzioni sommate su tutte le pagine aperte.
async function salvaCopertura(cartella) {
  const file = {};
  for (const voce of coperture) {
    const percorso = decodeURIComponent(new URL(voce.url).pathname);
    const mappa = voce.source?.match(/sourceMappingURL=data:application\/json;(?:charset=utf-8;)?base64,(\S+)/);
    if (percorso.startsWith("/src/") && mappa) aggiungi(file, radice + percorso.slice(1), voce, JSON.parse(Buffer.from(mappa[1], "base64").toString()));
  }
  await mkdir(cartella, { recursive: true });
  await writeFile(`${cartella}/coverage-final.json`, JSON.stringify(file));
}

function aggiungi(file, percorso, voce, mappa) {
  const riga = rigaNelFile(voce.source, mappa, righeOriginali(percorso, mappa.sourcesContent[0]));
  const cov = (file[percorso] ??= { path: percorso, statementMap: {}, s: {}, fnMap: {}, f: {}, branchMap: {}, b: {} });
  // La prima voce è il modulo intero, non una funzione.
  for (const { functionName, ranges } of voce.functions.slice(1)) {
    const [{ startOffset, endOffset, count }] = ranges;
    const da = riga(startOffset);
    const id = `${da}:${functionName}`;
    const loc = { start: { line: da, column: 0 }, end: { line: riga(endOffset - 1), column: 0 } };
    // Fallow chiama <arrow> le arrow function senza nome e le abbina per nome e riga.
    cov.fnMap[id] ??= { name: functionName || "<arrow>", decl: loc, loc };
    cov.f[id] = (cov.f[id] ?? 0) + count;
  }
}

// Da offset nel codice servito a riga nel file .astro, passando per la source map.
function rigaNelFile(codice, mappa, righe) {
  const segmenti = decodifica(mappa.mappings);
  const inizi = [0];
  for (const r of codice.split("\n")) inizi.push(inizi.at(-1) + r.length + 1);
  return (offset) => {
    const g = inizi.findLastIndex((x) => x <= offset);
    const s = segmenti[g].findLast(([col]) => col <= offset - inizi[g]) ?? segmenti[g][0];
    return righe[s[1]];
  };
}

// Riga i del sorgente dello script → riga (1-based) nel file .astro. Vite riformatta (spezza le righe lunghe,
// toglie parentesi), quindi si cerca, dopo l'ultima trovata, una riga che inizi con lo stesso testo;
// le righe che non si ritrovano restano su quella precedente.
function righeOriginali(percorso, sorgente) {
  const file = readFileSync(percorso, "utf8").split("\n").map((r) => r.trim());
  let k = file.indexOf("<script>");
  return sorgente.split("\n").map((r) => {
    const inizio = r.trim().slice(0, 20);
    const trovata = inizio.length > 2 ? file.findIndex((f, i) => i > k && i <= k + 8 && f.startsWith(inizio)) : -1;
    if (trovata > k) k = trovata;
    return k + 1;
  });
}

// Mappings della source map → per ogni riga generata, [colonna, riga originale].
function decodifica(mappings) {
  const valori = (seg) => {
    const out = [];
    let v = 0, sh = 0;
    for (const ch of seg) {
      const d = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".indexOf(ch);
      v += (d & 31) << sh;
      sh += 5;
      if (d & 32) continue;
      out.push(v & 1 ? -(v >> 1) : v >> 1);
      v = sh = 0;
    }
    return out;
  };
  let rigaOrig = 0;
  return mappings.split(";").map((riga) => {
    let col = 0;
    return riga.split(",").filter(Boolean).map((seg) => {
      const [dc, , dr = 0] = valori(seg);
      col += dc;
      rigaOrig += dr;
      return [col, rigaOrig];
    });
  });
}
