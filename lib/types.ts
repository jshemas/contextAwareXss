/**
 * Represents a value accepted by an XSS filter.
 */
export type FilterValue = unknown;

/**
 * Encodes an untrusted value for a specific output context.
 */
export type Filter = (value: FilterValue) => string;
