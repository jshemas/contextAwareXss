import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";

const require = createRequire(import.meta.url);
const xss = require("../dist/cjs/index.js");
const privateFilters = xss._privateFilters;

describe("private filter factory", () => {
  it("creates a fresh private filter object", () => {
    assert.equal(typeof xss._getPrivateFilters, "function");
    const filters = xss._getPrivateFilters();
    assert.notEqual(filters, privateFilters);
  });

  it("provides readable private filter names", () => {
    assert.equal(privateFilters.fromCodePoint(65), "A");
    assert.equal(privateFilters.decodeHtml("&#65;"), "A");
    assert.equal(privateFilters.getUriProtocol("https://example.com"), "https");
    assert.equal(privateFilters.encodeHtmlData("<"), "&lt;");
    assert.equal(privateFilters.encodeDoubleQuotedAttr('"'), "&quot;");
  });

  it("converts code points safely", () => {
    assert.equal(privateFilters.fromCodePoint(65), "A");
    assert.equal(privateFilters.fromCodePoint(0x1f600), "\uD83D\uDE00");
    assert.equal(privateFilters.fromCodePoint(NaN), "\uFFFD");
    assert.equal(privateFilters.fromCodePoint(0xd800), "\uFFFD");
    assert.equal(privateFilters.fromCodePoint(undefined), "");
  });

  it("decodes HTML numeric and named references", () => {
    assert.equal(privateFilters.decodeHtml("&#65;&#x42;&amp;"), "AB&");
  });

  it("extracts normalized URI protocols", () => {
    assert.equal(privateFilters.getUriProtocol("JavaScript:alert(1)"), "javascript");
    assert.equal(privateFilters.getUriProtocol("https://example.com"), "https");
    assert.equal(privateFilters.getUriProtocol("/relative/path"), null);
  });

  it("applies legacy and HTML character encoders", () => {
    assert.equal(privateFilters.encodeLegacyHtml("<&>'\"`"), "&lt;&amp;&gt;&#39;&quot;&#96;");
    assert.equal(privateFilters.doubleEncodeAmpersands("&"), "&amp;");
    assert.equal(privateFilters.encodeHtmlData("<"), "&lt;");
  });

  it("encodes HTML comments", () => {
    assert.equal(privateFilters.encodeHtmlComment("-->"), "-- >");
    assert.equal(privateFilters.encodeHtmlComment("--"), "-- ");
  });

  it("encodes quoted and unquoted attribute values", () => {
    assert.equal(privateFilters.encodeDoubleQuotedAttr('"'), "&quot;");
    assert.equal(privateFilters.encodeSingleQuotedAttr("'"), "&#39;");
    assert.equal(privateFilters.encodeUnquotedAttr(""), "\uFFFD");
  });

  it("encodes URI strings", () => {
    assert.equal(privateFilters.encodeUri("a/b"), "a/b");
    assert.equal(privateFilters.encodeUriComponent("a/b"), "a%2Fb");
  });

  it("blocks unsafe URI protocols", () => {
    assert.equal(privateFilters.blockUnsafeUriProtocol("javascript:alert(1)"), "x-javascript:alert(1)");
    assert.equal(privateFilters.blockUnsafeUriProtocol("https://example.com"), "https://example.com");
  });

  it("preserves IPv6 brackets in full URI encoding", () => {
    assert.equal(privateFilters.encodeFullUri("http://%5B2001:db8::1%5D"), "http://[2001:db8::1]");
  });

  it("combines full URI encoding and protocol blocking", () => {
    assert.equal(privateFilters.encodeFullUriAndBlockProtocol("javascript:alert(1)"), "x-javascript:alert(1)");
  });

  it("returns safe and wrapped CSS values", () => {
    assert.equal(privateFilters.encodeCssUnquotedValue("red"), "red");
    assert.equal(privateFilters.encodeCssUnquotedValue("red;blue"), ";-x:'red;blue';-v:");
  });

  it("encodes CSS quoted values", () => {
    assert.equal(privateFilters.encodeCssDoubleQuotedValue('a"b'), "a\\22 b");
    assert.equal(privateFilters.encodeCssSingleQuotedValue("a'b"), "a\\27 b");
  });

  it("encodes CSS URL contexts", () => {
    assert.equal(privateFilters.encodeCssUnquotedUrl("a'b"), "a\\27 b");
    assert.equal(privateFilters.encodeCssDoubleQuotedUrl("a b"), "a%20b");
    assert.equal(privateFilters.encodeCssSingleQuotedUrl("a'b"), "a\\27 b");
  });
});
