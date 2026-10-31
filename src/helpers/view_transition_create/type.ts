export type ViewTransitionOptions = {
  duration: number;
  ease: [number, number, number, number];
  old?: PropertyIndexedKeyframes;
  new?: PropertyIndexedKeyframes;
};
