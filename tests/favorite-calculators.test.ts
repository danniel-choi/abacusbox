import assert from "node:assert/strict";
import test from "node:test";
import { favoriteCalculators, toggleFavoriteCalculator } from "../lib/calculator-list-storage";
import { calculators } from "../lib/calculators";

test("favorites recover from malformed storage and toggle the latest saved list", (context) => {
  const browser = Object.assign(new EventTarget(), {
    localStorage: {
      getItem: () => saved,
      setItem: (_key: string, value: string) => { saved = value; }
    }
  });
  let saved = '{"invalid":true}';
  Object.defineProperty(globalThis, "window", { configurable: true, value: browser });
  context.after(() => Reflect.deleteProperty(globalThis, "window"));
  assert.equal(toggleFavoriteCalculator("minimum-wage"), true);
  assert.deepEqual(JSON.parse(saved), ["minimum-wage"]);

  const slugs = calculators.slice(0, 14).map(({ slug }) => slug);
  saved = JSON.stringify([null, "unknown", slugs[0], ...slugs]);
  assert.deepEqual(favoriteCalculators.parse(saved), slugs.slice(0, 12));
  toggleFavoriteCalculator(slugs[0]);
  assert.deepEqual(JSON.parse(saved), slugs.slice(1, 12));
});
