import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/castyliving/site-shell";
import { ServicesSection } from "@/components/castyliving/editorial";
import { images, pageHead } from "@/components/castyliving/content";
export const Route = createFileRoute("/advisory")({
  head: () =>
    pageHead(
      "Advisory & Design",
      "White-glove representation, architectural staging, renovation and investment advisory with Gia Casty at Compass.",
    ),
  component: AdvisoryPage,
});
function AdvisoryPage() {
  return (
    <>
      <SiteHeader light />
      <main className="inner-page">
        <div className="inner-header">
          <div className="eyebrow text-primary">Real estate, thoughtfully reimagined</div>
          <h1 className="page-title">
            Advisory <em>& Design.</em>
          </h1>
          <p className="section-intro mx-auto">
            A cohesive vision for your home, your investment, and what comes next.
          </p>
        </div>
        <div className="section pt-0">
          <img
            className="w-full aspect-[2/1] object-cover"
            src={images.interior}
            alt="A thoughtfully designed California interior with natural stone and warm wood"
          />
        </div>
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  );
}
