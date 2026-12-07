import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-tertiary sm:flex-row sm:items-center">
        <p className="font-mono">
          &copy; {year} {profile.name}. Built with Next.js, TypeScript &amp; Motion.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-secondary transition-colors hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
