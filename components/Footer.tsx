import { site } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";

export default function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-paper-200 bg-paper-100">
      <div className="mx-auto flex max-w-site flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name} · {dict.ui.footerRights}
        </p>
        <p className="max-w-md">{dict.ui.footerNote}</p>
        <ul className="flex gap-5 font-medium text-pine-800">
          <li>
            <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-amber2-700">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-amber2-700">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-amber2-700">
              {dict.sections.contactEmail}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
