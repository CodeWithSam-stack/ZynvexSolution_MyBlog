import Link from "next/link";
import { Feather, PenLine, Users, Search as SearchIcon, Palette } from "lucide-react";

export const metadata = {
  title: "About",
  description: "What MyBlog is, and why it exists.",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-16">
      <div className="w-12 h-12 rounded-full bg-moss-500 flex items-center justify-center mb-6 shadow-soft">
        <Feather size={20} className="text-cream" />
      </div>
      <h1 className="font-serif text-4xl font-semibold text-ink dark:text-ink-light mb-5">
        A personal space on the internet
      </h1>
      <p className="text-lg text-sepia leading-relaxed mb-6">
        MyBlog is a small, personal blogging platform — a place to write
        about anything, sort your thoughts into categories, and let readers
        leave a note in the margins. No algorithms, no noise, just writing.
      </p>
      <p className="text-sepia leading-relaxed mb-10">
        Sign up, write your first post, add a cover image if you&apos;d
        like, and publish it whenever you&apos;re ready — or save it as a
        draft and come back to it later. It&apos;s your space to shape
        however you want.
      </p>

      <div className="paper-divider mb-10" />

      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        <Feature
          icon={<PenLine size={17} />}
          title="Write freely"
          text="Drafts and published posts live side by side in your dashboard, so nothing has to be perfect before you start."
        />
        <Feature
          icon={<Users size={17} />}
          title="Real conversation"
          text="Readers can leave comments on anything you publish, and you're always in control of your own words."
        />
        <Feature
          icon={<SearchIcon size={17} />}
          title="Easy to find"
          text="A live search bar and category filters mean your best posts are never more than a click away."
        />
        <Feature
          icon={<Palette size={17} />}
          title="Made to feel like a journal"
          text="Warm colors, serif type, and a bit of texture — built to feel more like a notebook than a corporate dashboard."
        />
      </div>

      <div className="bg-cream dark:bg-white/5 rounded-2xl p-7 text-center">
        <p className="font-serif text-xl font-semibold text-ink dark:text-ink-light mb-2">
          Ready to write something?
        </p>
        <p className="text-sm text-sepia mb-5">
          It only takes a minute to get started.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 bg-rust-500 hover:bg-rust-600 text-white font-medium px-6 py-2.5 rounded-full transition-colors shadow-soft"
        >
          <PenLine size={15} />
          Join MyBlog
        </Link>
      </div>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div>
      <div className="w-8 h-8 rounded-lg bg-moss-50 dark:bg-moss-900/30 text-moss-600 dark:text-moss-300 flex items-center justify-center mb-3">
        {icon}
      </div>
      <h3 className="font-serif font-semibold text-ink dark:text-ink-light mb-1.5">
        {title}
      </h3>
      <p className="text-sm text-sepia leading-relaxed">{text}</p>
    </div>
  );
}
