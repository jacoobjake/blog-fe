/** Length messages that read the limit from the rule, so the two can't drift apart. */

export const tooShort = (label: string) => ({
  error: (issue: { minimum?: number | bigint }) =>
    `${label} must be at least ${issue.minimum} characters`,
});

export const tooLong = (label: string) => ({
  error: (issue: { maximum?: number | bigint }) =>
    `${label} must be at most ${issue.maximum} characters`,
});
