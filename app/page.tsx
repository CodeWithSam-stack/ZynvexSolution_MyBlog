"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PenLine, BookOpen, Sparkles } from "lucide-react";
import PostCard from "@/components/PostCard";
import { useAuthStore } from "@/lib/store";

interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImageUrl: string | null;
  publishedAt: string | null;
  author: { name: string; avatarUrl: string | null };
  category: { name: string; slug: string; color: string } | null;
  _count: { comments: number };
}

interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
  _count: { posts: number };
}

function HomeContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const activeCategory = searchParams.get("category") || "";
  const { user } = useAuthStore();

  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (activeCategory) params.set("category", activeCategory);

      const [postsRes, catsRes] = await Promise.all([
        fetch(`/api/posts?${params.toString()}`),
        fetch("/api/categories"),
      ]);
      const postsData = await postsRes.json();
      const catsData = await catsRes.json();
      setPosts(postsData.posts || []);
      setCategories(catsData.categories || []);
      setLoading(false);
    }
    load();
  }, [search, activeCategory]);

  const isFiltered = Boolean(search || activeCategory);
  const [featured, ...rest] = posts;

  return (
    <div>
      {/* Hero */}
      {!isFiltered && (
        <section className="relative overflow-hidden border-b border-sepia/12">
          <div className="max-w-6xl mx-auto px-5 pt-16 pb-20 md:pt-24 md:pb-28">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-moss-600 dark:text-moss-300 bg-moss-50 dark:bg-moss-900/30 px-3 py-1.5 rounded-full mb-6 animate-fade-up">
                <Sparkles size={12} />
                A space to write, freely
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.08] text-ink dark:text-ink-light mb-6 animate-fade-up [animation-delay:0.08s]">
                Stories worth
                <br />
                <span className="text-rust-500 italic">keeping.</span>
              </h1>
              <p className="text-lg text-sepia leading-relaxed mb-8 max-w-lg animate-fade-up [animation-delay:0.16s]">
                MyBlog is a personal corner of the internet — write about
                anything, sort your thoughts into categories, and let
                readers leave a note in the margins.
              </p>
              <div className="flex flex-wrap items-center gap-3 animate-fade-up [animation-delay:0.24s]">
                {user ? (
                  <Link
                    href="/dashboard/new"
                    className="flex items-center gap-2 bg-rust-500 hover:bg-rust-600 text-white font-medium px-6 py-3 rounded-full transition-colors shadow-soft"
                  >
                    <PenLine size={16} />
                    Write your first post
                  </Link>
                ) : (
                  <Link
                    href="/register"
                    className="flex items-center gap-2 bg-rust-500 hover:bg-rust-600 text-white font-medium px-6 py-3 rounded-full transition-colors shadow-soft"
                  >
                    <PenLine size={16} />
                    Start writing
                  </Link>
                )}
                <a
                  href="#posts"
                  className="flex items-center gap-2 border border-sepia/25 hover:border-sepia/40 text-ink dark:text-ink-light font-medium px-6 py-3 rounded-full transition-colors"
                >
                  <BookOpen size={16} />
                  Browse stories
                </a>
              </div>
            </div>
          </div>
          {/* decorative floating page corner */}
          <div className="hidden lg:block absolute -right-16 top-16 w-72 h-72 rounded-full bg-moss-100/60 dark:bg-moss-900/20 blur-3xl" />
          <div className="hidden lg:block absolute right-24 top-28 w-40 h-52 bg-white dark:bg-white/5 rounded-lg shadow-lift rotate-6 border border-sepia/10" />
          <div className="hidden lg:block absolute right-44 top-40 w-40 h-52 bg-rust-50 dark:bg-rust-900/10 rounded-lg shadow-card -rotate-3 border border-sepia/10" />
        </section>
      )}

      <section id="posts" className="max-w-6xl mx-auto px-5 py-14">
        {/* Category filter pills */}
        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <Link
              href="/"
              className={`text-sm font-medium px-4 py-1.5 rounded-full border transition-colors ${
                !activeCategory
                  ? "bg-ink text-paper border-ink dark:bg-ink-light dark:text-ink-dark dark:border-ink-light"
                  : "border-sepia/25 text-sepia hover:border-sepia/50"
              }`}
            >
              All stories
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/?category=${cat.slug}`}
                className={`text-sm font-medium px-4 py-1.5 rounded-full border transition-colors ${
                  activeCategory === cat.slug
                    ? "bg-ink text-paper border-ink dark:bg-ink-light dark:text-ink-dark dark:border-ink-light"
                    : "border-sepia/25 text-sepia hover:border-sepia/50"
                }`}
              >
                {cat.name}{" "}
                <span className="opacity-60">({cat._count.posts})</span>
              </Link>
            ))}
          </div>
        )}

        {isFiltered && (
          <p className="text-sepia mb-8 text-sm">
            {search && (
              <>
                Showing results for{" "}
                <span className="font-semibold text-ink dark:text-ink-light">
                  &ldquo;{search}&rdquo;
                </span>
              </>
            )}
            {search && activeCategory && " in "}
            {activeCategory && (
              <span className="font-semibold text-ink dark:text-ink-light">
                {categories.find((c) => c.slug === activeCategory)?.name}
              </span>
            )}
            {" — "}
            {posts.length} {posts.length === 1 ? "post" : "posts"} found
          </p>
        )}

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-sepia/5 animate-pulse"
              />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-cream dark:bg-white/5 flex items-center justify-center mx-auto mb-5">
              <BookOpen size={22} className="text-sepia" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-ink dark:text-ink-light mb-2">
              {isFiltered ? "No stories match yet" : "No stories published yet"}
            </h3>
            <p className="text-sepia text-sm max-w-sm mx-auto">
              {isFiltered
                ? "Try a different search term or browse all stories instead."
                : "Be the first to share something — every blog starts with one post."}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-stagger">
            {!isFiltered && featured && (
              <PostCard post={featured} featured />
            )}
            {(isFiltered ? posts : rest).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-5 py-20" />}>
      <HomeContent />
    </Suspense>
  );
}
