import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Una regla sin capa gana a cualquier regla en capa del host: solo se permiten los tokens (:root) fuera de @layer.
const ALLOWED_UNLAYERED_SELECTORS = new Set([":root"]);
const CONDITIONAL_AT_RULES = /^@(supports|media|container)\b/;

function topLevelBlocks(css) {
  const blocks = [];
  let depth = 0;
  let start = 0;
  let bodyStart = 0;
  let prelude = "";
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? css.length : end + 1;
      if (depth === 0) start = i + 1;
    } else if (c === "{") {
      if (depth === 0) {
        prelude = css.slice(start, i).trim();
        bodyStart = i + 1;
      }
      depth++;
    } else if (c === "}") {
      depth--;
      if (depth === 0) {
        blocks.push({ prelude, body: css.slice(bodyStart, i) });
        start = i + 1;
      }
    } else if (c === ";" && depth === 0) {
      start = i + 1;
    }
  }
  return blocks;
}

export function findUnlayeredRules(css) {
  const offenders = [];
  for (const { prelude, body } of topLevelBlocks(css)) {
    if (prelude.startsWith("@layer") || prelude.startsWith("@property") || prelude.startsWith("@keyframes")) continue;
    if (CONDITIONAL_AT_RULES.test(prelude)) {
      offenders.push(...findUnlayeredRules(body));
    } else if (!ALLOWED_UNLAYERED_SELECTORS.has(prelude)) {
      offenders.push(prelude);
    }
  }
  return offenders;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = process.argv.slice(2);
  if (files.length === 0) files.push("dist/styles-no-preflight.css");
  let failed = false;
  for (const file of files) {
    const offenders = findUnlayeredRules(readFileSync(file, "utf8"));
    if (offenders.length > 0) {
      failed = true;
      console.error(`${file}: ${offenders.length} reglas fuera de @layer, p. ej. ${offenders.slice(0, 5).join(" | ")}`);
    } else {
      console.log(`${file}: todas las reglas están en @layer (salvo :root)`);
    }
  }
  if (failed) process.exit(1);
}
