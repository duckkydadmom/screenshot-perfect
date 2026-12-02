import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/castyliving/site-shell";
import { CollectionSection } from "@/components/castyliving/collection";
import { pageHead } from "@/components/castyliving/content";
import type { CollectionMode } from "@/components/castyliving/content";
export const Route = createFileRoute("/collection")({
  validateSearch: (search: { status?: string }): { status?: CollectionMode } => {
    const status = search["status"];
    return status === "active" || status === "sold" || status === "all" ? { status } : {};
  },
  head: () =>
    pageHead(
      "The Collection",
      "Explore the CASTYLIVING architectural collection and connect with Gia Casty for current Los Angeles and Beverly Hills residences.",
    ),
  component: CollectionPage,
});
function CollectionPage() {
  const { status } = Route.useSearch();
  return (
    <>
      <SiteHeader light />
      <main className="inner-page">
        <CollectionSection key={status ?? "all"} full initialMode={status ?? "all"} />
      </main>
      <SiteFooter />
    </>
  );
}
