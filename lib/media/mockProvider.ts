import type { MediaProvider } from "@/lib/media/provider";
import type { MediaMetadata, ConvertOptions, ConversionResult } from "@/types/converter";

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Deterministic, offline provider used for local development and demos.
 * Produces believable-looking metadata and a placeholder download so the
 * full UI/UX can be built and tested with no external dependency.
 */
export const mockProvider: MediaProvider = {
  async getMetadata(url: string): Promise<MediaMetadata> {
    await delay(400);
    return {
      title: "Sample Media Title",
      thumbnail: "https://placehold.co/480x270/1e1b4b/ffffff?text=Preview",
      duration: "04:32",
    };
  },

  async convert(options: ConvertOptions): Promise<ConversionResult> {
    await delay(1200);
    const fileName = `converted-file.${options.format}`;
    return {
      downloadUrl: `https://placehold.co/download/${fileName}`,
      fileName,
      format: options.format,
      quality: options.quality,
    };
  },
};
