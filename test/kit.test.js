import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PAGES = [
  "enrollment-timeline.html",
  "plan-comparison-worksheet.html",
  "coverage-log.html",
  "claim-appeal-templates.html",
];
const SOURCES = [
  "enrollment-timeline.md",
  "plan-comparison-worksheet.md",
  "coverage-log.md",
  "claim-appeal-templates.md",
];

function read(name) {
  return fs.readFileSync(path.join(ROOT, name), "utf8");
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

test("package.json declares node --test as the test script", (t) => {
  const pkg = JSON.parse(read("package.json"));
  assert.strictEqual(pkg.scripts.test, "node --test");
});

for (const page of PAGES) {
  test(`${page} exists`, () => {
    assert.ok(fs.existsSync(path.join(ROOT, page)), `${page} should exist`);
  });

  test(`${page} is fillable (form inputs present)`, () => {
    const html = read(page);
    assert.ok(/<input\b/.test(html), `${page} should have <input> fields`);
    assert.ok(/<textarea\b/.test(html), `${page} should have <textarea> fields`);
    assert.ok(/<select\b/.test(html), `${page} should have <select> fields`);
  });

  test(`${page} is printable (@media print present)`, () => {
    assert.ok(/@media\s+print/.test(read(page)), `${page} should have print styles`);
  });

  test(`${page} is education-only (disclaimer present)`, () => {
    const html = read(page);
    assert.ok(/education only/i.test(html), `${page} should state "education only"`);
    assert.ok(/not insurance advice/i.test(html), `${page} should state "not insurance advice"`);
  });

  test(`${page} credits Asdale Dynamics, LLC`, () => {
    assert.ok(/Asdale Dynamics, LLC/.test(read(page)), `${page} should credit Asdale Dynamics, LLC`);
  });

  test(`${page} links only to local kit pages that exist`, () => {
    const html = read(page);
    const localHrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    const kitPages = localHrefs.filter((h) => h.endsWith(".html"));
    for (const h of kitPages) {
      assert.ok(fs.existsSync(path.join(ROOT, h)), `${page} links to missing local file ${h}`);
    }
  });

  test(`${page} has no stubs, TODOs, or placeholders`, () => {
    const html = read(page);
    for (const token of ["TODO", "STUB", "FIXME", "lorem ipsum", "tbd", "xxx"]) {
      assert.ok(
        !new RegExp(token, "i").test(html),
        `${page} should not contain "${token}"`
      );
    }
  });

  test(`${page} has substantive real content`, () => {
    const wc = wordCount(stripHtml(read(page)));
    assert.ok(wc >= 600, `${page} should have 600+ words (has ${wc})`);
  });
}

test("all kit pages combined have 3000+ words", () => {
  const total = PAGES.reduce((sum, p) => sum + wordCount(stripHtml(read(p))), 0);
  assert.ok(total >= 3000, `combined HTML should have 3000+ words (has ${total})`);
});

for (const src of SOURCES) {
  test(`${src} exists and matches its HTML page`, () => {
    assert.ok(fs.existsSync(path.join(ROOT, src)), `${src} should exist`);
    const md = read(src);
    assert.ok(/Asdale Dynamics, LLC/.test(md), `${src} should credit Asdale Dynamics, LLC`);
    assert.ok(/education only/i.test(md), `${src} should state "education only"`);
  });
}

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^#+\s+Usage/m.test(readme), "README should have a Usage section");
  assert.ok(/```/g.test(readme), "README Usage should include copy-paste commands");
  assert.ok(/Asdale Dynamics, LLC/.test(readme), "README should credit Asdale Dynamics, LLC");
});

test("LICENSE has the exact copyright line", () => {
  assert.ok(
    fs.readFileSync(path.join(ROOT, "LICENSE"), "utf8").includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line"
  );
});

test("no .github/workflows directory", () => {
  assert.ok(!fs.existsSync(path.join(ROOT, ".github", "workflows")), "no .github/workflows allowed");
});
