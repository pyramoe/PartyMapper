import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, realpath, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { once } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';

const browser = [
  process.env.PARTYMAPPER_BROWSER,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!browser) throw Error("Set PARTYMAPPER_BROWSER to a Chromium browser executable path.");
const scripts = new Map(await Promise.all(["parties.js", "state.js", "logo-style.js", "svg-sanitize.js"].map(async (name) => ["/" + name, await readFile(new URL("../web/" + name, import.meta.url))])));
const html = `<!doctype html>
<meta charset="utf-8">
<main></main>
<output>Waiting</output>
<script type="module">
import { createPartyPanel, sanitizeLogo } from "/parties.js";
const mount = document.querySelector("main");
const output = document.querySelector("output");
const findButton = (text) => [...mount.querySelectorAll("button")].find((item) => item.textContent === text);
const name = (id) => mount.querySelector('[data-party-choice="' + id + '"]');
const search = (value) => {
  const box = mount.querySelector('input[type="search"]');
  box.value = value;
  box.dispatchEvent(new Event('input'));
};
function verify(check, problem) {
  if (!check) throw Error(problem);
}
const pce = { id: "pce", country: "ES", nativeName: "Partido Comunista de España", status: "active", ideologies: ["Communism"] };
const cup = { id: "cup", country: "ES", regions: ["ES-CT"], nativeName: "Candidatura d’Unitat Popular", abbreviation: "CUP", status: "active", ideologies: ["Socialism"] };
const defunct = { id: "old", country: "ES", nativeName: "Former Party", status: "dissolved" };
const established = { id: "established", country: "ES", nativeName: "Another Party", status: "active" };
let state = { territory: { id: "ES", name: "Spain", country: "ES" }, parties: [pce, cup, defunct, established], favorites: [], selectedId: null, database: false };
let saved;
const show = () => panel.render(state);
const actions = {
  select(id) { state.selectedId = id; show(); },
  clear() { state.selectedId = null; show(); },
  favorite(id) { state.favorites = [id]; show(); },
  upsert(party) { saved = party; state.parties.push(party); show(); },
  archive(id) { const party = state.parties.find((row) => row.id === id); party.status = "inactive"; party.archived = true; show(); },
  restore(id) { const party = state.parties.find((row) => row.id === id); party.status = "active"; party.archived = false; show(); },
  closeDatabase() { state.database = false; show(); },
};
const panel = createPartyPanel(mount, actions);
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
try {
  show();
  verify(name("pce") && !name("cup") && !name("old"), "National eligibility failed");
  search("espana");
  verify(name("pce") && !name("established"), "Native-language filter failed");
  const box = mount.querySelector('input[type="search"]');
  box.focus();
  box.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
  verify(document.activeElement === name("pce"), "Keyboard navigation failed");
  name("pce").click();
  verify(name("pce").getAttribute("aria-pressed") === "true", "Selection state failed");
  state.territory = { id: "ES-CT", name: "Catalonia", country: "ES" };
  state.inheritedId = "pce";
  state.selectedId = null;
  show();
  verify(name("cup") && mount.textContent.includes("Inherited selection"), "Regional eligibility or inheritance display failed");
  findButton("Communist & socialist").click();
  verify(!name("established") && name("cup"), "Dedicated left filter failed");

  findButton("Add party").click();
  const nativeName = mount.querySelector('[name="nativeName"]');
  nativeName.value = "Partit de prova";
  const logo = new File(['<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)<' + '/script><rect width="8" height="8" onload="alert(1)" style="fill:red;stroke:url(https://example.test/x)"/><use href="https://example.test/test.svg#shape"/></svg>'], "mark.svg", { type: "image/svg+xml" });
  const control = mount.querySelector('input[type="file"]');
  const transfer = new DataTransfer();
  transfer.items.add(logo);
  control.files = transfer.files;
  control.dispatchEvent(new Event("change"));
  for (let i = 0; i < 10 && control.disabled; i++) await settle();
  verify(!control.disabled, "Logo processing did not finish");
  mount.querySelector("form").requestSubmit();
  await settle();
  verify(saved?.nativeName === "Partit de prova" && saved.country === "ES" && saved.regions[0] === "ES-CT", "Custom save failed");
  verify(saved.color === null, "Unknown primary color was overwritten");
  const logoSource = decodeURIComponent(saved.logo.split(",")[1]);
  verify(logoSource.includes('fill="red"') && !/script|onload/.test(logoSource) && !logoSource.includes("example.test"), "Logo SVG sanitization failed");
  verify(sanitizeLogo(saved.logo).includes("%3Crect"), "Sanitized SVG cannot be imported");

  state.database = true;
  show();
  name(saved.id).click();
  findButton("Archive…").click();
  findButton("Archive party").click();
  await settle();
  const activity = mount.querySelector('[name="active"]');
  activity.value = "archived";
  activity.dispatchEvent(new Event("change"));
  verify(name(saved.id) && !name("pce"), "Archive filter failed");
  name(saved.id).click();
  findButton("Restore party").click();
  await settle();
  verify(saved.status === "active" && !saved.archived && !name(saved.id), "Restore failed");
  output.textContent = "Party panel passed";
} catch (error) {
  output.textContent = "Party panel failed: " + error.stack;
}
</script>`;

const server = createServer((request, response) => {
  if (scripts.has(request.url)) {
    response.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
    response.end(scripts.get(request.url));
    return;
  }
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(html);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const parent = await realpath(tmpdir());
const profile = await mkdtemp(join(parent, "partymapper-party-browser-"));
let socket;
let child;
try {
  const scriptUrl = "http://127.0.0.1:" + server.address().port;
  child = spawn(browser, [
    "--headless", "--disable-gpu", "--no-first-run", "--disable-extensions",
    "--disable-background-networking", "--disable-component-update", "--remote-debugging-port=0",
    ...(process.env.PARTYMAPPER_TEST_NO_SANDBOX === "1" ? ["--no-sandbox"] : []),
    "--user-data-dir=" + profile, "about:blank",
  ], { windowsHide: true, stdio: "ignore" });
  async function eventually(check) {
    const deadline = Date.now() + 12000;
    let problem;
    while (Date.now() < deadline) {
      try {
        const value = await check();
        if (value) return value;
      } catch (error) {
        problem = error;
      }
      await sleep(100);
    }
    throw new Error("Timed out waiting for the browser test", { cause: problem });
  }
  const port = await eventually(async () => (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split(/\r?\n/)[0]);
  const pages = await (await fetch("http://127.0.0.1:" + port + "/json/list")).json();
  socket = new WebSocket(pages.find((page) => page.type === "page").webSocketDebuggerUrl);
  await once(socket, "open");
  let nextId = 0;
  const pending = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(Error(message.error.message));
    else request.resolve(message.result);
  });
  const call = (method, params) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
  await call("Page.navigate", { url: scriptUrl });
  const output = await eventually(async () => {
    const result = await call("Runtime.evaluate", { expression: "document.querySelector('output')?.textContent", returnByValue: true });
    const text = result.result.value;
    return /^Party panel /.test(text ?? "") ? text : null;
  });
  assert.equal(output, "Party panel passed");
  console.log(output);
} finally {
  socket?.close();
  if (child) {
    child.kill();

  }
  server.close();
  const resolvedProfile = await realpath(profile);
  if (dirname(resolvedProfile) === parent) await rm(resolvedProfile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }).catch(() => {});
}

