import { brand } from "@/lib/content"

export const SITE_URL = "https://tekforge.org"
export const SITE_NAME = brand.name
export const DEFAULT_DESCRIPTION = brand.descriptor
export const DEFAULT_TITLE = "TEKFORGE — Force Skills. Shape Futures."

export function pageTitle(title: string) {
  return `${title} — TEKFORGE`
}

export function absoluteUrl(path: string) {
  if (path === "/") return SITE_URL
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
}
