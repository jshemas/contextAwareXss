import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";

const require = createRequire(import.meta.url);
const xss = require("../dist/cjs/index.js");

describe("URI filters", () => {
  it("encodes absolute URIs for HTML attribute contexts", () => {
    assert.equal(xss.uriInSingleQuotedAttr("https://example.com/a'b"), "https://example.com/a&#39;b");
    assert.equal(xss.uriInDoubleQuotedAttr('https://example.com/a"b'), "https://example.com/a%22b");
    assert.equal(xss.uriInUnQuotedAttr("https://example.com/a b"), "https://example.com/a%20b");
  });

  it("blocks blacklisted protocols in URI attributes", () => {
    assert.equal(xss.uriInSingleQuotedAttr("javascript:alert(1)"), "x-javascript:alert(1)");
    assert.equal(xss.uriInDoubleQuotedAttr("VBScript:msgbox(1)"), "x-VBScript:msgbox(1)");
    assert.equal(xss.uriInUnQuotedAttr("data:text/html,test"), "x-data:text/html,test");
  });

  it("preserves IPv6 brackets in full URIs", () => {
    assert.equal(
      xss.uriInHTMLData("http://%5B2001:db8::1%5D/path"),
      "http://[2001:db8::1]/path",
    );
  });

  it("encodes URI paths and queries", () => {
    assert.equal(xss.uriPathInHTMLData("a/b?c=d"), "a/b?c=d");
    assert.equal(xss.uriQueryInHTMLData("a/b?c=d"), "a/b?c=d");
    assert.equal(xss.uriPathInDoubleQuotedAttr('a/"b'), "a/%22b");
  });

  it("encodes URI paths for comments", () => {
    assert.equal(xss.uriPathInHTMLComment("a/b"), "a/b");
  });

  it("encodes URI components in HTML attribute contexts", () => {
    assert.equal(xss.uriComponentInSingleQuotedAttr("a'b"), "a&#39;b");
    assert.equal(xss.uriComponentInDoubleQuotedAttr('a"b'), "a%22b");
    assert.equal(xss.uriComponentInUnQuotedAttr("a b"), "a%20b");
  });

  it("encodes URI components in HTML data and comments", () => {
    assert.equal(xss.uriComponentInHTMLData("a/b"), "a%2Fb");
    assert.equal(xss.uriComponentInHTMLComment("a/b"), "a%2Fb");
  });

  it("blocks blacklisted protocols in URI fragment attributes", () => {
    assert.equal(xss.uriFragmentInSingleQuotedAttr("javascript:alert(1)"), "x-javascript%3Aalert(1)");
    assert.equal(xss.uriFragmentInDoubleQuotedAttr("data:text/html,test"), "x-data%3Atext%2Fhtml%2Ctest");
    assert.equal(xss.uriFragmentInUnQuotedAttr("vbscript:msgbox(1)"), "x-vbscript%3Amsgbox(1)");
  });

  it("exposes URI fragment aliases", () => {
    assert.equal(xss.uriFragmentInHTMLData, xss.uriComponentInHTMLData);
    assert.equal(xss.uriFragmentInHTMLComment, xss.uriComponentInHTMLComment);
  });

  it("exposes URI path/query aliases", () => {
    assert.equal(xss.uriQueryInSingleQuotedAttr, xss.uriPathInSingleQuotedAttr);
    assert.equal(xss.uriQueryInDoubleQuotedAttr, xss.uriPathInDoubleQuotedAttr);
    assert.equal(xss.uriQueryInUnQuotedAttr, xss.uriPathInUnQuotedAttr);
    assert.equal(xss.uriQueryInHTMLData, xss.uriPathInHTMLData);
    assert.equal(xss.uriQueryInHTMLComment, xss.uriPathInHTMLComment);
  });
});
