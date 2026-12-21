import type { PrivateFilters } from "./private-filters";

type AttributeEncoder = (value: unknown) => string;

/**
 * Encodes a URI for an HTML attribute and blocks unsafe protocols.
 * @param filters Private filter implementations.
 * @param value Untrusted URI value.
 * @param attributeEncoder Attribute quote-state encoder.
 * @param uriEncoder URI encoding function.
 * @returns The encoded and protocol-neutralized URI.
 */
function uriInAttr(
  filters: PrivateFilters,
  value: unknown,
  attributeEncoder: AttributeEncoder,
  uriEncoder: (value: unknown) => string,
): string {
  return filters.blockUnsafeUriProtocol(attributeEncoder(uriEncoder(value)));
}

/**
 * Creates the public URI context filters.
 * @param filters Private filter implementations used by the public API.
 * @returns URI filters for attributes, HTML data, comments, components, and fragments.
 */
export function createUriFilters(filters: PrivateFilters) {
  /** Encodes a URI for a single-quoted HTML attribute. */
  const uriInSingleQuotedAttr = (value: unknown) =>
    uriInAttr(filters, value, filters.encodeSingleQuotedAttr, filters.encodeFullUri);
  /** Encodes a URI for a double-quoted HTML attribute. */
  const uriInDoubleQuotedAttr = (value: unknown) =>
    uriInAttr(filters, value, filters.encodeDoubleQuotedAttr, filters.encodeFullUri);
  /** Encodes a URI for an unquoted HTML attribute. */
  const uriInUnQuotedAttr = (value: unknown) =>
    uriInAttr(filters, value, filters.encodeUnquotedAttr, filters.encodeFullUri);
  /** Encodes a URI path or query for a single-quoted HTML attribute. */
  const uriPathInSingleQuotedAttr = (value: unknown) =>
    uriInAttr(filters, value, filters.encodeSingleQuotedAttr, filters.encodeUri);
  /** Encodes a URI path or query for a double-quoted HTML attribute. */
  const uriPathInDoubleQuotedAttr = (value: unknown) =>
    uriInAttr(filters, value, filters.encodeDoubleQuotedAttr, filters.encodeUri);
  /** Encodes a URI path or query for an unquoted HTML attribute. */
  const uriPathInUnQuotedAttr = (value: unknown) =>
    uriInAttr(filters, value, filters.encodeUnquotedAttr, filters.encodeUri);
  /** Encodes a URI path or query for HTML comment content. */
  const uriPathInHTMLComment = (value: unknown) =>
    filters.encodeHtmlComment(filters.encodeUri(value));
  /** Encodes a URI component for HTML comment content. */
  const uriComponentInHTMLComment = (value: unknown) =>
    filters.encodeHtmlComment(filters.encodeUriComponent(value));
  /** Alias for URI component encoding in HTML comments. */
  const uriFragmentInHTMLComment = uriComponentInHTMLComment;

  return {
    /** Encodes a full URI for a single-quoted HTML attribute. */
    uriInSingleQuotedAttr,
    /** Encodes a full URI for a double-quoted HTML attribute. */
    uriInDoubleQuotedAttr,
    /** Encodes a full URI for an unquoted HTML attribute. */
    uriInUnQuotedAttr,
    /** Encodes a full URI for HTML data. */
    uriInHTMLData: filters.encodeFullUri,
    /** Encodes a full URI for an HTML comment. */
    uriInHTMLComment: (value: unknown) =>
      filters.encodeHtmlComment(filters.encodeFullUri(value)),
    /** Encodes a URI path or query for a single-quoted HTML attribute. */
    uriPathInSingleQuotedAttr,
    /** Encodes a URI path or query for a double-quoted HTML attribute. */
    uriPathInDoubleQuotedAttr,
    /** Encodes a URI path or query for an unquoted HTML attribute. */
    uriPathInUnQuotedAttr,
    /** Encodes a URI path or query for HTML data. */
    uriPathInHTMLData: filters.encodeUri,
    /** Encodes a URI path or query for an HTML comment. */
    uriPathInHTMLComment,
    /** Alias of uriPathInSingleQuotedAttr. */
    uriQueryInSingleQuotedAttr: uriPathInSingleQuotedAttr,
    /** Alias of uriPathInDoubleQuotedAttr. */
    uriQueryInDoubleQuotedAttr: uriPathInDoubleQuotedAttr,
    /** Alias of uriPathInUnQuotedAttr. */
    uriQueryInUnQuotedAttr: uriPathInUnQuotedAttr,
    /** Alias of uriPathInHTMLData. */
    uriQueryInHTMLData: filters.encodeUri,
    /** Alias of uriPathInHTMLComment. */
    uriQueryInHTMLComment: uriPathInHTMLComment,
    /** Encodes a URI component for a single-quoted HTML attribute. */
    uriComponentInSingleQuotedAttr: (value: unknown) =>
      filters.encodeSingleQuotedAttr(filters.encodeUriComponent(value)),
    /** Encodes a URI component for a double-quoted HTML attribute. */
    uriComponentInDoubleQuotedAttr: (value: unknown) =>
      filters.encodeDoubleQuotedAttr(filters.encodeUriComponent(value)),
    /** Encodes a URI component for an unquoted HTML attribute. */
    uriComponentInUnQuotedAttr: (value: unknown) =>
      filters.encodeUnquotedAttr(filters.encodeUriComponent(value)),
    /** Encodes a URI component for HTML data. */
    uriComponentInHTMLData: filters.encodeUriComponent,
    /** Encodes a URI component for an HTML comment. */
    uriComponentInHTMLComment,
    /** Encodes a URI fragment for a single-quoted HTML attribute. */
    uriFragmentInSingleQuotedAttr: (value: unknown) =>
      filters.encodeSingleQuotedAttr(
        filters.encodeUriComponent(filters.blockUnsafeUriProtocol(value)),
      ),
    /** Encodes a URI fragment for a double-quoted HTML attribute. */
    uriFragmentInDoubleQuotedAttr: (value: unknown) =>
      filters.encodeDoubleQuotedAttr(
        filters.encodeUriComponent(filters.blockUnsafeUriProtocol(value)),
      ),
    /** Encodes a URI fragment for an unquoted HTML attribute. */
    uriFragmentInUnQuotedAttr: (value: unknown) =>
      filters.encodeUnquotedAttr(
        filters.encodeUriComponent(filters.blockUnsafeUriProtocol(value)),
      ),
    /** Alias of uriComponentInHTMLData. */
    uriFragmentInHTMLData: filters.encodeUriComponent,
    /** Alias of uriComponentInHTMLComment. */
    uriFragmentInHTMLComment,
  };
}
