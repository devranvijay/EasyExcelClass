import { cacheLife } from "next/cache";
import { CHANNEL_ID } from "./site";

export type Video = {
  id: string;
  title: string;
  published: string;
  isShort: boolean;
  url: string;
  thumb: string;
  views: number;
};

const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

function parseEntry(entry: string): Video | null {
  const id = entry.match(/<yt:videoId>([^<]+)</)?.[1];
  const title = entry.match(/<title>([^<]*)</)?.[1];
  const published = entry.match(/<published>([^<]+)</)?.[1];
  const url = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1];
  if (!id || !title || !published || !url) return null;
  return {
    id,
    title: decode(title),
    published,
    isShort: url.includes("/shorts/"),
    url,
    thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    views: Number(entry.match(/statistics views="(\d+)"/)?.[1] ?? 0),
  };
}

/** Latest uploads from the channel's public RSS feed. Returns [] if YouTube is unreachable. */
export async function getVideos(limit = 8): Promise<Video[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(FEED);
    if (!res.ok) return [];
    const xml = await res.text();
    return xml
      .split("<entry>")
      .slice(1)
      .map(parseEntry)
      .filter((v): v is Video => v !== null)
      .slice(0, limit);
  } catch {
    return [];
  }
}
