import type { MediaClip } from "./motion";

const clip = (name: string): MediaClip => ({
  video: `/home/service-${name}.mp4`,
  poster: `/home/service-${name}.jpg`,
});

/** GrowthZee's own video for each service, keyed by the service page's URL. */
export const serviceClips: Record<string, MediaClip> = {
  "/performance-marketing": clip("performance"),
  "/social-media-management": clip("social"),
  "/ecommerce-management": clip("ecommerce"),
  // Wide clips with text near the edges: show the whole frame on a matching background
  "/website-design": { ...clip("website"), containOn: "#edf2ee" },
  "/seo": { ...clip("seo"), containOn: "#ebebeb" },
};
