import { SITE_TITLE, SITE_URL } from "@/lib/site";
import { getPosts, postModifiedAt, toRfc822Date } from "../blog/posts";

// Prerender at build time: the content is build-time data, so the feed is
// fully static (edge-cacheable) and never needs a filesystem at runtime.
export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const items = getPosts()
    .map((post) => {
      const url = `${SITE_URL}/blog/${post.slug}`;
      // Pinterest auto-publish and most RSS consumers read item images from
      // enclosure/media:content; the og:image PNG card is the pin image.
      const imageUrl = `${SITE_URL}/blog/${post.slug}/opengraph-image`;
      return `
        <item>
          <title>${escapeXml(post.title)}</title>
          <link>${url}</link>
          <guid>${url}</guid>
          <description>${escapeXml(post.description)}</description>
          <enclosure url="${imageUrl}" length="0" type="image/png" />
          <media:content url="${imageUrl}" type="image/png" medium="image" />
          <pubDate>${toRfc822Date(post.publishedAt)}</pubDate>
          <lastBuildDate>${toRfc822Date(postModifiedAt(post))}</lastBuildDate>
        </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
      <channel>
        <title>${escapeXml(`${SITE_TITLE} Blog`)}</title>
        <link>${SITE_URL}/blog</link>
        <description>${escapeXml(
          "Recovery-aware strength training articles from Sundee Fundee.",
        )}</description>
        <language>en-us</language>
        ${items}
      </channel>
    </rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
