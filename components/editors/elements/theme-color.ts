/**
 * Element colours that should follow the site theme.
 *
 * Older posts saved the elements' old hard-coded defaults (`#ffffff` for
 * containers, `#000000` for text) into their content JSON. The colour picker
 * saves its picks as `rgba(...)`/`hsla(...)`, so those exact hex strings can
 * only be untouched defaults, and are treated as "no colour chosen".
 */
const LEGACY_DEFAULTS = new Set(["#ffffff", "#000000"]);

/** The colour to apply inline, or undefined to inherit the theme's. */
export function chosenColor(color: string | undefined): string | undefined {
  if (!color || LEGACY_DEFAULTS.has(color.toLowerCase())) return undefined;
  return color;
}
