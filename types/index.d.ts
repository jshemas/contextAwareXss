import { getPrivateFilters } from "./lib/private-filters";
/**
 * Creates a fresh collection of low-level private filters.
 * @returns A new private filter collection.
 * @remarks Advanced internal API; behavior may change without a public API guarantee.
 */
export declare const _getPrivateFilters: typeof getPrivateFilters;
/**
 * Shared collection of low-level private filters.
 * @remarks Advanced internal API; behavior may change without a public API guarantee.
 */
export declare const _privateFilters: import("./lib/private-filters").PrivateFilters;
/**
 * HTML context filters.
 * @remarks Use each export only in the matching HTML output context.
 * @param value Untrusted value to encode.
 * @returns The context-encoded string.
 */
export declare const inHTMLData: import("./lib/types").Filter, inHTMLComment: import("./lib/types").Filter, inSingleQuotedAttr: import("./lib/types").Filter, inDoubleQuotedAttr: import("./lib/types").Filter, inUnQuotedAttr: import("./lib/types").Filter;
/**
 * URI context filters.
 * @remarks Use URI path, component, full URI, and fragment exports only in the documented contexts.
 * @param value Untrusted URI or URI component to encode.
 * @returns The context-encoded URI string.
 */
export declare const uriInSingleQuotedAttr: (value: unknown) => string, uriInDoubleQuotedAttr: (value: unknown) => string, uriInUnQuotedAttr: (value: unknown) => string, uriInHTMLData: (value: unknown) => string, uriInHTMLComment: (value: unknown) => string, uriPathInSingleQuotedAttr: (value: unknown) => string, uriPathInDoubleQuotedAttr: (value: unknown) => string, uriPathInUnQuotedAttr: (value: unknown) => string, uriPathInHTMLData: (value: unknown) => string, uriPathInHTMLComment: (value: unknown) => string, uriQueryInSingleQuotedAttr: (value: unknown) => string, uriQueryInDoubleQuotedAttr: (value: unknown) => string, uriQueryInUnQuotedAttr: (value: unknown) => string, uriQueryInHTMLData: (value: unknown) => string, uriQueryInHTMLComment: (value: unknown) => string, uriComponentInSingleQuotedAttr: (value: unknown) => string, uriComponentInDoubleQuotedAttr: (value: unknown) => string, uriComponentInUnQuotedAttr: (value: unknown) => string, uriComponentInHTMLData: (value: unknown) => string, uriComponentInHTMLComment: (value: unknown) => string, uriFragmentInSingleQuotedAttr: (value: unknown) => string, uriFragmentInDoubleQuotedAttr: (value: unknown) => string, uriFragmentInUnQuotedAttr: (value: unknown) => string, uriFragmentInHTMLData: (value: unknown) => string, uriFragmentInHTMLComment: (value: unknown) => string;
/**
 * CSS context filters.
 * @remarks Use each export only in the matching CSS string or URL context.
 * @param value Untrusted CSS value or URL to encode.
 * @returns The context-encoded CSS string.
 */
export declare const inCSSQuotedDouble: import("./lib/types").Filter, inCSSQuotedSingle: import("./lib/types").Filter, inCSSUnquotedValue: import("./lib/types").Filter, inCSSUnquotedURL: import("./lib/types").Filter, inCSSQuotedDoubleURL: import("./lib/types").Filter, inCSSQuotedSingleURL: import("./lib/types").Filter;
/**
 * TypeScript types exposed by the package.
 */
export type { Filter, FilterValue } from "./lib/types";
