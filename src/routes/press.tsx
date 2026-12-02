import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/castyliving/site-shell";
import { ReviewsSection, AuthorityStrip } from "@/components/castyliving/editorial";
import { pageHead } from "@/components/castyliving/content";
export const Route = createFileRoute("/press")({
  head: () =>
    pageHead(
      "Press & Reviews",
      "Gia Casty's real estate credentials, industry recognition, and client-centered approach to Los Angeles luxury property.",
    ),
  component: PressPage,
});
function PressPage() {
  return (
    <>
      <SiteHeader light />
      <main className="inner-page">
        <div className="inner-header">
          <div className="eyebrow text-primary">Excellence, quietly recognized</div>
          <h1 className="page-title">
            Press <em>& Recognition.</em>
          </h1>
          <p className="section-intro mx-auto">
            A career defined by dedication, design, and the trust of our clients.
          </p>
        </div>
        <AuthorityStrip />
        <div className="section">
          <div className="service-grid">
            <article className="service-item">
              <div className="eyebrow">WSJ / RealTrends</div>
              <h3>Top 1% Nationwide</h3>
              <p>
                National real estate recognition, reflecting a sustained commitment to exceptional
                representation.
              </p>
            </article>
            <article className="service-item">
              <div className="eyebrow">Los Angeles Magazine</div>
              <h3>Real Estate All-Star</h3>
              <p>Local market expertise and a deep connection to the city Gia calls home.</p>
            </article>
            <article className="service-item">
              <div className="eyebrow">A personal commitment</div>
              <h3>5.0 Client Rating</h3>
              <p>Relationships built on trust, clear communication, and thoughtful advocacy.</p>
            </article>
          </div>
          <p className="sample-note">
            Credentials supplied by CASTYLIVING. Client review excerpts sourced from the official
            CASTYLIVING profile. Publication links forthcoming.
          </p>
        </div>
        <ReviewsSection />
      </main>
      <SiteFooter />
    </>
  );
}
