import { site } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-white/[0.07] bg-navy-900/60">
      <div className="mx-auto flex max-w-site flex-col gap-4 px-5 py-10 text-sm text-muted sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <p>
          <span dir="ltr">© {new Date().getFullYear()}</span>{" "}
          <span className="font-semibold text-slate-200">{site.name}</span>
          <span aria-hidden="true" className="mx-2 text-accent-400">
            ·
          </span>
          {dict.ui.footerRights}
        </p>
        <p className="max-w-md">{dict.ui.footerNote}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-medium text-slate-200">
          <li>
            <a href={site.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent-300">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent-300">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-accent-300">
              {dict.sections.contactEmail}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
