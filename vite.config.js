import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

// Le point d'entrée existant (src/index.js) contient du JSX, comme
// l'autorisait Create React App. Vite déduit le langage de l'extension
// et refuse le JSX dans un .js : ce petit plugin d'outillage transforme
// ce seul fichier en JSX, sans modifier ni renommer le code source.
const jsxInEntryJs = {
  name: "jsx-in-src-index-js",
  enforce: "pre",
  async transform(code, id) {
    if (!id.endsWith("/src/index.js")) return null;
    const result = await transformWithOxc(code, id, {
      lang: "jsx",
      jsx: { runtime: "automatic" },
    });
    return { code: result.code, map: result.map };
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [jsxInEntryJs, react()],
});
