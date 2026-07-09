// Small helper functions used all over the app.

import { format, formatDistanceToNow } from "date-fns";

// Turns "My First Blog Post!" into "my-first-blog-post"
// so it can be used safely in a URL like /post/my-first-blog-post
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // remove anything that's not a letter/number/space/dash
    .replace(/[\s_]+/g, "-") // spaces -> dashes
    .replace(/-+/g, "-"); // collapse multiple dashes
}

// Adds a short random suffix to a slug so two posts with the same
// title don't collide, e.g. "my-post" and "my-post-4f8a"
export function makeUniqueSlug(text: string): string {
  const base = slugify(text);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base}-${suffix}`;
}

// Nicely formats a date, e.g. "July 8, 2026"
export function formatDate(date: Date | string): string {
  return format(new Date(date), "MMMM d, yyyy");
}

// "3 days ago", "2 hours ago", etc. — used for comments
export function timeAgo(date: Date | string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

// Rough reading time estimate based on average reading speed (200 wpm)
export function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

// Strips HTML tags for use in previews/summaries where plain text is needed
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

// Combines class names, skipping any falsy values.
// Usage: cn("base-class", isActive && "active-class")
export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
