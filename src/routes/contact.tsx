import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/castyliving/site-shell";
import { pageHead } from "@/components/castyliving/content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Private Consultation",
      "Contact Gia Casty for a private real estate consultation, residence showing, or design advisory in Beverly Hills and Los Angeles.",
    ),
  component: ContactPage,
});
function ContactPage() {
  return (
    <>
      <SiteHeader light />
      <main className="inner-page">
        <div className="inner-header">
          <div className="eyebrow text-primary">
            Every exceptional chapter begins with a conversation
          </div>
          <h1 className="page-title">
            Let’s make it <em>personal.</em>
          </h1>
          <p className="section-intro mx-auto">
            Buying, selling, or imagining what’s possible. We would love to hear from you.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
