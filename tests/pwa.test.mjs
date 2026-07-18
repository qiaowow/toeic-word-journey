import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("manifest describes an installable standalone Chinese application", async () => {
  const manifest = JSON.parse(await readFile(new URL("../public/manifest.webmanifest", import.meta.url), "utf8"));
  assert.equal(manifest.name, "TOEIC 词航");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.lang, "zh-CN");
  assert.equal(manifest.icons.length, 2);
  assert.ok(manifest.icons.every((icon) => icon.purpose.includes("maskable")));
});

test("service worker versions caches and provides an offline navigation fallback", async () => {
  const worker = await readFile(new URL("../public/sw.js", import.meta.url), "utf8");
  assert.match(worker, /toeic-word-journey-v2/);
  assert.match(worker, /request\.mode === "navigate"/);
  assert.match(worker, /caches\.match\(APP_ROOT\)/);
  assert.match(worker, /self\.registration\.scope/);
  assert.match(worker, /keys\.filter/);
});
