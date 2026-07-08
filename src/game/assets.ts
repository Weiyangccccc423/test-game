import manifest from "../../data/image-assets.json";

const imageModules = import.meta.glob("../../assets/images/**/*.png", {
  eager: true,
  import: "default",
  query: "?url"
}) as Record<string, string>;

const normalizedAssets = new Map<string, string>();

for (const [key, value] of Object.entries(imageModules)) {
  const normalized = key.replace(/^\.\.\/\.\.\//, "");
  normalizedAssets.set(normalized, value);
}

export interface ManifestAsset {
  id: string;
  type: string;
  name: string;
  target: string;
  promptSection: string;
  status: string;
}

export const manifestAssets: ManifestAsset[] = manifest.batches.flatMap((batch) => batch.assets);

export function resolveAsset(path?: string): string | undefined {
  if (!path) {
    return undefined;
  }
  return normalizedAssets.get(path) ?? path;
}

export function getAssetById(id: string): ManifestAsset | undefined {
  return manifestAssets.find((asset) => asset.id === id);
}
