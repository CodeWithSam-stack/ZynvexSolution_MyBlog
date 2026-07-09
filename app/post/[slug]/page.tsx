import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Clock, ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatDate, readingTime, stripHtml } from "@/lib/utils";
import CommentSection from "@/components/CommentSection";

async function getPost(slug: string) {
  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      author: { select: { id: true, name: true, avatarUrl: true, bio: true } },
      category: { select: { name: true, slug: true, color: true } },
      _count: { select: { comments: true } },
    },
  });
  return post;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: stripHtml(post.summary),
    openGraph: {
      title: post.title,
      description: stripHtml(post.summary),
      images: post.coverImageUrl ? [post.coverImageUrl] : [],
      type: "article",
    },
  };
}

const categoryStyles: Record<string, string> = {
  rust: "bg-rust-500 text-white",
  moss: "bg-moss-500 text-white",
};

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);

  if (!post || post.status !== "published") {
    notFound();
  }

  const catColor = post.category
    ? categoryStyles[post.category.color] || categoryStyles.rust
    : null;

  return (
    <article className="max-w-3xl mx-auto px-5 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-sepia hover:text-ink dark:hover:text-ink-light transition-colors mb-8"
      >
        <ArrowLeft size={14} /> Back to all stories
      </Link>

      <header className="mb-8">
        {post.category && (
          <Link href={`/?category=${post.category.slug}`}>
            <span
              className={`inline-block text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full mb-4 ${catColor}`}
            >
              {post.category.name}
            </span>
          </Link>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.1] text-ink dark:text-ink-light mb-5">
          {post.title}
        </h1>
        <p className="text-lg text-sepia leading-relaxed mb-6">
          {stripHtml(post.summary)}
        </p>

        <div className="flex items-center gap-3 pb-6 border-b border-sepia/15">
          <div className="w-10 h-10 rounded-full bg-moss-100 dark:bg-moss-800 flex items-center justify-center font-serif font-semibold text-moss-700 dark:text-moss-200 overflow-hidden">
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
          <div>
            <p className="text-sm font-medium text-ink dark:text-ink-light">
              {post.author.name}
            </p>
            <div className="flex items-center gap-2 text-xs text-sepia/80">
              <span>{post.publishedAt && formatDate(post.publishedAt)}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={11} />
                {readingTime(post.content)} min read
              </span>
            </div>
          </div>
        </div>
      </header>

      {post.coverImageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.coverImageUrl}
          alt={post.title}
          className="w-full h-auto rounded-2xl shadow-card mb-10 max-h-[480px] object-cover"
        />
      )}

      <div
        className="prose-editorial"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {post.author.bio && (
        <div className="mt-12 bg-cream dark:bg-white/5 rounded-2xl p-6 flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-moss-100 dark:bg-moss-800 flex items-center justify-center font-serif font-semibold text-moss-700 dark:text-moss-200 overflow-hidden shrink-0">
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
          <div>
            <p className="text-xs uppercase tracking-wide text-sepia/70 font-semibold mb-1">
              Written by
            </p>
            <p className="font-serif font-semibold text-ink dark:text-ink-light mb-1">
              {post.author.name}
            </p>
            <p className="text-sm text-sepia leading-relaxed">{post.author.bio}</p>
          </div>
        </div>
      )}

      <CommentSection postId={post.id} />
    </article>
  );
}
