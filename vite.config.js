import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  // The blessings WhatsApp number lives in .env.local (not committed) or the host's env settings.
  // It is shipped reversed + base64 so it never appears as plain digits in the repo or the bundle.
  const env = loadEnv(mode, process.cwd(), "");
  const digits = (env.WISHES_WHATSAPP || "").replace(/\D/g, "");
  const encoded = Buffer.from([...digits].reverse().join("")).toString("base64");
  return {
    plugins: [react()],
    define: { __WISHES_WA__: JSON.stringify(encoded) },
  };
});
