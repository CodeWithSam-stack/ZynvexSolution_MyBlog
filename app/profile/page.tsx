"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ImagePlus } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { FormField, FormTextarea } from "@/components/FormField";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoading, setUser } = useAuthStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
    if (user) {
      setName(user.name);
      setBio(user.bio || "");
      setAvatarUrl(user.avatarUrl || "");
    }
  }, [isLoading, user, router]);

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) setAvatarUrl(data.url);
      else alert(data.error || "Upload failed");
    } catch {
      alert("Upload failed. Please try again.");
    }
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters");
      return;
    }

    setSubmitting(true);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        bio: bio.trim(),
        avatarUrl: avatarUrl || null,
      }),
    });
    const data = await res.json();

    if (res.ok) {
      setUser(data.user);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(data.error || "Something went wrong");
    }
    setSubmitting(false);
  }

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sepia" size={24} />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-5 py-12">
      <h1 className="font-serif text-3xl font-semibold text-ink dark:text-ink-light mb-1">
        Edit profile
      </h1>
      <p className="text-sepia text-sm mb-8">
        This is how you&apos;ll appear on your posts and comments.
      </p>

      <form onSubmit={handleSubmit}>
        {error && (
          <div className="mb-4 text-sm text-rust-600 bg-rust-50 dark:bg-rust-900/20 border border-rust-200 dark:border-rust-800/40 rounded-lg px-3.5 py-2.5">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 text-sm text-moss-700 bg-moss-50 dark:bg-moss-900/20 border border-moss-200 dark:border-moss-800/40 rounded-lg px-3.5 py-2.5">
            Profile updated successfully
          </div>
        )}

        <div className="flex items-center gap-4 mb-6">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative w-20 h-20 rounded-full bg-moss-100 dark:bg-moss-800 flex items-center justify-center font-serif font-semibold text-2xl text-moss-700 dark:text-moss-200 overflow-hidden cursor-pointer group shrink-0"
          >
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
              name.charAt(0).toUpperCase() || "?"
            )}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-colors">
              {uploading ? (
                <Loader2 size={18} className="animate-spin text-white" />
              ) : (
                <ImagePlus
                  size={18}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              )}
            </div>
          </div>
          <div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-sm font-medium text-moss-600 dark:text-moss-300 hover:underline"
            >
              Change photo
            </button>
            <p className="text-xs text-sepia/70 mt-0.5">JPG, PNG, WEBP, or GIF</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleAvatarUpload}
            className="hidden"
          />
        </div>

        <FormField
          id="name"
          label="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <FormField id="email" label="Email" value={user.email} disabled className="opacity-60" />
        <FormTextarea
          id="bio"
          label="Bio"
          rows={4}
          placeholder="Tell readers a bit about yourself..."
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
        <p className="text-xs text-sepia/70 -mt-2 mb-5">{bio.length}/300</p>

        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 bg-rust-500 hover:bg-rust-600 disabled:opacity-60 text-white font-medium px-6 py-2.5 rounded-full transition-colors shadow-soft"
        >
          {submitting && <Loader2 size={15} className="animate-spin" />}
          Save changes
        </button>
      </form>
    </div>
  );
}
