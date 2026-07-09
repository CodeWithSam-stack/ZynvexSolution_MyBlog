"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import PostEditor from "@/components/PostEditor";

interface PostData {
  title: string;
  summary: string;
  content: string;
  categoryId: string | null;
  coverImageUrl: string | null;
  status: string;
  authorId: string;
}

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;
  const { user, isLoading } = useAuthStore();

  const [post, setPost] = useState<PostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [forbidden, setForbidden] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [isLoading, user, router]);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const res = await fetch(`/api/posts/${postId}`);
      if (res.status === 404) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (data.post.author.id !== user!.id) {
        setForbidden(true);
        setLoading(false);
        return;
      }
      setPost({
        title: data.post.title,
        summary: data.post.summary,
        content: data.post.content,
        categoryId: data.post.categoryId,
        coverImageUrl: data.post.coverImageUrl,
        status: data.post.status,
        authorId: data.post.author.id,
      });
      setLoading(false);
    }
    load();
  }, [user, postId]);

  if (isLoading || !user || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sepia" size={24} />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="text-center py-24">
        <p className="font-serif text-xl text-ink dark:text-ink-light">
          Post not found
        </p>
      </div>
    );
  }

  if (forbidden) {
    return (
      <div className="text-center py-24">
        <p className="font-serif text-xl text-ink dark:text-ink-light">
          You can only edit your own posts
        </p>
      </div>
    );
  }

  return <PostEditor mode="edit" postId={postId} initialData={post!} />;
}
