import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown, ChevronDown } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/castyliving/site-shell";
import {
  AuthorityStrip,
  ServicesSection,
  GiaSection,
  ReviewsSection,
} from "@/components/castyliving/editorial";
import { CollectionSection } from "@/components/castyliving/collection";
import { images, pageHead } from "@/components/castyliving/content";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Architectural Living, Curated with Discretion",
      "Discover CASTYLIVING. $300M+ in closed sales, architectural real estate and white-glove advisory with Gia Casty in Beverly Hills and Los Angeles.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <img
            className="hero-image"
            src={images.residence}
            alt="An illuminated California architectural residence overlooking a tranquil swimming pool at twilight"
            fetchPriority="high"
          />
          <div className="hero-content">
            <div className="eyebrow">
              Beverly Hills <span className="mx-2">·</span> Los Angeles{" "}
              <span className="mx-2">·</span> Compass
            </div>
            <h1>
              Architectural Living,
              <br />
              <em>Curated with Discretion.</em>
            </h1>
            <p className="hero-copy">
              Over $300M in closed sales. White-glove real estate advisory,
              <br className="hidden sm:block" /> architectural staging, and design consultation.
            </p>
            <div className="hero-search">
              <Link to="/collection" search={{ status: "active" }}>
                Active Listings <ChevronDown size={13} />
              </Link>
              <Link to="/collection" search={{ status: "sold" }}>
                Sold Portfolio <ChevronDown size={13} />
              </Link>
              <Link to="/contact">
                Schedule a Private Showing <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
          <div className="hero-bottom">
            <span>Exceptional spaces. Extraordinary living.</span>
            <ArrowDown size={18} strokeWidth={1} />
            <span className="compass-logo">COMPASS</span>
          </div>
        </section>
        <AuthorityStrip />
        <CollectionSection />
        <ServicesSection />
        <GiaSection />
        <ReviewsSection />
      </main>
      <SiteFooter />
    </>
  );
}
