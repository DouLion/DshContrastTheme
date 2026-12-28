/**
 * Host half of the contrast theme collection.
 *
 * The Client module owns every colour and every choice; this half draws
 * nothing. It exists because a bundle needs one Host row to be inserted, and
 * because the row is what the Plugin Manager lists.
 *
 * The theme is selected in Settings, not through a row `config`: a Client
 * module is handed an empty object as its config, so a `theme` field here
 * would be a picker that silently does nothing.
 */

/** The Host half draws nothing; the Client module owns the theme. */
export function apply() {}
