import type { MediaMetadata, ConvertOptions, ConversionResult } from "@/types/converter";

/**
 * Contract for a media processing backend. Swap `mockProvider` for a real,
 * licensed implementation without touching any UI or API route code.
 */
export interface MediaProvider {
  getMetadata(url: string): Promise<MediaMetadata>;
  convert(options: ConvertOptions): Promise<ConversionResult>;
}

export class ProviderError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
  }
}
