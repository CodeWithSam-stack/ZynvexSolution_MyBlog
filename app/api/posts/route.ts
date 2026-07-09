import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { postSchema } from "@/lib/validation";
import { makeUniqueSlug } from "@/lib/utils";

// GET /api/posts
// Supports query params: ?search=...&category=...&mine=true&status=...
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim();
    const category = searchParams.get("category"); // category slug
    const mine = searchParams.get("mine") === "true";
    const status = searchParams.get("status"); // "draft" | "published"

    const where: any = {};

    if (mine) {
      // "mine=true" is used by the dashboard, which needs to see the
      // logged-in user's own drafts too, not just published posts.
      const user = await getCurrentUser();
      if (!user) {
        return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
      }
      where.authorId = user.id;
      if (status) where.status = status;
    } else {
      // Public post list — only ever show published posts.
      where.status = "published";
    }

    if (category) {
      where.category = { slug: category };
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { summary: { contains: search } },
      ];
    }

    const posts = await prisma.post.findMany({
      where,
      orderBy: mine ? { updatedAt: "desc" } : { publishedAt: "desc" },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        category: { select: { id: true, name: true, slug: true, color: true } },
        _count: { select: { comments: true } },
      },
    });

    return NextResponse.json({ posts });
  } catch (error) {
    console.error("Get posts error:", error);
    return NextResponse.json(
      { error: "Failed to load posts" },
      { status: 500 }
    );
  }
}

// POST /api/posts — create a new post (must be logged in)
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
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

    const slug = makeUniqueSlug(title);

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        summary,
        content,
        coverImageUrl: coverImageUrl || null,
        status,
        publishedAt: status === "published" ? new Date() : null,
        authorId: user.id,
        categoryId: categoryId || null,
      },
      include: {
        author: { select: { id: true, name: true, avatarUrl: true } },
        category: true,
      },
    });

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error("Create post error:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}
