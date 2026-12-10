export type Photo = {
  /** Image URL; when absent the photo renders as a labelled placeholder. */
  src?: string;
  alt: string;
  placeholderLabel: string;
};
