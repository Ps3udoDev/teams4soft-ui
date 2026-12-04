import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findUnlayeredRules } from "./verify-css-layers.mjs";

describe("findUnlayeredRules", () => {
  it("acepta utilidades en capa, tokens en :root, @property y @keyframes", () => {
    const css = `/*! header */@layer properties{@supports (x:y){*{--a:0}}}@layer theme,base,components,utilities;
@layer utilities{.hidden{display:none}@media (width>=64rem){.lg\\:flex{display:flex}}}
:root{--ui-primary:#4f46e5}@supports (color:red){:root{--ui-border:red}}@property --tw-x{syntax:"*"}@keyframes spin{to{rotate:1turn}}`;
    assert.deepEqual(findUnlayeredRules(css), []);
  });

  it("detecta utilidades sin capa, también dentro de @media", () => {
    const css = `@layer properties{}.hidden{display:none}@media (width>=40rem){.sm\\:flex{display:flex}}`;
    assert.deepEqual(findUnlayeredRules(css), [".hidden", ".sm\\:flex"]);
  });
});
