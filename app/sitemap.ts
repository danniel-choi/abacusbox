import type { MetadataRoute } from "next";
import { calculators } from "@/lib/calculators";
import { blogPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/constants";
import { hubContents, hubOrder } from "@/lib/hub-content";

export const dynamic = "force-static";

const SEO_LOCALES = ["en", "ja"] as const;
const TOOLBOX_SLUGS = ["image-tools", "json-formatter", "text-counter", "drawing-board", "youtube-thumbnail", "image-metadata", "developer-tools", "audio-converter"] as const;
const TOOLBOX_FEATURES = [["image-tools", "compress"], ["image-tools", "resize"], ["image-tools", "crop"], ["json-formatter", "format"], ["text-counter", "count"], ["drawing-board", "draw"], ["youtube-thumbnail", "extract"], ["image-metadata", "inspect"], ["developer-tools", "jwt-decoder"], ["developer-tools", "timestamp-converter"], ["developer-tools", "encoder"], ["audio-converter", "convert"]] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL
    },
    ...calculators.map((calculator) => ({
      url: `${SITE_URL}/calculators/${calculator.slug}`
    })),
    ...SEO_LOCALES.flatMap((locale) => [
      { url: `${SITE_URL}/${locale}` },
      { url: `${SITE_URL}/${locale}/calculators` },
      ...calculators.map((calculator) => ({
        url: `${SITE_URL}/${locale}/calculators/${calculator.slug}`
      })),
      { url: `${SITE_URL}/${locale}/toolbox` },
      ...TOOLBOX_SLUGS.map((tool) => ({ url: `${SITE_URL}/${locale}/toolbox/${tool}` })),
      ...TOOLBOX_FEATURES.map(([tool, feature]) => ({ url: `${SITE_URL}/${locale}/toolbox/${tool}/${feature}` }))
    ]),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`
    })),
    ...hubOrder.map((key) => ({
      url: `${SITE_URL}${hubContents[key].path}`
    })),
    ...["calculators", "toolbox", "resources", "resources/business-template", "business/widget-demo", "about", "editorial-policy", "privacy", "terms", "contact", "blog", "real-estate"].map((path) => ({
      url: `${SITE_URL}/${path}`
    })),
    { url: `${SITE_URL}/tarot` },
    ...["image-tools", "json-formatter", "text-counter", "drawing-board", "youtube-thumbnail", "image-metadata", "developer-tools", "audio-converter"].map((tool) => ({
      url: `${SITE_URL}/toolbox/${tool}`
    })),
    ...TOOLBOX_FEATURES.map(([tool, feature]) => ({ url: `${SITE_URL}/toolbox/${tool}/${feature}` }))
  ];
}
