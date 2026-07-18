import assert from "node:assert/strict";
import test from "node:test";
import { topics, vocabulary } from "../app/vocabulary.js";

test("contains 600 unique words across 30 complete topics", () => {
  assert.equal(topics.length, 30);
  assert.equal(vocabulary.length, 600);
  assert.equal(new Set(vocabulary.map((word) => word.word)).size, 600);
  for (const topic of topics) {
    assert.equal(vocabulary.filter((word) => word.topic === topic.id).length, 20, topic.name);
  }
});

test("every vocabulary entry has complete learning content", () => {
  for (const word of vocabulary) {
    assert.match(word.id, /^[a-z-]+-\d{2}$/);
    assert.ok(word.rank >= 1 && word.rank <= 600);
    assert.ok(word.word.trim());
    assert.match(word.phonetic, /^\/.+\/$/);
    assert.ok(word.senses[0].pos);
    assert.ok(word.senses[0].meaningZh);
    assert.ok(word.collocations[0].en);
    assert.ok(word.collocations[0].zh);
    assert.ok(word.exampleEn.endsWith("."));
    assert.ok(word.exampleZh.endsWith("。"));
  }
});

test("uses the planned 200/300/100 tier distribution", () => {
  assert.equal(vocabulary.filter((word) => word.tier === "foundation").length, 200);
  assert.equal(vocabulary.filter((word) => word.tier === "core").length, 300);
  assert.equal(vocabulary.filter((word) => word.tier === "stretch").length, 100);
});

