import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const distDir = "dist";
const gutachtenDir = join(distDir, "gutachten");

mkdirSync(gutachtenDir, { recursive: true });
copyFileSync(join(distDir, "index.html"), join(gutachtenDir, "index.html"));
