export type Photo = {
  /** Image URL; when absent the photo renders as a labelled placeholder. */
  src?: string;
  alt: string;
  placeholderLabel: string;
  /** Intrinsic size, for cut-out stickers drawn at their natural shape instead of filling a frame. */
  width?: number;
  height?: number;
};
