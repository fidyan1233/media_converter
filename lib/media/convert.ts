import { mockProvider } from "@/lib/media/mockProvider";
import type { MediaProvider } from "@/lib/media/provider";
import type { ConvertOptions } from "@/types/converter";

function resolveProvider(): MediaProvider {
  return mockProvider;
}

export async function convertMedia(options: ConvertOptions) {
  const provider = resolveProvider();
  return provider.convert(options);
}
