export {};

declare global {
  interface Window {
    __ktcFrameCache?: HTMLImageElement[];
    __ktcPreloadStarted?: string;
    [key: `__ktcFrameCache_${number}_${number}`]: HTMLImageElement[] | undefined;
  }
}
