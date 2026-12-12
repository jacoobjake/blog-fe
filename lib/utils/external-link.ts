/** Props for links to other sites: open in a new tab without giving that page access to this one. */
export const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

/** True for links that leave the site over http(s); mailto and in-site paths stay in the tab. */
export function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}
