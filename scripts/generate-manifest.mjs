import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicRoot = path.join(projectRoot, "public");
const outputFile = path.join(projectRoot, "src", "generated-manifest.json");
const excludedFiles = new Set(["_headers", "_redirects"]);

function toWebPath(filePath) {
  return filePath.split(path.sep).join("/");
}

async function collectFiles(directory, relativeDirectory = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = path.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(absolutePath, relativePath)));
      continue;
    }

    if (!entry.isFile() || excludedFiles.has(relativePath)) {
      continue;
    }

    const fileStat = await stat(absolutePath);
    const extension = path.extname(entry.name).slice(1).toLowerCase();
    const webPath = toWebPath(relativePath);

    files.push({
      name: entry.name,
      path: webPath,
      url: `/${webPath.split("/").map(encodeURIComponent).join("/")}`,
      folder: toWebPath(relativeDirectory),
      extension,
      size: fileStat.size,
    });
  }

  return files;
}

const files = await collectFiles(publicRoot);
files.sort((a, b) =>
  a.path.localeCompare(b.path, "zh-Hant", {
    numeric: true,
    sensitivity: "base",
  }),
);

await mkdir(path.dirname(outputFile), { recursive: true });
await writeFile(
  outputFile,
  `${JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      files,
    },
    null,
    2,
  )}\n`,
  "utf8",
);

console.log(`Indexed ${files.length} public files.`);

