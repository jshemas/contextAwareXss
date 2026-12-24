import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";

const require = createRequire(import.meta.url);
const xss = require("../dist/cjs/index.js");

describe("HTML filters", () => {
  it("encodes HTML data less-than characters", () => {
    assert.equal(xss.inHTMLData("<tag>"), "&lt;tag>");
  });

  it("encodes HTML comments without changing ordinary text", () => {
    assert.equal(xss.inHTMLComment("ordinary text"), "ordinary text");
  });

  it("breaks comment-closing sequences", () => {
    assert.equal(xss.inHTMLComment("-->"), "-- >");
    assert.equal(xss.inHTMLComment("--!>"), "--! >");
    assert.equal(xss.inHTMLComment("text]"), "text] ");
  });

  it("handles null characters in HTML comments", () => {
    assert.equal(xss.inHTMLComment("a\u0000b"), "a\uFFFDb");
  });

  it("handles null characters in HTML text", () => {
    assert.equal(xss.inHTMLData("a\u0000<b"), "a\uFFFD&lt;b");
  });

  it("encodes double-quoted attributes", () => {
    assert.equal(xss.inDoubleQuotedAttr('a"b'), "a&quot;b");
  });

  it("handles null characters in double-quoted attributes", () => {
    assert.equal(xss.inDoubleQuotedAttr('a\0"b'), "a\uFFFD&quot;b");
  });

  it("encodes single-quoted attributes", () => {
    assert.equal(xss.inSingleQuotedAttr("a'b"), "a&#39;b");
  });

  it("handles null characters in single-quoted attributes", () => {
    assert.equal(xss.inSingleQuotedAttr("a\0'b"), "a\uFFFD&#39;b");
  });

  it("encodes unquoted attribute state-breaking characters", () => {
    assert.equal(
      xss.inUnQuotedAttr(" \t\n\x0B\f\r=<>'\"`"),
      "&#32;&#9;&#10;&#11;&#12;&#13;&#61;&lt;&gt;&#39;&quot;&#96;",
    );
  });

  it("returns the replacement character for an empty unquoted attribute", () => {
    assert.equal(xss.inUnQuotedAttr(""), "\uFFFD");
  });
});
