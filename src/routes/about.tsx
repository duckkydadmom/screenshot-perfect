import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/castyliving/site-shell";
import { GiaSection, AuthorityStrip } from "@/components/castyliving/editorial";
import { pageHead } from "@/components/castyliving/content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Meet Gia Casty",
      "Meet Gia Casty, Los Angeles native, builder, designer, investor and Compass Realtor with over 20 years of experience.",
    ),
  component: AboutPage,
});
function AboutPage() {
  return (
    <>
      <SiteHeader light />
      <main className="inner-page">
        <GiaSection />
        <AuthorityStrip />
      </main>
      <SiteFooter />
    </>
  );
}
