import { mediaQueryMatches } from "./media-query-matches.js";

export const anchorScroll = (event: AnchorScrollEvent): void => {
  if (typeof window === "undefined") return;

  const href = event.currentTarget.getAttribute("href");
  const hash = href ? new URL(href, window.location.href).hash.slice(1) : "";
  const target = hash ? document.getElementById(hashDecode(hash)) : null;

  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({
    behavior: mediaQueryMatches("(prefers-reduced-motion: reduce)") ? "auto" : "smooth",
    block: "start",
  });
};

const hashDecode = (hash: string) => {
  try {
    return decodeURIComponent(hash);
  } catch {
    return hash;
  }
};

export type AnchorScrollEvent = {
  currentTarget: Element;
  preventDefault: () => void;
};
