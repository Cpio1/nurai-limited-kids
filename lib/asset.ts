/** Префикс публикации (пустой для Vercel и собственного домена, "/repo" для GitHub Pages репозитория). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Путь к файлу из public/ с учётом basePath. */
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
