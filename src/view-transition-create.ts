import { mediaQueryMatches } from "./media-query-matches.js";

export const viewTransitionCreate = ({ duration, ease, ...layers }: ViewTransitionCreateOptions) => {
  const play = () => {
    document
      .getAnimations()
      .filter(({ effect }) => (effect as KeyframeEffect | null)?.pseudoElement?.startsWith("::view-transition"))
      .forEach((animation) => animation.cancel());

    if (mediaQueryMatches("(prefers-reduced-motion: reduce)")) return;

    Object.entries(layers).forEach(([layer, keyframes]) =>
      document.documentElement.animate(
        { ...keyframes, mixBlendMode: ["normal", "normal"] },
        {
          duration: duration * 1000,
          easing: `cubic-bezier(${ease.join(", ")})`,
          fill: "both",
          pseudoElement: `::view-transition-${layer}(root)`,
        },
      ),
    );
  };

  const animate = ({ ready }: ViewTransition) => void ready.then(play, () => undefined);

  return {
    start: (update: () => void) => {
      if (typeof document === "undefined" || !document.startViewTransition) return update();

      animate(document.startViewTransition(update));
    },
    join: () => {
      if (typeof document !== "undefined" && document.activeViewTransition) animate(document.activeViewTransition);
    },
  };
};

export type ViewTransitionCreateOptions = {
  duration: number;
  ease: [number, number, number, number];
  old?: PropertyIndexedKeyframes;
  new?: PropertyIndexedKeyframes;
};
