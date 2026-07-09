"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, X, Plus } from "lucide-react";
import { FormField, FormTextarea } from "@/components/FormField";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface PostEditorProps {
  mode: "create" | "edit";
  postId?: string;
  initialData?: {
    title: string;
    summary: string;
    content: string;
    categoryId: string | null;
    coverImageUrl: string | null;
    status: string;
  };
}

export default function PostEditor({ mode, postId, initialData }: PostEditorProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(initialData?.title || "");
  const [summary, setSummary] = useState(initialData?.summary || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [categoryId, setCategoryId] = useState(initialData?.categoryId || "");
  const [coverImageUrl, setCoverImageUrl] = useState(
    initialData?.coverImageUrl || ""
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [showNewCategory, setShowNewCategory] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState<"draft" | "published" | null>(
    null
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []));
  }, []);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) {
        setCoverImageUrl(data.url);
      } else {
        alert(data.error || "Upload failed");
      }
    } catch {
      alert("Upload failed. Please try again.");
    }
    setUploading(false);
  }

  async function handleAddCategory() {
    const name = newCategoryName.trim();
    if (name.length < 2) return;
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const data = await res.json();
    if (res.ok) {
      setCategories((prev) => {
        const exists = prev.find((c) => c.id === data.category.id);
        return exists ? prev : [...prev, data.category];
      });
      setCategoryId(data.category.id);
      setNewCategoryName("");
      setShowNewCategory(false);
    }
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (title.trim().length < 3) newErrors.title = "Title must be at least 3 characters";
    if (summary.trim().length < 10)
      newErrors.summary = "Summary must be at least 10 characters";
    if (content.trim().length < 20)
      newErrors.content = "Post content is too short — add a bit more";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(status: "draft" | "published") {
    setServerError("");
    if (!validate()) return;

    setSubmitting(status);
    const payload = {
      title: title.trim(),
      summary: summary.trim(),
      content: content.trim(),
      categoryId: categoryId || null,
      coverImageUrl: coverImageUrl || null,
      status,
    };

    try {
      const url = mode === "create" ? "/api/posts" : `/api/posts/${postId}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error || "Something went wrong");
        setSubmitting(null);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setServerError("Couldn't reach the server. Please try again.");
      setSubmitting(null);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-12">
      <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-light mb-1">
        {mode === "create" ? "Write a new post" : "Edit post"}
      </h1>
      <p className="text-sepia text-sm mb-8">
        {mode === "create"
          ? "Share your thoughts with the world — or save it as a draft for later."
          : "Make your changes, then save as a draft or publish."}
      </p>

      {serverError && (
        <div className="mb-5 text-sm text-rust-600 bg-rust-50 dark:bg-rust-900/20 border border-rust-200 dark:border-rust-800/40 rounded-lg px-3.5 py-2.5">
          {serverError}
        </div>
      )}

      {/* Cover image */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-ink dark:text-ink-light mb-1.5">
          Cover image
        </label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="relative h-52 rounded-xl border-2 border-dashed border-sepia/25 hover:border-moss-400 transition-colors cursor-pointer overflow-hidden bg-white/50 dark:bg-white/5 flex items-center justify-center group"
        >
          {coverImageUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImageUrl}
                alt="Cover"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCoverImageUrl("");
                }}
                className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1.5 hover:bg-black/80"
              >
                <X size={14} />
              </button>
            </>
          ) : uploading ? (
            <Loader2 size={22} className="animate-spin text-sepia" />
          ) : (
            <div className="text-center text-sepia">
              <ImagePlus size={22} className="mx-auto mb-2" />
              <p className="text-sm">Click to upload a cover image</p>
              <p className="text-xs text-sepia/60 mt-0.5">JPG, PNG, WEBP, or GIF — up to 5MB</p>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>

      <FormField
        id="title"
        label="Title"
        placeholder="Give your post a compelling title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
      />

      <FormTextarea
        id="summary"
        label="Short summary"
        placeholder="A one or two sentence teaser that shows up on the blog list"
        rows={2}
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
        error={errors.summary}
      />

      {/* Category picker */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-ink dark:text-ink-light mb-1.5">
          Category
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryId(cat.id === categoryId ? "" : cat.id)}
              className={`text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
                categoryId === cat.id
                  ? "bg-moss-500 border-moss-500 text-white"
                  : "border-sepia/25 text-sepia hover:border-sepia/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
          {showNewCategory ? (
            <div className="flex items-center gap-1.5">
              <input
                autoFocus
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddCategory())}
                placeholder="Category name"
                className="text-sm px-3 py-1.5 rounded-full border border-sepia/25 focus:outline-none focus:ring-2 focus:ring-moss-400/40 bg-white dark:bg-white/5 w-32"
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="text-sm px-2.5 py-1.5 bg-ink dark:bg-ink-light text-paper dark:text-ink-dark rounded-full"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowNewCategory(false)}
                className="text-sepia p-1"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowNewCategory(true)}
              className="flex items-center gap-1 text-sm px-3.5 py-1.5 rounded-full border border-dashed border-sepia/30 text-sepia hover:border-sepia/50"
            >
              <Plus size={13} /> New category
            </button>
          )}
        </div>
      </div>

      <FormTextarea
        id="content"
        label="Post content"
        placeholder="Write your story here... You can use basic HTML tags like <p>, <b>, <i>, <blockquote>, and <h2> if you'd like extra formatting."
        rows={14}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        error={errors.content}
      />
      <p className="text-xs text-sepia/70 -mt-3 mb-6">
        Tip: separate paragraphs with a blank line, or wrap them in{" "}
        <code className="bg-cream dark:bg-white/10 px-1 rounded">&lt;p&gt;...&lt;/p&gt;</code> tags for full control.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-sepia/12">
        <button
          type="button"
          onClick={() => handleSubmit("draft")}
          disabled={submitting !== null}
          className="w-full sm:w-auto flex items-center justify-center gap-2 border border-sepia/25 hover:border-sepia/40 text-ink dark:text-ink-light font-medium px-6 py-2.5 rounded-full transition-colors disabled:opacity-60"
        >
          {submitting === "draft" && <Loader2 size={15} className="animate-spin" />}
          Save as draft
        </button>
        <button
          type="button"
          onClick={() => handleSubmit("published")}
          disabled={submitting !== null}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-rust-500 hover:bg-rust-600 text-white font-medium px-6 py-2.5 rounded-full transition-colors shadow-soft disabled:opacity-60"
        >
          {submitting === "published" && <Loader2 size={15} className="animate-spin" />}
          Publish post
        </button>
      </div>
    </div>
  );
}
