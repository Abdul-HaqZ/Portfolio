import { notFound } from "next/navigation";

/** Catch-all so unknown paths render the styled, localized 404. */
export default function CatchAll() {
  notFound();
}
