const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

// Cloudflare's _redirects syntax as used here: ":name" matches one path segment.
function redirectFor(rules, pathname) {
  for (const [from, to] of rules) {
    const names = [];
    const pattern = from
      .split("/")
      .map((part) => {
        if (part.startsWith(":")) {
          names.push(part.slice(1));
          return "([^/]+)";
        }
        return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      })
      .join("/");
    const m = new RegExp(`^${pattern}$`).exec(pathname);
    if (m) return to.replace(/:(\w+)/g, (_, n) => m[names.indexOf(n) + 1]);
  }
  return null;
}

test("README links to the site, copied with their Markdown punctuation, redirect to the page", () => {
  const rules = fs
    .readFileSync(path.join(root, "site/public/_redirects"), "utf8")
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("#"))
    .map((l) => l.trim().split(/\s+/));
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  // What a plain-text link finder keeps: the URL and the punctuation glued to it.
  const copied = [...readme.matchAll(/https:\/\/fulla\.dppst\.com(\/[^\s*]+)/g)].map((m) => m[1]);
  const broken = copied.filter((p) => /[),.]$/.test(p));
  assert.ok(broken.length > 0);
  for (const p of broken) {
    const page = p.replace(/[),.]+$/, "");
    assert.equal(redirectFor(rules, p), page, p);
  }
  assert.equal(redirectFor(rules, "/docs/generative-fill/tips/"), null);
});
