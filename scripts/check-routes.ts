/**
 * Every page must exist in both languages.
 *
 * English pages live in src/app/(en)/ and Spanish pages in src/app/(es)/es/.
 * This check fails if a page exists in one folder but not the other.
 */
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "src", "app");

function pages(dir: string): string[] {
  const found: string[] = [];
  const walk = (current: string) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === "page.tsx") {
        found.push(path.relative(dir, path.dirname(full)).split(path.sep).join("/") || "(home)");
      }
    }
  };
  walk(dir);
  return found.sort();
}

const english = pages(path.join(root, "(en)"));
const spanish = pages(path.join(root, "(es)", "es"));

const missingSpanish = english.filter((page) => !spanish.includes(page));
const missingEnglish = spanish.filter((page) => !english.includes(page));

for (const page of missingSpanish) {
  console.error(`Missing Spanish page: src/app/(es)/es/${page}/page.tsx`);
}
for (const page of missingEnglish) {
  console.error(`Missing English page: src/app/(en)/${page}/page.tsx`);
}

if (missingSpanish.length || missingEnglish.length) {
  console.error("\nEvery page needs a twin in the other language.\n");
  process.exit(1);
}
console.log(`Route check passed: ${english.length} pages, each in English and Spanish.`);
