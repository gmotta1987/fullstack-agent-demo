import { defineConfig } from "tsup";

// Bundle the API (including the workspace-local @app/contracts source) into a
// single ESM file so the production image runs `node dist/index.js` with only
// runtime node_modules (e.g. @prisma/client) present.
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  platform: "node",
  target: "node20",
  bundle: true,
  noExternal: ["@app/contracts"],
  clean: true,
  sourcemap: true,
});
