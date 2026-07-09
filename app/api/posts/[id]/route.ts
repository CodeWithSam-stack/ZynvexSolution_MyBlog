import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { postSchema } from "@/lib/validation";

// GET /api/posts/[id] — fetch a single post by its id.
// Used by the "edit post" page to pre-fill the form.
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const post = await prisma.post.findUnique({
      where: { id: params.id },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true, bio: true } },
        category: true,
      },
    });

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json({ post });
  } catch (error) {
    console.error("Get post error:", error);
    return NextResponse.json(
      { error: "Failed to load post" },
      { status: 500 }
    );
  }
}

// PUT /api/posts/[id] — update a post (only the author can do this)
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const existing = await prisma.post.findUnique({
      where: { id: params.id },
      select: { authorId: true, status: true, publishedAt: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (existing.authorId !== user.id) {
      return NextResponse.json(
        { error: "You can only edit your own posts" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const result = postSchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.errors[0];
      return NextResponse.json(
        { error: firstError?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const { title, summary, content, categoryId, coverImageUrl, status } =
      result.data;

    // Only set publishedAt the FIRST time a post goes from draft -> published.
    // If it was already published before, keep the original publish date.
    const publishedAt =
      status === "published"
        ? existing.publishedAt || new Date()
        : null;

    const post = await prisma.post.update({
      where: { id: params.id },
      data: {
        title,
        summary,
        content,
        categoryId: categoryId || null,
        coverImageUrl: coverImageUrl || null,
        status,
        publishedAt,
      },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        category: true,
      },
    });

    return NextResponse.json({ post });
  } catch (error) {
    console.error("Update post error:", error);
    return NextResponse.json(
      { error: "Failed to update post" },
      { status: 500 }
    );
  }
}

// DELETE /api/posts/[id] — delete a post (only the author can do this)
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const existing = await prisma.post.findUnique({
      where: { id: params.id },
      select: { authorId: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (existing.authorId !== user.id) {
      return NextResponse.json(
        { error: "You can only delete your own posts" },
        { status: 403 }
      );
    }

    // Comments on this post are removed automatically because of
    // `onDelete: Cascade` in schema.prisma.
    await prisma.post.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete post error:", error);
    return NextResponse.json(
      { error: "Failed to delete post" },
      { status: 500 }
    );
  }
}
