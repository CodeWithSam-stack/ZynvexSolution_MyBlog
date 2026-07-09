"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, Send, Trash2, MessageCircle } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { timeAgo } from "@/lib/utils";

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; name: string; avatarUrl: string | null };
}

export default function CommentSection({ postId }: { postId: string }) {
  const { user } = useAuthStore();
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/posts/${postId}/comments`)
      .then((r) => r.json())
      .then((d) => {
        setComments(d.comments || []);
        setLoading(false);
      });
  }, [postId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (text.trim().length === 0) return;

    setPosting(true);
    const res = await fetch(`/api/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text.trim() }),
    });
    const data = await res.json();

    if (res.ok) {
      setComments((prev) => [data.comment, ...prev]);
      setText("");
    } else {
      setError(data.error || "Couldn't post your comment");
    }
    setPosting(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this comment?")) return;
    setDeletingId(id);
    const res = await fetch(`/api/comments/${id}`, { method: "DELETE" });
    if (res.ok) {
      setComments((prev) => prev.filter((c) => c.id !== id));
    }
    setDeletingId(null);
  }

  return (
    <div className="mt-16 pt-10 border-t border-sepia/15">
      <h2 className="font-serif text-2xl font-semibold text-ink dark:text-ink-light mb-6 flex items-center gap-2">
        <MessageCircle size={20} />
        {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
      </h2>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-moss-100 dark:bg-moss-800 flex items-center justify-center font-serif font-semibold text-moss-700 dark:text-moss-200 text-sm shrink-0 overflow-hidden">
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user.name.charAt(0).toUpperCase()
              )}
            </div>
            <div className="flex-1">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add to the conversation..."
                rows={3}
                className="w-full bg-white dark:bg-white/5 border border-sepia/20 rounded-xl px-3.5 py-2.5 text-sm placeholder:text-sepia/50 focus:outline-none focus:ring-2 focus:ring-moss-400/40 focus:border-moss-400 resize-none mb-2"
              />
              {error && <p className="text-xs text-rust-500 mb-2">{error}</p>}
              <button
                type="submit"
                disabled={posting || text.trim().length === 0}
                className="flex items-center gap-1.5 bg-moss-500 hover:bg-moss-600 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
              >
                {posting ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Send size={13} />
                )}
                Post comment
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-cream dark:bg-white/5 rounded-xl px-5 py-4 mb-8 text-sm text-sepia">
          <Link href="/login" className="text-moss-600 dark:text-moss-300 font-medium hover:underline">
            Log in
          </Link>{" "}
          to join the conversation.
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-sepia/5 animate-pulse" />
          ))}
        </div>
      ) : comments.length === 0 ? (
        <p className="text-sm text-sepia italic">
          No comments yet — be the first to share your thoughts.
        </p>
      ) : (
        <div className="space-y-5">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <div className="w-9 h-9 rounded-full bg-moss-100 dark:bg-moss-800 flex items-center justify-center font-serif font-semibold text-moss-700 dark:text-moss-200 text-sm shrink-0 overflow-hidden">
                {comment.author.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={comment.author.avatarUrl}
                    alt={comment.author.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  comment.author.name.charAt(0).toUpperCase()
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm text-ink dark:text-ink-light">
                    {comment.author.name}
                  </span>
                  <span className="text-xs text-sepia/70">
                    {timeAgo(comment.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-sepia mt-0.5 whitespace-pre-wrap break-words">
                  {comment.content}
                </p>
              </div>
              {user?.id === comment.author.id && (
                <button
                  onClick={() => handleDelete(comment.id)}
                  disabled={deletingId === comment.id}
                  className="text-sepia/50 hover:text-rust-500 transition-colors shrink-0 h-fit p-1"
                  title="Delete comment"
                >
                  {deletingId === comment.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
