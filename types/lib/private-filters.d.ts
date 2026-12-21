import type { Filter } from "./types";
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
export declare function getPrivateFilters(): PrivateFilters;
