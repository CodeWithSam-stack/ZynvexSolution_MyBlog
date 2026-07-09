import Link from "next/link";
import { MessageCircle, Clock } from "lucide-react";
import { formatDate, readingTime, stripHtml } from "@/lib/utils";

interface PostCardProps {
  post: {
    id: string;
    title: string;
    slug: string;
    summary: string;
    content: string;
    coverImageUrl: string | null;
    publishedAt: string | Date | null;
    author: { name: string; avatarUrl: string | null };
    category: { name: string; slug: string; color: string } | null;
    _count: { comments: number };
  };
  featured?: boolean;
}

const categoryStyles: Record<string, string> = {
  rust: "bg-rust-500 text-white",
  moss: "bg-moss-500 text-white",
};

export default function PostCard({ post, featured = false }: PostCardProps) {
  const catColor = post.category
    ? categoryStyles[post.category.color] || categoryStyles.rust
    : null;

  return (
    <Link
      href={`/post/${post.slug}`}
      className={`group relative block bg-white/70 dark:bg-white/[0.03] rounded-2xl overflow-hidden border border-sepia/12 shadow-soft hover:shadow-lift transition-all duration-300 hover:-translate-y-1 ${
        featured ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {/* corner-fold "bookmark" signature element */}
      <div className="absolute top-0 right-5 w-6 h-9 bg-rust-400 z-10 opacity-90 [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)] group-hover:-translate-y-1 transition-transform duration-300" />

      <div
        className={`relative overflow-hidden bg-moss-100 dark:bg-moss-900/30 ${
          featured ? "h-64 md:h-80" : "h-44"
        }`}
      >
        {post.coverImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-serif text-5xl text-moss-300 dark:text-moss-700 select-none">
              {post.title.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className={`p-5 ${featured ? "md:p-7" : ""}`}>
        {post.category && (
          <span
            className={`inline-block text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full mb-3 ${catColor}`}
          >
            {post.category.name}
          </span>
        )}
        <h3
          className={`font-serif font-semibold text-ink dark:text-ink-light leading-snug mb-2 group-hover:text-rust-500 dark:group-hover:text-rust-300 transition-colors ${
            featured ? "text-2xl md:text-3xl" : "text-lg"
          }`}
        >
          {post.title}
        </h3>
        <p
          className={`text-sepia leading-relaxed mb-4 ${
            featured ? "text-base line-clamp-3" : "text-sm line-clamp-2"
          }`}
        >
          {stripHtml(post.summary)}
        </p>

        <div className="flex items-center justify-between text-xs text-sepia/80">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-moss-200 dark:bg-moss-800 flex items-center justify-center font-serif font-semibold text-moss-700 dark:text-moss-200 text-[11px] overflow-hidden">
              {post.author.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.author.avatarUrl}
                  alt={post.author.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                post.author.name.charAt(0).toUpperCase()
              )}
            </div>
            <span className="font-medium text-sepia">{post.author.name}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {readingTime(post.content)} min
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={11} />
              {post._count.comments}
            </span>
          </div>
        </div>
        {post.publishedAt && (
          <p className="text-[11px] text-sepia/60 mt-2">
            {formatDate(post.publishedAt)}
          </p>
        )}
      </div>
    </Link>
  );
}
