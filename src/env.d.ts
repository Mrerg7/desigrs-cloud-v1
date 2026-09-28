export {};

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    desigrsTrack?: (event: string, payload?: Record<string, unknown>) => void;
    gtag?: (...args: unknown[]) => void;
  }
}
