import type { PrivateFilters } from "./private-filters";

/**
 * Creates the public HTML context filters.
 * @param filters Private filter implementations used by the public API.
 * @returns HTML data, comment, and attribute filters.
 */
export function createHtmlFilters(filters: PrivateFilters) {
  return {
    /**
     * Encodes a value for HTML text or data content.
     */
    inHTMLData: filters.encodeHtmlData,
    /**
     * Encodes a value for an HTML comment.
     */
    inHTMLComment: filters.encodeHtmlComment,
    /**
     * Encodes a value for a single-quoted HTML attribute.
     */
    inSingleQuotedAttr: filters.encodeSingleQuotedAttr,
    /**
     * Encodes a value for a double-quoted HTML attribute.
     */
    inDoubleQuotedAttr: filters.encodeDoubleQuotedAttr,
    /**
     * Encodes a value for an unquoted HTML attribute.
     */
    inUnQuotedAttr: filters.encodeUnquotedAttr,
  };
}
