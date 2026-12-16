export const cssVariableGet = (name: `--${string}`, element?: Element): string => {
  if (typeof document === "undefined") return "";

  return getComputedStyle(element ?? document.documentElement)
    .getPropertyValue(name)
    .trim();
};
