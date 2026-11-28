import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import { assistantMiddleware } from "./server/assistant.js";

// /api/assistant runs inside the dev and preview servers, so the API key stays server-side.
const assistantApi = {
  name: "mado-assistant-api",
  configureServer(server) { server.middlewares.use(assistantMiddleware()); },
  configurePreviewServer(server) { server.middlewares.use(assistantMiddleware()); },
};

export default defineConfig(({ mode }) => {
  // Make ANTHROPIC_API_KEY from .env.local available to the server code (never to the browser).
  Object.assign(process.env, loadEnv(mode, process.cwd(), "ANTHROPIC_"));
  return { plugins: [react(), viteSingleFile(), assistantApi] };
});
