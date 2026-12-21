import type { PrivateFilters } from "./private-filters";
/**
 * Creates the public CSS context filters.
 * @param filters Private filter implementations used by the public API.
 * @returns CSS string and URL filters.
 */
export declare function createCssFilters(filters: PrivateFilters): {
    /**
     * Encodes a value for a double-quoted CSS string.
     */
    inCSSQuotedDouble: import("./types").Filter;
    /**
     * Encodes a value for a single-quoted CSS string.
     */
    inCSSQuotedSingle: import("./types").Filter;
    /**
     * Encodes a value for an unquoted CSS value.
     */
    inCSSUnquotedValue: import("./types").Filter;
    /**
     * Encodes a value for an unquoted CSS URL.
     */
    inCSSUnquotedURL: import("./types").Filter;
    /**
     * Encodes a value for a double-quoted CSS URL.
     */
    inCSSQuotedDoubleURL: import("./types").Filter;
    /**
     * Encodes a value for a single-quoted CSS URL.
     */
    inCSSQuotedSingleURL: import("./types").Filter;
};
