import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const requiredFiles = [
  "docs/README.md",
  "docs/art-direction.md",
  "docs/storyboard.md",
  "docs/chapter-01-script.md",
  "docs/visual-asset-prompts.md",
  "docs/asset-manifest.md",
  "docs/image-generation-checklist.md",
  "docs/characters.md",
  "docs/evidence-list.md",
  "data/image-assets.json",
  ".env.example"
];

const errors = [];

function exists(filePath) {
  return fs.existsSync(path.join(root, filePath));
}

for (const filePath of requiredFiles) {
  if (!exists(filePath)) {
    errors.push(`Missing required file: ${filePath}`);
  }
}

let manifest;
if (exists("data/image-assets.json")) {
  try {
    manifest = JSON.parse(fs.readFileSync(path.join(root, "data/image-assets.json"), "utf8"));
  } catch (error) {
    errors.push(`Invalid JSON in data/image-assets.json: ${error.message}`);
  }
}

const promptDocPath = path.join(root, "docs/visual-asset-prompts.md");
const promptDoc = fs.existsSync(promptDocPath) ? fs.readFileSync(promptDocPath, "utf8") : "";

if (manifest) {
  if (!Array.isArray(manifest.batches) || manifest.batches.length === 0) {
    errors.push("Manifest must contain at least one batch.");
  }

  for (const batch of manifest.batches ?? []) {
    if (!Array.isArray(batch.assets) || batch.assets.length === 0) {
      errors.push(`Batch ${batch.id ?? "(missing id)"} has no assets.`);
      continue;
    }

    for (const asset of batch.assets) {
      for (const field of ["id", "type", "name", "target", "promptSection", "status"]) {
        if (!asset[field]) {
          errors.push(`Asset ${asset.id ?? "(missing id)"} missing field: ${field}`);
        }
      }

      if (asset.target) {
        const dir = path.dirname(path.join(root, asset.target));
        if (!fs.existsSync(dir)) {
          errors.push(`Target directory missing for ${asset.id}: ${path.dirname(asset.target)}`);
        }
      }

      if (asset.promptSection && !promptDoc.includes(asset.promptSection)) {
        errors.push(`Prompt section not found for ${asset.id}: ${asset.promptSection}`);
      }

      const allowedStatuses = new Set(["planned", "generated", "selected", "edited", "approved", "rejected"]);
      if (!allowedStatuses.has(asset.status)) {
        errors.push(`Asset ${asset.id} has invalid status: ${asset.status}`);
      }
    }
  }
}

if (exists(".env")) {
  console.warn("Warning: .env exists. Keep it local and uncommitted; do not share its contents.");
}

if (errors.length > 0) {
  console.error("Image preparation validation failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Image preparation validation passed.");
