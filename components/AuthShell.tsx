import { ReactNode } from "react";
import { Feather } from "lucide-react";

export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-5 py-16 relative overflow-hidden">
      <div className="hidden md:block absolute left-10 top-24 w-32 h-40 bg-white dark:bg-white/5 rounded-lg shadow-card -rotate-6 border border-sepia/10" />
      <div className="hidden md:block absolute right-10 bottom-24 w-32 h-40 bg-moss-50 dark:bg-moss-900/10 rounded-lg shadow-card rotate-6 border border-sepia/10" />

      <div className="w-full max-w-sm relative z-10 animate-fade-up">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-moss-500 flex items-center justify-center mb-4 shadow-soft">
            <Feather size={20} className="text-cream" />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-ink dark:text-ink-light">
            {title}
          </h1>
          <p className="text-sepia text-sm mt-1.5">{subtitle}</p>
        </div>
        <div className="bg-white/70 dark:bg-white/[0.03] border border-sepia/12 rounded-2xl p-7 shadow-soft">
          {children}
        </div>
      </div>
    </div>
  );
}
