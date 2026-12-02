import { useState } from "react";
import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, ArrowRight, House, Layers, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "./content";

export function AuthorityStrip(): ReactElement {
  const items = [
    { value: "$300M+", label: "In closed sales" },
    { value: "Top 1%", label: "Nationwide · WSJ / RealTrends" },
    { value: "20+ Years", label: "Experience & expertise" },
    { value: "LA Magazine", label: "Real estate all-star" },
    { value: "5.0 ★", label: "Client rating" },
  ];
  return (
    <section className="authority" aria-label="Gia’s credentials">
      {items.map((item) => (
        <div key={item.label} className="authority-item">
          <div className="authority-value">{item.value}</div>
          <div className="authority-label">{item.label}</div>
        </div>
      ))}
    </section>
  );
}
export function ServicesSection(): ReactElement {
  return (
    <section className="service-band">
      <div className="section">
        <div className="eyebrow text-primary">Beyond the transaction</div>
        <h2>
          The Castyliving <em>Difference.</em>
        </h2>
        <p className="section-intro">
          A real estate advisor. A designer’s eye. An investor’s perspective.
          <br />
          One seamless, deeply personal experience.
        </p>
        <div className="service-grid">
          <article className="service-item">
            <House size={24} strokeWidth={1} className="text-primary" />
            <h3>
              White-Glove
              <br />
              Representation
            </h3>
            <p>
              Discreet guidance, strategic negotiation, and an intimate understanding of Los
              Angeles’ most distinctive neighborhoods.
            </p>
            <Button asChild variant="link" className="px-0 text-[10px]">
              <Link to="/advisory">
                A considered approach <ArrowUpRight />
              </Link>
            </Button>
          </article>
          <article className="service-item">
            <Layers size={24} strokeWidth={1} className="text-primary" />
            <h3>
              Design, Staging
              <br />& Transformation
            </h3>
            <p>
              Seeing what a property can become. Thoughtful renovations and architectural staging
              that reveal its fullest potential.
            </p>
            <Button asChild variant="link" className="px-0 text-[10px]">
              <Link to="/advisory">
                Discover the possibilities <ArrowUpRight />
              </Link>
            </Button>
          </article>
          <article className="service-item">
            <Compass size={24} strokeWidth={1} className="text-primary" />
            <h3>
              Development
              <br />& Investment Advisory
            </h3>
            <p>
              Hands-on building experience and a long-view investment philosophy. Informed decisions
              for your next chapter.
            </p>
            <Button asChild variant="link" className="px-0 text-[10px]">
              <Link to="/advisory">
                Build your vision <ArrowUpRight />
              </Link>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}
export function GiaSection(): ReactElement {
  return (
    <section className="section">
      <div className="gia-grid">
        <div className="gia-visual">
          <img src={images.gia} alt="Gia Casty, Realtor at Compass" loading="lazy" />
          <div className="quote-card">“Who you choose to represent you matters.”</div>
        </div>
        <div className="gia-copy">
          <div className="eyebrow text-primary">LA native. Visionary. Your advocate.</div>
          <h2>
            Meet <em>Gia Casty.</em>
          </h2>
          <p>Real estate is personal. Your representation should be, too.</p>
          <p>
            With more than two decades in Los Angeles real estate, Gia brings a rare combination of
            market knowledge, hands-on building experience, and an instinct for exceptional design.
          </p>
          <p>
            A builder, designer, investor, and fearless negotiator, she sees beyond a property’s
            walls to the possibilities within. Every client receives her full attention. Every
            detail is considered.
          </p>
          <div className="font-display text-3xl italic my-6">Gia Casty</div>
          <Button asChild variant="editorial" className="text-[10px]">
            <Link to="/about">
              The story behind Castyliving <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
export function ReviewsSection(): ReactElement {
  const [index, setIndex] = useState(0);
  const stories = [
    {
      title: "“Her assertive professionalism, strategic approach, transparency and attention to detail resulted in our home selling for $50,000 over ask.”",
      text: "Hollywood Hills · Home sale · January 2024",
      label: "Christian M. · 5-star client review",
    },
    {
      title: "“Gia sold my condo in 60 days ! This is unreal in this difficult condo market.”",
      text: "West Hollywood · Condo sale · January 2026",
      label: "Julia O. · 5-star client review",
    },
    {
      title: "“What sets Gia apart is that she supports not just the deal, but the people involved.”",
      text: "Beverly Crest · Bought & sold · December 2025",
      label: "Zillow client · 5-star client review",
    },
  ];
  const story = stories[index];
  return (
    <section className="review-band">
      <div className="section">
        <div className="eyebrow text-primary">The trust behind every chapter</div>
        <div className="mt-6 text-champagne text-lg" aria-label="5 star client rating">
          ★ ★ ★ ★ ★
        </div>
        <div className="review-content">
          <h2 className="review-quote">{story?.title}</h2>
          <p className="section-intro mx-auto">{story?.text}</p>
          <div className="eyebrow text-muted-foreground mt-6">{story?.label}</div>
        </div>
        <div className="flex justify-center items-center gap-7">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous story"
            onClick={() => {
              setIndex((index + stories.length - 1) % stories.length);
            }}
          >
            <ArrowLeft />
          </Button>
          <span className="text-[10px] text-muted-foreground">0{index + 1} / 03</span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next story"
            onClick={() => {
              setIndex((index + 1) % stories.length);
            }}
          >
            <ArrowRight />
          </Button>
        </div>
        <div className="flex flex-wrap justify-center gap-5 mt-5">
          <Button asChild variant="editorial" className="text-[10px]">
            <a href="https://castyliving.com/reviews" target="_blank" rel="noopener noreferrer">Read the full client reviews <ArrowUpRight /></a>
          </Button>
          <Button asChild variant="editorial" className="text-[10px]">
            <a href="https://www.zillow.com/profile/Gia%20L%20Casty" target="_blank" rel="noopener noreferrer">View Gia on Zillow <ArrowUpRight /></a>
          </Button>
        </div>
      </div>
    </section>
  );
}
