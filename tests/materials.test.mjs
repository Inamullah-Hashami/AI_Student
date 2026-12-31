import test from "node:test";
import assert from "node:assert/strict";

const values = new Map();
globalThis.window = {
  localStorage: {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  },
  dispatchEvent: () => true,
};

const { deleteMaterial, getMaterials, saveMaterial } = await import("../src/lib/materials.ts");

test("saved materials round-trip and can be deleted", () => {
  values.clear();
  const item = { id: "notes-1", type: "notes", title: "Mitosis", createdAt: "2026-01-01T00:00:00.000Z", result: { title: "Mitosis" }, input: {} };
  saveMaterial(item);
  assert.deepEqual(getMaterials(), [item]);
  deleteMaterial(item.id);
  assert.deepEqual(getMaterials(), []);
});

test("corrupt local storage safely reads as empty", () => {
  values.set("studywise-materials-v1", "not-json");
  assert.deepEqual(getMaterials(), []);
});

test("storage caps the library at one hundred entries", () => {
  values.clear();
  for (let i = 0; i < 105; i++) saveMaterial({ id: `item-${i}`, type: "tutor", title: `Topic ${i}`, createdAt: "2026-01-01", result: { title: `Topic ${i}` }, input: {} });
  assert.equal(getMaterials().length, 100);
});
