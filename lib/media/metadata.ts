import { mockProvider } from "@/lib/media/mockProvider";
import type { MediaProvider } from "@/lib/media/provider";

function resolveProvider(): MediaProvider {
  // When MEDIA_PROVIDER_BASE_URL / MEDIA_PROVIDER_API_KEY are configured,
  // swap this for a real provider implementing the MediaProvider interface.
  return mockProvider;
}

export async function getMediaMetadata(url: string) {
  const provider = resolveProvider();
  return provider.getMetadata(url);
}
