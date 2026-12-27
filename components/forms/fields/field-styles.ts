/** 48px tall and 16px text, so fields are easy to tap and iOS doesn't zoom in on focus. */
export const FIELD_CLASS =
  "min-h-12 w-full border border-border-secondary px-3.5 text-base shadow-none sm:text-base";

/** Select triggers centre their value; the popover arrow sits on the right. */
export const SELECT_TRIGGER_CLASS = `${FIELD_CLASS} items-center`;

/** A form section: plain on phones, a card from the desktop layout up. */
export const FORM_CARD_CLASS =
  "flex min-w-0 flex-col gap-5 lg:rounded-[22px] lg:border lg:border-border lg:bg-surface lg:p-7";
