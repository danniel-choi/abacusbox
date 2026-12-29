import type { MetadataRoute } from "next";
import { calculators } from "@/lib/calculators";
import { blogPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/constants";
import { hubContents, hubOrder } from "@/lib/hub-content";
import { TOOLBOX_FEATURES, toolboxFeatures } from "@/lib/toolbox-pages";

export const dynamic = "force-static";

const SEO_LOCALES = ["en", "ja"] as const;
const TOOLBOX_SLUGS = ["image-tools", "json-formatter", "text-counter", "letter-case", "drawing-board", "youtube-thumbnail", "image-metadata", "developer-tools", "audio-converter"] as const;
const TOOLBOX_FEATURE_ROUTES = TOOLBOX_FEATURES.map((feature) => [toolboxFeatures.ko[feature].parent, feature] as const);
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL
    },
    ...calculators.map((calculator) => ({
      url: `${SITE_URL}/calculators/${calculator.slug}`,
      ...(calculator.slug === "monthly-home-cost" ? { lastModified: new Date("2026-12-28T00:00:00+09:00") } : {})
    })),
    ...SEO_LOCALES.flatMap((locale) => [
      { url: `${SITE_URL}/${locale}` },
      { url: `${SITE_URL}/${locale}/calculators` },
      ...calculators.map((calculator) => ({
        url: `${SITE_URL}/${locale}/calculators/${calculator.slug}`,
        ...(calculator.slug === "monthly-home-cost" ? { lastModified: new Date("2026-12-28T00:00:00+09:00") } : {})
      })),
      { url: `${SITE_URL}/${locale}/toolbox` },
      ...TOOLBOX_SLUGS.map((tool) => ({ url: `${SITE_URL}/${locale}/toolbox/${tool}` })),
      ...TOOLBOX_FEATURE_ROUTES.map(([tool, feature]) => ({ url: `${SITE_URL}/${locale}/toolbox/${tool}/${feature}` }))
    ]),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      ...(post.updatedAt ? { lastModified: new Date(`${post.updatedAt}T00:00:00+09:00`) } : {})
    })),
    ...hubOrder.map((key) => ({
      url: `${SITE_URL}${hubContents[key].path}`
    })),
    ...["calculators", "practice/csat-math", "practice/csat-math/2", "toolbox", "resources", "resources/business-template", "business/widget-demo", "about", "editorial-policy", "privacy", "terms", "contact", "blog", "real-estate"].map((path) => ({
      url: `${SITE_URL}/${path}`
    })),
    { url: `${SITE_URL}/tarot` },
    ...["image-tools", "json-formatter", "text-counter", "letter-case", "drawing-board", "youtube-thumbnail", "image-metadata", "developer-tools", "audio-converter"].map((tool) => ({
      url: `${SITE_URL}/toolbox/${tool}`
    })),
    ...TOOLBOX_FEATURE_ROUTES.map(([tool, feature]) => ({ url: `${SITE_URL}/toolbox/${tool}/${feature}` }))
  ];
}
