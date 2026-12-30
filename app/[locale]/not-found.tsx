import { headers } from "next/headers";
import Link from "next/link";

const copy: Record<string, { title: string; body: string; home: string }> = {
  en: { title: "Page not found", body: "This page does not exist. The work is on the home page.", home: "Back to home" },
  de: { title: "Seite nicht gefunden", body: "Diese Seite existiert nicht. Die Arbeiten sind auf der Startseite.", home: "Zur Startseite" },
  ur: { title: "صفحہ نہیں ملا", body: "یہ صفحہ موجود نہیں۔ کام ہوم پیج پر ہے۔", home: "ہوم پیج پر واپس" },
  ar: { title: "الصفحة غير موجودة", body: "هذه الصفحة غير موجودة. الأعمال في الصفحة الرئيسية.", home: "العودة إلى الرئيسية" },
};

export default async function NotFound() {
  const locale = (await headers()).get("x-locale") ?? "en";
  const t = copy[locale] ?? copy.en;
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-x-0 top-0 h-[28rem] [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]" />
      <div className="relative mx-auto max-w-site px-5 py-24 sm:px-8 sm:py-32">
        <p className="eyebrow" dir="ltr">404</p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.12] text-white sm:text-6xl">{t.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.body}</p>
        <Link href={`/${locale in copy ? locale : "en"}`} className="btn-primary mt-9 px-7 py-3.5 text-[15px]">{t.home}</Link>
      </div>
    </section>
  );
}
