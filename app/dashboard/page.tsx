"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  PenLine,
  FileText,
  Send,
  FolderOpen,
  Pencil,
  Trash2,
  Eye,
  Loader2,
} from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";

interface MyPost {
  id: string;
  title: string;
  slug: string;
  status: string;
  updatedAt: string;
  category: { name: string } | null;
  _count: { comments: number };
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading } = useAuthStore();
  const [posts, setPosts] = useState<MyPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    async function load() {
      setLoading(true);
      const res = await fetch("/api/posts?mine=true");
      const data = await res.json();
      setPosts(data.posts || []);
      setLoading(false);
    }
    load();
  }, [user]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this post? This can't be undone.")) return;
    setDeletingId(id);
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } else {
      alert("Couldn't delete the post. Please try again.");
    }
    setDeletingId(null);
  }

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sepia" size={24} />
      </div>
    );
  }

  const published = posts.filter((p) => p.status === "published");
  const drafts = posts.filter((p) => p.status === "draft");
  const categoriesUsed = new Set(
    posts.filter((p) => p.category).map((p) => p.category!.name)
  ).size;

  const visiblePosts =
    filter === "all"
      ? posts
      : posts.filter((p) => p.status === filter);

  return (
    <div className="max-w-5xl mx-auto px-5 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-light">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="text-sepia text-sm mt-1">
            Here&apos;s what&apos;s happening with your writing.
          </p>
        </div>
        <Link
          href="/dashboard/new"
          className="flex items-center gap-2 bg-rust-500 hover:bg-rust-600 text-white font-medium px-5 py-2.5 rounded-full transition-colors shadow-soft w-fit"
        >
          <PenLine size={15} />
          New post
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <StatCard icon={<FileText size={17} />} label="Total posts" value={posts.length} color="ink" />
        <StatCard icon={<Send size={17} />} label="Published" value={published.length} color="moss" />
        <StatCard icon={<Pencil size={17} />} label="Drafts" value={drafts.length} color="rust" />
        <StatCard icon={<FolderOpen size={17} />} label="Categories used" value={categoriesUsed} color="ink" />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 mb-6 border-b border-sepia/15">
        {(["all", "published", "draft"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2.5 text-sm font-medium capitalize border-b-2 -mb-px transition-colors ${
              filter === f
                ? "border-rust-500 text-ink dark:text-ink-light"
                : "border-transparent text-sepia hover:text-ink dark:hover:text-ink-light"
            }`}
          >
            {f === "all" ? "All posts" : f + "s"}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-sepia/5 animate-pulse" />
          ))}
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-sepia/25 rounded-2xl">
          <p className="font-serif text-lg text-ink dark:text-ink-light mb-1">
            {filter === "all" ? "No posts yet" : `No ${filter}s yet`}
          </p>
          <p className="text-sm text-sepia mb-5">
            Every great blog starts with a single post.
          </p>
          <Link
            href="/dashboard/new"
            className="inline-flex items-center gap-2 bg-rust-500 hover:bg-rust-600 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            <PenLine size={14} /> Write your first post
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {visiblePosts.map((post) => (
            <div
              key={post.id}
              className="flex items-center justify-between gap-4 bg-white/70 dark:bg-white/[0.03] border border-sepia/12 rounded-xl px-5 py-4 hover:shadow-soft transition-shadow"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                      post.status === "published"
                        ? "bg-moss-100 text-moss-700 dark:bg-moss-900/40 dark:text-moss-300"
                        : "bg-cream text-sepia dark:bg-white/5"
                    }`}
                  >
                    {post.status}
                  </span>
                  {post.category && (
                    <span className="text-xs text-sepia">{post.category.name}</span>
                  )}
                </div>
                <h3 className="font-serif font-medium text-ink dark:text-ink-light truncate">
                  {post.title}
                </h3>
                <p className="text-xs text-sepia/70 mt-0.5">
                  Updated {formatDate(post.updatedAt)} · {post._count.comments} comments
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {post.status === "published" && (
                  <Link
                    href={`/post/${post.slug}`}
                    className="p-2 text-sepia hover:text-moss-600 hover:bg-moss-50 dark:hover:bg-moss-900/20 rounded-lg transition-colors"
                    title="View post"
                  >
                    <Eye size={16} />
                  </Link>
                )}
                <Link
                  href={`/dashboard/edit/${post.id}`}
                  className="p-2 text-sepia hover:text-rust-500 hover:bg-rust-50 dark:hover:bg-rust-900/20 rounded-lg transition-colors"
                  title="Edit post"
                >
                  <Pencil size={16} />
                </Link>
                <button
                  onClick={() => handleDelete(post.id)}
                  disabled={deletingId === post.id}
                  className="p-2 text-sepia hover:text-rust-600 hover:bg-rust-50 dark:hover:bg-rust-900/20 rounded-lg transition-colors disabled:opacity-50"
                  title="Delete post"
                >
                  {deletingId === post.id ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Trash2 size={16} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: "ink" | "moss" | "rust";
}) {
  const colorMap = {
    ink: "bg-cream text-ink dark:bg-white/5 dark:text-ink-light",
    moss: "bg-moss-50 text-moss-600 dark:bg-moss-900/30 dark:text-moss-300",
    rust: "bg-rust-50 text-rust-500 dark:bg-rust-900/20 dark:text-rust-300",
  };
  return (
    <div className="bg-white/70 dark:bg-white/[0.03] border border-sepia/12 rounded-xl p-4">
      <div
        className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${colorMap[color]}`}
      >
        {icon}
      </div>
      <p className="font-serif text-2xl font-semibold text-ink dark:text-ink-light">
        {value}
      </p>
      <p className="text-xs text-sepia mt-0.5">{label}</p>
    </div>
  );
}
