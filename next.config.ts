import type { NextConfig } from "next";

/**
 * Путь публикации задаётся переменной окружения, а не жёстко:
 *   • Vercel и собственный домен — NEXT_PUBLIC_BASE_PATH не задаётся, сайт работает от корня (/).
 *   • GitHub Pages по адресу репозитория (user.github.io/repo) — workflow передаёт
 *     NEXT_PUBLIC_BASE_PATH=/repo из actions/configure-pages автоматически.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Не создавать служебный AGENTS.md при запуске dev-сервера.
  agentRules: false,
  experimental: { agentUpgrade: false },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },
};

export default nextConfig;
