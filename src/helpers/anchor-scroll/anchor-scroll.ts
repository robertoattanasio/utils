import { mediaQueryMatches } from "../media-query-matches/media-query-matches.js";
import type { AnchorScrollEvent } from "./type.js";

export const anchorScroll = (event: AnchorScrollEvent): void => {
  if (typeof window === "undefined") return;

  const href = event.currentTarget.getAttribute("href");
  const id = href ? new URL(href, window.location.href).hash.slice(1) : "";
  const target = id ? document.getElementById(id) : null;

  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({
    behavior: mediaQueryMatches("(prefers-reduced-motion: reduce)") ? "auto" : "smooth",
    block: "start",
  });
};
