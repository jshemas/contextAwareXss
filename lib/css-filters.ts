import type { PrivateFilters } from "./private-filters";

/**
 * Creates the public CSS context filters.
 * @param filters Private filter implementations used by the public API.
 * @returns CSS string and URL filters.
 */
export function createCssFilters(filters: PrivateFilters) {
  return {
    /**
     * Encodes a value for a double-quoted CSS string.
     */
    inCSSQuotedDouble: filters.encodeCssDoubleQuotedValue,
    /**
     * Encodes a value for a single-quoted CSS string.
     */
    inCSSQuotedSingle: filters.encodeCssSingleQuotedValue,
    /**
     * Encodes a value for an unquoted CSS value.
     */
    inCSSUnquotedValue: filters.encodeCssUnquotedValue,
    /**
     * Encodes a value for an unquoted CSS URL.
     */
    inCSSUnquotedURL: filters.encodeCssUnquotedUrl,
    /**
     * Encodes a value for a double-quoted CSS URL.
     */
    inCSSQuotedDoubleURL: filters.encodeCssDoubleQuotedUrl,
    /**
     * Encodes a value for a single-quoted CSS URL.
     */
    inCSSQuotedSingleURL: filters.encodeCssSingleQuotedUrl,
  };
}
