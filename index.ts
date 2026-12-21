import { createCssFilters } from "./lib/css-filters";
import { createHtmlFilters } from "./lib/html-filters";
import { getPrivateFilters } from "./lib/private-filters";
import { createUriFilters } from "./lib/uri-filters";

/**
 * Creates a fresh collection of low-level private filters.
 * @returns A new private filter collection.
 * @remarks Advanced internal API; behavior may change without a public API guarantee.
 */
export const _getPrivateFilters = getPrivateFilters;

/**
 * Shared collection of low-level private filters.
 * @remarks Advanced internal API; behavior may change without a public API guarantee.
 */
export const _privateFilters = getPrivateFilters();

/**
 * HTML context filters.
 * @remarks Use each export only in the matching HTML output context.
 * @param value Untrusted value to encode.
 * @returns The context-encoded string.
 */
export const {
  inHTMLData,
  inHTMLComment,
  inSingleQuotedAttr,
  inDoubleQuotedAttr,
  inUnQuotedAttr,
} = createHtmlFilters(_privateFilters);

/**
 * URI context filters.
 * @remarks Use URI path, component, full URI, and fragment exports only in the documented contexts.
 * @param value Untrusted URI or URI component to encode.
 * @returns The context-encoded URI string.
 */
export const {
  uriInSingleQuotedAttr,
  uriInDoubleQuotedAttr,
  uriInUnQuotedAttr,
  uriInHTMLData,
  uriInHTMLComment,
  uriPathInSingleQuotedAttr,
  uriPathInDoubleQuotedAttr,
  uriPathInUnQuotedAttr,
  uriPathInHTMLData,
  uriPathInHTMLComment,
  uriQueryInSingleQuotedAttr,
  uriQueryInDoubleQuotedAttr,
  uriQueryInUnQuotedAttr,
  uriQueryInHTMLData,
  uriQueryInHTMLComment,
  uriComponentInSingleQuotedAttr,
  uriComponentInDoubleQuotedAttr,
  uriComponentInUnQuotedAttr,
  uriComponentInHTMLData,
  uriComponentInHTMLComment,
  uriFragmentInSingleQuotedAttr,
  uriFragmentInDoubleQuotedAttr,
  uriFragmentInUnQuotedAttr,
  uriFragmentInHTMLData,
  uriFragmentInHTMLComment,
} = createUriFilters(_privateFilters);

/**
 * CSS context filters.
 * @remarks Use each export only in the matching CSS string or URL context.
 * @param value Untrusted CSS value or URL to encode.
 * @returns The context-encoded CSS string.
 */
export const {
  inCSSQuotedDouble,
  inCSSQuotedSingle,
  inCSSUnquotedValue,
  inCSSUnquotedURL,
  inCSSQuotedDoubleURL,
  inCSSQuotedSingleURL,
} = createCssFilters(_privateFilters);

/**
 * TypeScript types exposed by the package.
 */
export type { Filter, FilterValue } from "./lib/types";
