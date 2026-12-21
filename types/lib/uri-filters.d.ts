import type { PrivateFilters } from "./private-filters";
/**
 * Creates the public URI context filters.
 * @param filters Private filter implementations used by the public API.
 * @returns URI filters for attributes, HTML data, comments, components, and fragments.
 */
export declare function createUriFilters(filters: PrivateFilters): {
    /** Encodes a full URI for a single-quoted HTML attribute. */
    uriInSingleQuotedAttr: (value: unknown) => string;
    /** Encodes a full URI for a double-quoted HTML attribute. */
    uriInDoubleQuotedAttr: (value: unknown) => string;
    /** Encodes a full URI for an unquoted HTML attribute. */
    uriInUnQuotedAttr: (value: unknown) => string;
    /** Encodes a full URI for HTML data. */
    uriInHTMLData: (value: unknown) => string;
    /** Encodes a full URI for an HTML comment. */
    uriInHTMLComment: (value: unknown) => string;
    /** Encodes a URI path or query for a single-quoted HTML attribute. */
    uriPathInSingleQuotedAttr: (value: unknown) => string;
    /** Encodes a URI path or query for a double-quoted HTML attribute. */
    uriPathInDoubleQuotedAttr: (value: unknown) => string;
    /** Encodes a URI path or query for an unquoted HTML attribute. */
    uriPathInUnQuotedAttr: (value: unknown) => string;
    /** Encodes a URI path or query for HTML data. */
    uriPathInHTMLData: (value: unknown) => string;
    /** Encodes a URI path or query for an HTML comment. */
    uriPathInHTMLComment: (value: unknown) => string;
    /** Alias of uriPathInSingleQuotedAttr. */
    uriQueryInSingleQuotedAttr: (value: unknown) => string;
    /** Alias of uriPathInDoubleQuotedAttr. */
    uriQueryInDoubleQuotedAttr: (value: unknown) => string;
    /** Alias of uriPathInUnQuotedAttr. */
    uriQueryInUnQuotedAttr: (value: unknown) => string;
    /** Alias of uriPathInHTMLData. */
    uriQueryInHTMLData: (value: unknown) => string;
    /** Alias of uriPathInHTMLComment. */
    uriQueryInHTMLComment: (value: unknown) => string;
    /** Encodes a URI component for a single-quoted HTML attribute. */
    uriComponentInSingleQuotedAttr: (value: unknown) => string;
    /** Encodes a URI component for a double-quoted HTML attribute. */
    uriComponentInDoubleQuotedAttr: (value: unknown) => string;
    /** Encodes a URI component for an unquoted HTML attribute. */
    uriComponentInUnQuotedAttr: (value: unknown) => string;
    /** Encodes a URI component for HTML data. */
    uriComponentInHTMLData: (value: unknown) => string;
    /** Encodes a URI component for an HTML comment. */
    uriComponentInHTMLComment: (value: unknown) => string;
    /** Encodes a URI fragment for a single-quoted HTML attribute. */
    uriFragmentInSingleQuotedAttr: (value: unknown) => string;
    /** Encodes a URI fragment for a double-quoted HTML attribute. */
    uriFragmentInDoubleQuotedAttr: (value: unknown) => string;
    /** Encodes a URI fragment for an unquoted HTML attribute. */
    uriFragmentInUnQuotedAttr: (value: unknown) => string;
    /** Alias of uriComponentInHTMLData. */
    uriFragmentInHTMLData: (value: unknown) => string;
    /** Alias of uriComponentInHTMLComment. */
    uriFragmentInHTMLComment: (value: unknown) => string;
};
