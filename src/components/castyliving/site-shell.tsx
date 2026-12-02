import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import type { ReactElement } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConciergeForm } from "./concierge";

export function SiteHeader({ light = false }: { light?: boolean }): ReactElement {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function update(): void {
      setScrolled(window.scrollY > 100);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);
  return (
    <header className={`site-nav${scrolled || light ? " is-scrolled" : ""}`}>
      <Link to="/" className="wordmark" aria-label="CASTYLIVING home">
        <span>CASTY</span>LIVING
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/collection">The Collection</Link>
        <Link to="/advisory">Advisory & Design</Link>
        <Link to="/about">About Gia</Link>
        <Link to="/press">Press & Reviews</Link>
      </nav>
      <Button asChild variant="glass" className="nav-consultation text-[10px] px-5">
        <Link to="/contact">
          Private Consultation <span aria-hidden="true">↗</span>
        </Link>
      </Button>
      <Button
        variant="glass"
        size="icon"
        className="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => {
          setOpen(!open);
        }}
      >
        {open ? <X /> : <Menu />}
      </Button>
      {open ? (
        <nav className="mobile-links" aria-label="Mobile navigation">
          <Link to="/collection">The Collection</Link>
          <Link to="/advisory">Advisory & Design</Link>
          <Link to="/about">About Gia</Link>
          <Link to="/press">Press & Reviews</Link>
          <Link to="/contact">Private Consultation</Link>
        </nav>
      ) : null}
    </header>
  );
}
export function SiteFooter(): ReactElement {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <div className="eyebrow text-champagne">A more considered way to move</div>
          <h2>
            Your next chapter.
            <br />
            <em>Beautifully represented.</em>
          </h2>
          <div className="footer-contact">
            <a href="mailto:gia@castyliving.com">gia@castyliving.com</a>
            <br />
            <a href="tel:+13108243550">(310) 824-3550</a>
            <br />
            9454 Wilshire Blvd #1
            <br />
            Beverly Hills, CA 90212
          </div>
          <div className="compass-logo mt-7">COMPASS</div>
        </div>
        <div className="concierge-card">
          <div className="eyebrow text-champagne">Private concierge</div>
          <h3>Inquire with Gia</h3>
          <ConciergeForm />
        </div>
      </div>
      <div className="footer-bottom">
        <div>
          <Link to="/" className="wordmark">
            CASTYLIVING
          </Link>
          <br />© {new Date().getFullYear()} CASTYLIVING. All rights reserved.
        </div>
        <p>
          Gia Casty | CA DRE# 01520830
          <br />
          Compass California, Inc. | CA DRE# 01991628
          <br />
          Equal Housing Opportunity. Information subject to verification.
        </p>
        <div>
          Beverly Hills · Los Angeles
          <br />
          Real estate. Design. A life well lived.
        </div>
      </div>
    </footer>
  );
}
