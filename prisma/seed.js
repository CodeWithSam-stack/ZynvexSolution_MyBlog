// This script fills your empty database with example content, so the
// site looks alive the moment you open it — a demo user, a few
// categories, some published posts, and a couple of comments.
//
// Run it with: npm run seed
//
// It's completely safe to run more than once — it checks for existing
// data first, so it won't create duplicates.

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

function uniqueSlug(text) {
  return `${slugify(text)}-${Math.random().toString(36).slice(2, 6)}`;
}

async function main() {
  console.log("Seeding database...\n");

  // ---- Demo user ----
  const existingUser = await prisma.user.findUnique({
    where: { email: "demo@myblog.com" },
  });

  let user;
  if (existingUser) {
    console.log("Demo user already exists, skipping creation.");
    user = existingUser;
  } else {
    const hashedPassword = await bcrypt.hash("password123", 10);
    user = await prisma.user.create({
      data: {
        name: "Samrina Manahil",
        email: "demo@myblog.com",
        password: hashedPassword,
        bio: "Software engineering student who loves writing about travel, tech, and everything in between.",
      },
    });
    console.log("Created demo user -> email: demo@myblog.com | password: password123");
  }

  // ---- Categories ----
  const categoryData = [
    { name: "Travel", color: "rust" },
    { name: "Technology", color: "moss" },
    { name: "Personal", color: "rust" },
    { name: "Culture", color: "moss" },
  ];

  const categories = {};
  for (const cat of categoryData) {
    const slug = slugify(cat.name);
    const existing = await prisma.category.findUnique({ where: { slug } });
    categories[cat.name] = existing
      ? existing
      : await prisma.category.create({
          data: { name: cat.name, slug, color: cat.color },
        });
  }
  console.log(`Ensured ${categoryData.length} categories exist.`);

  // ---- Posts ----
  const existingPostCount = await prisma.post.count({
    where: { authorId: user.id },
  });

  if (existingPostCount > 0) {
    console.log(
      `Demo user already has ${existingPostCount} post(s), skipping post creation.`
    );
  } else {
    const posts = [
      {
        title: "Wandering Through the Ruins of Taxila",
        summary:
          "A quiet morning among 2,000-year-old stones, and what they taught me about how history stays with a place.",
        content: `<p>There's a particular kind of silence that settles over Taxila in the early morning, before the tour buses arrive and the heat sets in. Walking through the Dharmarajika stupa complex, it's hard not to feel like time folds in on itself a little — Buddhist monks once walked these same stone paths nearly two thousand years ago.</p><p>What struck me most wasn't the scale of the ruins, though the monasteries and stupas are genuinely impressive, but the small details. A worn groove in a stone step. A carved niche that once held an offering. These are the kinds of things that don't make it into textbooks, but they're the parts that make history feel real rather than abstract.</p><h2>Why it's worth the trip</h2><p>Taxila sits at a crossroads that shaped centuries of trade, learning, and cultural exchange along the ancient Silk Road. If you're anywhere near Islamabad or Rawalpindi, it's an easy half-day trip and one that's genuinely worth the dust on your shoes.</p><blockquote>Some places don't need to be dramatic to be unforgettable. They just need to be old enough to remember things we've forgotten.</blockquote><p>I left with more questions than I arrived with, which felt like exactly the right way to leave a place like this.</p>`,
        category: "Travel",
        coverImageUrl: null,
      },
      {
        title: "Why I Switched My Side Projects to SQLite",
        summary:
          "After one too many deployment headaches, I stopped fighting cloud databases for small projects — and I'm not going back.",
        content: `<p>For a long time, every side project I started began the same way: sign up for a database provider, generate API keys, configure environment variables, and hope the free tier didn't quietly expire while I wasn't looking. It worked, mostly, but it added friction to the part of building that should feel the lightest — just starting.</p><p>Switching to SQLite for smaller projects changed that completely. No accounts, no network calls to a database provider, no "why is my connection timing out" debugging sessions at 1am. Just a single file, sitting right next to my code, doing exactly what a database should do.</p><h2>What actually changed</h2><p>Setup time for a fresh project went from twenty minutes of account creation to about ninety seconds. Deployment stopped being a two-step process. And because the whole database is just one file, backing it up is as simple as copying it somewhere safe.</p><p>Is it right for every project? No — if you're building something with heavy concurrent traffic, you'll eventually want a proper client-server database. But for learning, prototyping, and most personal projects, it's been the difference between shipping and giving up halfway through.</p>`,
        category: "Technology",
        coverImageUrl: null,
      },
      {
        title: "The Bittersweet Part of Growing Up With Siblings",
        summary:
          "On the strange ache of watching the people you grew up with become their own, separate adults.",
        content: `<p>There's a specific kind of nostalgia that hits when you realize your sibling isn't the person you grew up arguing with over the TV remote anymore. They have their own opinions now, formed somewhere you weren't watching. Their own stresses, their own version of adulthood that doesn't always overlap with yours.</p><p>I think about this most when my sister calls to talk about something happening in her life that I have no context for — a coworker, a decision, a worry — and I realize how much living happens in the gaps between our conversations now.</p><h2>What stays the same</h2><p>And yet. Some things don't change at all. The way she still finishes my sentences. The specific tone of voice she uses when she's about to say something she knows I won't like. The fact that no one else on earth remembers our childhood quite the way she does.</p><p>Growing up doesn't mean growing apart, exactly. It just means the relationship has to be rebuilt, piece by piece, as two different people instead of two kids who happened to share a room.</p>`,
        category: "Personal",
        coverImageUrl: null,
      },
      {
        title: "An Evening Walk Through Peshawar's Old City",
        summary:
          "Copper workshops, century-old havelis, and the smell of fresh naan — notes from one evening in Qissa Khwani Bazaar.",
        content: `<p>Qissa Khwani Bazaar — the "Storytellers' Market" — earns its name honestly. Even now, it's a place built for lingering: narrow lanes packed with copper and brass workshops, the rhythmic clang of hammers on metal, and shopkeepers who seem to know the story behind every building on the street.</p><p>I went in expecting a market. I left with a much better sense of how much history is folded into a single evening walk, if you're willing to slow down and actually look.</p><h2>The details worth noticing</h2><p>The carved wooden balconies on the old havelis, some of them a century or more old. The smell of naan drifting from a tandoor that's clearly been in the same spot for decades. The way conversations in the tea stalls spill out onto the street, unbothered by passersby.</p><p>It's the kind of place where a documentary crew could spend a month and still not capture everything worth capturing. I only had an evening, and it was more than enough to understand why.</p>`,
        category: "Culture",
        coverImageUrl: null,
      },
      {
        title: "Draft: Notes on Learning Next.js as a Beginner",
        summary:
          "An unfinished collection of things I wish someone had told me before I started building with Next.js.",
        content: `<p>This is still a work in progress — collecting thoughts here as I go through the process of actually learning this framework properly instead of just copy-pasting my way through tutorials.</p><p>So far: the App Router took me a minute to wrap my head around, but once it clicked, it clicked hard. More notes coming soon.</p>`,
        category: "Technology",
        coverImageUrl: null,
        status: "draft",
      },
    ];

    for (const p of posts) {
      const status = p.status || "published";
      const post = await prisma.post.create({
        data: {
          title: p.title,
          slug: uniqueSlug(p.title),
          summary: p.summary,
          content: p.content,
          coverImageUrl: p.coverImageUrl,
          status,
          publishedAt: status === "published" ? new Date() : null,
          authorId: user.id,
          categoryId: categories[p.category]?.id,
        },
      });

      if (status === "published") {
        await prisma.comment.create({
          data: {
            content: "This was such a lovely read — thank you for sharing!",
            postId: post.id,
            authorId: user.id,
          },
        });
      }
    }
    console.log(`Created ${posts.length} sample posts (with comments on published ones).`);
  }

  console.log("\nSeeding complete!");
  console.log("You can log in with:");
  console.log("  Email:    demo@myblog.com");
  console.log("  Password: password123");
}

main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
