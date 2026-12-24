import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";

const require = createRequire(import.meta.url);
const xss = require("../dist/cjs/index.js");

describe("CSS filters", () => {
  it("preserves safe unquoted CSS values", () => {
    assert.equal(xss.inCSSUnquotedValue("red"), "red");
    assert.equal(xss.inCSSUnquotedValue("#fff"), "#fff");
  });

  it("wraps unsafe unquoted CSS values", () => {
    assert.equal(
      xss.inCSSUnquotedValue("red;color:red"),
      ";-x:'red;color:red';-v:",
    );
  });

  it("escapes double-quoted CSS strings", () => {
    assert.equal(xss.inCSSQuotedDouble('a"b'), "a\\22 b");
  });

  it("escapes single-quoted CSS strings", () => {
    assert.equal(xss.inCSSQuotedSingle("a'b"), "a\\27 b");
  });

  it("escapes control characters in CSS strings", () => {
    assert.equal(xss.inCSSQuotedDouble("a\u0000b"), "a\ufffdb");
  });

  it("escapes unquoted CSS URLs", () => {
    assert.equal(xss.inCSSUnquotedURL("a'b"), "a\\27 b");
    assert.equal(xss.inCSSUnquotedURL("a(b)c"), "a%28b%29c");
  });

  it("encodes double-quoted CSS URLs", () => {
    assert.equal(xss.inCSSQuotedDoubleURL("https://example.com/a b"), "https://example.com/a%20b");
  });

  it("encodes single-quoted CSS URLs", () => {
    assert.equal(xss.inCSSQuotedSingleURL("a'b"), "a\\27 b");
  });

  it("blocks blacklisted protocols in CSS URLs", () => {
    assert.equal(xss.inCSSQuotedDoubleURL("javascript:alert(1)"), "##javascript:alert(1)");
  });
});
