import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("active mobile study keeps feedback controls inside the viewport", async () => {
  const [component, css] = await Promise.all([
    readFile(new URL("../app/VocabApp.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(component, /is-study-session/);
  assert.match(css, /\.app-shell\.is-study-session[\s\S]*height:\s*100dvh/);
  assert.match(css, /\.is-study-session \.study-shell[\s\S]*grid-template-rows:\s*auto minmax\(0, 1fr\) auto/);
  assert.match(css, /\.is-study-session \.flashcard[\s\S]*overflow-y:\s*auto/);
  assert.match(css, /\.is-study-session \.rating-grid\s*\{\s*grid-template-columns:\s*repeat\(4/);
  assert.match(css, /\.is-study-session \.bottom-nav\s*\{\s*display:\s*none/);
});
