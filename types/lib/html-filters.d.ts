import type { PrivateFilters } from "./private-filters";
/**
 * Creates the public HTML context filters.
 * @param filters Private filter implementations used by the public API.
 * @returns HTML data, comment, and attribute filters.
 */
export declare function createHtmlFilters(filters: PrivateFilters): {
    /**
     * Encodes a value for HTML text or data content.
     */
    inHTMLData: import("./types").Filter;
    /**
     * Encodes a value for an HTML comment.
     */
    inHTMLComment: import("./types").Filter;
    /**
     * Encodes a value for a single-quoted HTML attribute.
     */
    inSingleQuotedAttr: import("./types").Filter;
    /**
     * Encodes a value for a double-quoted HTML attribute.
     */
    inDoubleQuotedAttr: import("./types").Filter;
    /**
     * Encodes a value for an unquoted HTML attribute.
     */
    inUnQuotedAttr: import("./types").Filter;
};
