import type { CollectionEntry } from "astro:content";
import { BLOG_PATH } from "@/content.config";
import config from "@/config";

export function postFolder(post: CollectionEntry<"posts">) {
  return post.filePath?.split(`${BLOG_PATH}/`)[1]?.split("/")[0];
}

export function isDraft(post: CollectionEntry<"posts">) {
  return postFolder(post) === "_drafts";
}

/**
 * Determines whether a post is eligible to be listed/rendered.
 *
 * - Excludes drafts always
 * - In production, excludes scheduled posts until `pubDatetime` minus the configured margin
 * - In dev, always shows non-draft posts to make authoring easier
 */
export function postFilter(post: CollectionEntry<"posts">) {
  const { data } = post;
  const isPublishTimePassed =
    Date.now() >
    new Date(data.pubDatetime).getTime() - config.posts.scheduledPostMargin;
  return !isDraft(post) && (import.meta.env.DEV || isPublishTimePassed);
}
