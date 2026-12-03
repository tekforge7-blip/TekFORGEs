import { useEffect } from "react"

type SeoProps = {
  title: string
  description?: string
  canonical?: string
  image?: string
  type?: string
  robots?: string
  keywords?: string[]
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement("meta")
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value)
  }
}

function upsertLink(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLLinkElement>(selector)
  if (!element) {
    element = document.createElement("link")
    document.head.appendChild(element)
  }
  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value)
  }
}

export function Seo({ title, description, canonical, image, type = "website", robots, keywords }: SeoProps) {
  useEffect(() => {
    document.title = title

    if (description) {
      upsertMeta('meta[name="description"]', { name: "description", content: description })
      upsertMeta('meta[property="og:description"]', { property: "og:description", content: description })
      upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description })
    }

    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title })
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title })
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: type })
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" })
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: "en_NG" })
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: "TEKFORGE" })

    if (canonical) {
      upsertLink('link[rel="canonical"]', { rel: "canonical", href: canonical })
      upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonical })
    }

    if (image) {
      upsertMeta('meta[property="og:image"]', { property: "og:image", content: image })
      upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: image })
    }

    if (robots) {
      upsertMeta('meta[name="robots"]', { name: "robots", content: robots })
    }

    if (keywords?.length) {
      upsertMeta('meta[name="keywords"]', { name: "keywords", content: keywords.join(", ") })
    }
  }, [title, description, canonical, image, type, robots, keywords])

  return null
}
