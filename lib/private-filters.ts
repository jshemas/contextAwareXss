import type { Filter } from "./types";

const NULL = /\x00/g;
const LT = /</g;
const AMP = /&/g;
const QUOT = /"/g;
const SQUOT = /'/g;
const SPECIAL_HTML_CHARS = /[&<>"'`]/g;
const SPECIAL_ATTR_VALUE_UNQUOTED_CHARS = /(?:^$|[\x00\x09-\x0D "'`=<>])/g;
const SPECIAL_COMMENT_CHARS = /(?:\x00|^-*!?>|--!?>|--?!?$|\]>|\]$)/g;
const CSS_VALID_VALUE = new RegExp(
  "^(?:(?!-*expression)#?[-\\w]+|[+-]?(?:\\d+|\\d*\\.\\d+)" +
    "(?:r?em|ex|ch|cm|mm|in|px|pt|pc|%|vh|vw|vmin|vmax)?|!important|)$",
  "i",
);
const CSS_DOUBLE_QUOTED_CHARS = /[\x00-\x1F\x7F\[\]{}\\"]/g;
const CSS_SINGLE_QUOTED_CHARS = /[\x00-\x1F\x7F\[\]{}\\']/g;
const CSS_BLACKLIST = /url[\(\u207D\u208D]+/g;
const CSS_UNQUOTED_URL = /['\(\)]/g;
const URL_IPV6 = /\/\/%5[Bb]([A-Fa-f0-9:]+)%5[Dd]/;
const URI_PROTOCOL_COLON = /(?::|&#[xX]0*3[aA];?|&#0*58;?|&colon;)/;
const URI_PROTOCOL_WHITESPACES = /(?:^[\x00-\x20]+|[\t\n\r\x00]+)/g;

const SENSITIVE_NAMED_REF_MAP: Record<string, string> = {
  Tab: "\t", NewLine: "\n", colon: ":", semi: ";", lpar: "(", rpar: ")", apos: "'",
  sol: "/", comma: ",", excl: "!", ast: "*", midast: "*", ensp: "\u2002",
  emsp: "\u2003", thinsp: "\u2009", nbsp: "\u00A0", amp: "&", AMP: "&",
  lt: "<", LT: "<", gt: ">", GT: ">", quot: '"', QUOT: '"',
};

const SENSITIVE_HTML_ENTITIES = new RegExp(
  "&(?:#([xX][0-9A-Fa-f]+|\\d+);?|"+
    "(Tab|NewLine|colon|semi|lpar|rpar|apos|sol|comma|excl|ast|midast|ensp|emsp|thinsp);|"+
    "(nbsp|amp|AMP|lt|LT|gt|GT|quot|QUOT);?)",
  "g",
);
const URI_BLACKLIST_PROTOCOLS: Record<string, true> = {
  javascript: true, data: true, vbscript: true, mhtml: true, "x-schema": true,
};

const WINDOWS_1252: Record<number, string> = {
  0x80: "\u20AC", 0x82: "\u201A", 0x83: "\u0192", 0x84: "\u201E", 0x85: "\u2026",
  0x86: "\u2020", 0x87: "\u2021", 0x88: "\u02C6", 0x89: "\u2030", 0x8A: "\u0160",
  0x8B: "\u2039", 0x8C: "\u0152", 0x8E: "\u017D", 0x91: "\u2018", 0x92: "\u2019",
  0x93: "\u201C", 0x94: "\u201D", 0x95: "\u2022", 0x96: "\u2013", 0x97: "\u2014",
  0x98: "\u02DC", 0x99: "\u2122", 0x9A: "\u0161", 0x9B: "\u203A", 0x9C: "\u0153",
  0x9E: "\u017E", 0x9F: "\u0178",
};

function toText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (typeof value === "bigint") return String(value);
  if (typeof value === "boolean") return String(value);
  if (typeof value === "symbol") return String(value);
  return (value as { toString(): string }).toString();
}

/**
 * Converts a value to text and applies a regular expression replacement.
 * @param value Value to convert and replace.
 * @param pattern Pattern identifying characters or sequences to replace.
 * @param replacer Replacement callback.
 * @returns The replaced string.
 */
function replaceValue(value: unknown, pattern: RegExp, replacer: (...args: unknown[]) => string): string {
  if (value === undefined) return "undefined";
  if (value === null) return "null";
  return toText(value).replace(pattern, replacer as never);
}

/**
 * Normalizes null characters after applying a context-specific encoder.
 * @param value Encoded string.
 * @returns The encoded string with null characters replaced by the Unicode replacement character.
 */
function replaceNull(value: string): string {
  return value.replace(NULL, "\uFFFD");
}

/**
 * Converts a valid Unicode code point to a JavaScript string.
 * @param codePoint Unicode code point.
 * @returns The corresponding string.
 */
function fromCodePoint(codePoint: number): string {
  if (codePoint <= 0xffff) return String.fromCharCode(codePoint);
  codePoint -= 0x10000;
  return String.fromCharCode((codePoint >> 10) + 0xd800, (codePoint % 0x400) + 0xdc00);
}

/**
 * Validates a numeric code point and converts it to text.
 * @param num Code point to validate.
 * @returns A valid character or the Unicode replacement character.
 */
function validCodePoint(num: number): string {
  if (
    !Number.isFinite(num) ||
    num <= 0 ||
    num > 0x10ffff ||
    (num >= 0xd800 && num <= 0xdfff) ||
    (num >= 0x01 && num <= 0x08) ||
    (num >= 0x0e && num <= 0x1f) ||
    (num >= 0x7f && num <= 0x9f) ||
    (num >= 0xfdd0 && num <= 0xfdef) ||
    num === 0x0b ||
    (num & 0xffff) === 0xffff ||
    (num & 0xffff) === 0xfffe
  ) return "\uFFFD";
  return fromCodePoint(num);
}

/**
 * Decodes supported HTML character references.
 * @param value Value to decode.
 * @param namedRefMap Named character reference mapping.
 * @param reNamedRef Pattern matching character references.
 * @param skipReplacement Replaces numeric references without Windows-1252 remapping.
 * @returns The decoded string.
 */
function htmlDecode(
  value: unknown,
  namedRefMap: Record<string, string> = SENSITIVE_NAMED_REF_MAP,
  reNamedRef: RegExp = SENSITIVE_HTML_ENTITIES,
  skipReplacement = false,
): string {
  if (value === undefined) return "undefined";
  if (value === null) return "null";
  return toText(value)
    .replace(NULL, "\uFFFD")
    .replace(reNamedRef, (match, num: string | undefined, named: string | undefined, named1: string | undefined) => {
      if (num) {
        const parsed = Number(num[0] <= "9" ? num : `0${num}`);
        if (skipReplacement) return validCodePoint(parsed);
        if (WINDOWS_1252[parsed]) return WINDOWS_1252[parsed];
        if ((parsed >= 0xd800 && parsed <= 0xdfff) || parsed === 0x0d) return "\uFFFD";
        return validCodePoint(parsed);
      }
      return namedRefMap[named ?? named1 ?? ""] ?? match;
    });
}

/**
 * Extracts a URI protocol from a string.
 * @param value URI string to inspect.
 * @returns The protocol portion or null for a relative or protocol-less URI.
 */
function getProtocol(value: string): string | null {
  const parts = value.split(URI_PROTOCOL_COLON, 2);
  return parts[0] && (parts.length === 2 || value.length !== parts[0].length) ? parts[0] : null;
}

/**
 * Encodes a character as a CSS hexadecimal escape.
 * @param character Character to encode.
 * @returns The CSS escape sequence.
 */
function cssEncode(character: string): string {
  return `\\${character.charCodeAt(0).toString(16).toLowerCase()} `;
}

/**
 * Neutralizes blacklisted CSS URL tokens.
 * @param value CSS value to sanitize.
 * @returns The CSS value with blacklisted URL tokens neutralized.
 */
function cssBlacklist(value: string): string {
  return value.replace(CSS_BLACKLIST, (match) => `-x-${match}`);
}

/**
 * Encodes a CSS URL and neutralizes unsafe protocols.
 * @param value URL value to encode.
 * @returns The encoded CSS URL.
 */
function cssUrl(value: unknown): string {
  const encoded = encodeURI(htmlDecode(value)).replace(URL_IPV6, (_match, ipv6: string) => `//[${ipv6}]`);
  const protocol = getProtocol(encoded);
  const normalizedProtocol = protocol?.toLowerCase() ?? "";
  if (Object.prototype.hasOwnProperty.call(URI_BLACKLIST_PROTOCOLS, normalizedProtocol)) {
    return `##${encoded}`;
  }
  return encoded;
}

/**
 * Collection of low-level private encoding implementations.
 */
export interface PrivateFilters {
  /** Converts a numeric code point to a string. */
  fromCodePoint: (value: unknown) => string;
  /** Decodes supported HTML character references. */
  decodeHtml: (value: unknown) => string;
  /** Extracts and normalizes a URI protocol. */
  getUriProtocol: (value: unknown) => string | null;
  /** Applies the legacy HTML character encoder. */
  encodeLegacyHtml: Filter;
  /** Double-encodes ampersands. */
  doubleEncodeAmpersands: Filter;
  /** Encodes HTML text data. */
  encodeHtmlData: Filter;
  /** Encodes HTML comment content. */
  encodeHtmlComment: Filter;
  /** Encodes a double-quoted HTML attribute value. */
  encodeDoubleQuotedAttr: Filter;
  /** Encodes a single-quoted HTML attribute value. */
  encodeSingleQuotedAttr: Filter;
  /** Encodes an unquoted HTML attribute value. */
  encodeUnquotedAttr: Filter;
  /** Encodes a URI with encodeURI semantics. */
  encodeUri: (value: unknown) => string;
  /** Encodes a URI component with encodeURIComponent semantics. */
  encodeUriComponent: (value: unknown) => string;
  /** Blocks unsafe URI protocols. */
  blockUnsafeUriProtocol: Filter;
  /** Encodes a full URI while preserving IPv6 brackets. */
  encodeFullUri: (value: unknown) => string;
  /** Encodes a full URI and blocks unsafe protocols. */
  encodeFullUriAndBlockProtocol: (value: unknown) => string;
  /** Encodes an unquoted CSS value. */
  encodeCssUnquotedValue: Filter;
  /** Encodes a double-quoted CSS string. */
  encodeCssDoubleQuotedValue: Filter;
  /** Encodes a single-quoted CSS string. */
  encodeCssSingleQuotedValue: Filter;
  /** Encodes an unquoted CSS URL. */
  encodeCssUnquotedUrl: Filter;
  /** Encodes a double-quoted CSS URL. */
  encodeCssDoubleQuotedUrl: Filter;
  /** Encodes a single-quoted CSS URL. */
  encodeCssSingleQuotedUrl: Filter;
}

/**
 * Creates a private filter implementation set.
 * @returns A complete collection of low-level private filters.
 */
export function getPrivateFilters(): PrivateFilters {
  const filters: PrivateFilters = {
    fromCodePoint: (value) => value === undefined || value === null ? "" : validCodePoint(Number(value)),
    decodeHtml: (value) => htmlDecode(value),
    getUriProtocol: (value) => {
      const source = replaceValue(value, NULL, () => "");
      const protocol = getProtocol(source);
      if (!protocol) return null;
      return htmlDecode(protocol, { Tab: "\t", NewLine: "\n" }, SENSITIVE_HTML_ENTITIES, true)
        .replace(URI_PROTOCOL_WHITESPACES, "")
        .toLowerCase();
    },
    encodeLegacyHtml: (value) => replaceValue(value, SPECIAL_HTML_CHARS, (match: unknown) => {
      const character = String(match);
      if (character === "&") return "&amp;";
      if (character === "<") return "&lt;";
      if (character === ">") return "&gt;";
      if (character === '"') return "&quot;";
      if (character === "'") return "&#39;";
      return "&#96;";
    }),
    doubleEncodeAmpersands: (value) => replaceValue(value, AMP, () => "&amp;"),
    encodeHtmlData: (value) => replaceNull(replaceValue(value, LT, () => "&lt;")),
    encodeHtmlComment: (value) => replaceValue(value, SPECIAL_COMMENT_CHARS, (match: unknown) => {
      const token = String(match);
      if (token === "\x00") return "\uFFFD";
      if (token === "--!" || token === "--" || token === "-" || token === "]") return `${token} `;
      return `${token.slice(0, -1)} >`;
    }),
    encodeDoubleQuotedAttr: (value) => replaceNull(replaceValue(value, QUOT, () => "&quot;")),
    encodeSingleQuotedAttr: (value) => replaceNull(replaceValue(value, SQUOT, () => "&#39;")),
    encodeUnquotedAttr: (value) => replaceValue(value, SPECIAL_ATTR_VALUE_UNQUOTED_CHARS, (match: unknown) => {
      const character = String(match);
      if (character === "\t") return "&#9;";
      if (character === "\n") return "&#10;";
      if (character === "\x0B") return "&#11;";
      if (character === "\f") return "&#12;";
      if (character === "\r") return "&#13;";
      if (character === " ") return "&#32;";
      if (character === "=") return "&#61;";
      if (character === "<") return "&lt;";
      if (character === ">") return "&gt;";
      if (character === '"') return "&quot;";
      if (character === "'") return "&#39;";
      if (character === "`") return "&#96;";
      return "\uFFFD";
    }),
    encodeUri: (value) => encodeURI(replaceValue(value, NULL, () => "\uFFFD")),
    encodeUriComponent: (value) => encodeURIComponent(replaceValue(value, NULL, () => "\uFFFD")),
    blockUnsafeUriProtocol: (value) => {
      const stringValue = replaceValue(value, /$^/, () => "");
      const protocol = filters.getUriProtocol(stringValue);
      const normalizedProtocol = protocol ?? "";
      if (Object.prototype.hasOwnProperty.call(URI_BLACKLIST_PROTOCOLS, normalizedProtocol)) {
        return `x-${stringValue}`;
      }
      return stringValue;
    },
    encodeFullUri: (value) => {
      const text = replaceValue(value, NULL, () => "\uFFFD");
      const withLiteralIpv6 = text
        .replace(/%5[bB]/gi, "[")
        .replace(/%5[dD]/gi, "]");
      const encoded = encodeURI(withLiteralIpv6);
      return encoded.replace(/%5[Bb]([A-Fa-f0-9:]+)%5[Dd]/g, (_match, ipv6: string) => `[${ipv6}]`);
    },
    encodeFullUriAndBlockProtocol: (value) => filters.blockUnsafeUriProtocol(filters.encodeFullUri(value)),
    encodeCssUnquotedValue: (value) => {
      const stringValue = htmlDecode(value);
      return CSS_VALID_VALUE.test(stringValue)
        ? stringValue
        : `;-x:'${cssBlacklist(stringValue.replace(CSS_SINGLE_QUOTED_CHARS, cssEncode))}';-v:`;
    },
    encodeCssDoubleQuotedValue: (value) => cssBlacklist(htmlDecode(value).replace(CSS_DOUBLE_QUOTED_CHARS, cssEncode)),
    encodeCssSingleQuotedValue: (value) => cssBlacklist(htmlDecode(value).replace(CSS_SINGLE_QUOTED_CHARS, cssEncode)),
    encodeCssUnquotedUrl: (value) => cssUrl(value).replace(CSS_UNQUOTED_URL, (character) => {
      if (character === "'") return "\\27 ";
      if (character === "(") return "%28";
      return "%29";
    }),
    encodeCssDoubleQuotedUrl: (value) => cssUrl(value),
    encodeCssSingleQuotedUrl: (value) => cssUrl(value).replace(SQUOT, "\\27 "),
  };
  return filters;
}
