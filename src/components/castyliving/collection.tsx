import { useState } from "react";
import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { images, filterResidences } from "./content";
import type { CollectionMode, Residence } from "./content";
import { ConciergeForm } from "./concierge";

export function CollectionSection({
  full = false,
  initialMode = "all",
}: {
  full?: boolean;
  initialMode?: CollectionMode;
}): ReactElement {
  const [mode, setMode] = useState<CollectionMode>(initialMode);
  const [selected, setSelected] = useState<Residence | null>(null);
  const [slide, setSlide] = useState(0);
  const gallery = selected === null ? [] : [selected.image, images.interior, images.residence];
  const properties = full ? filterResidences(mode) : filterResidences("active");
  return (
    <section className="section">
      <div className="section-header">
        <div>
          <div className="eyebrow text-primary">Exceptional homes. Singular stories.</div>
          <h2>
            The Castyliving <em>Collection.</em>
          </h2>
          <p className="section-intro">Architecture that inspires. Spaces that feel like you.</p>
        </div>
        {full ? null : (
          <Button asChild variant="editorial" className="text-[10px]">
            <Link to="/collection">
              Explore the collection <ArrowUpRight />
            </Link>
          </Button>
        )}
      </div>
      {full ? (
        <div className="filter-tabs" aria-label="Collection filters">
          <Button
            variant={mode === "all" ? "default" : "outline"}
            onClick={() => {
              setMode("all");
            }}
          >
            All residences
          </Button>
          <Button
            variant={mode === "active" ? "default" : "outline"}
            onClick={() => {
              setMode("active");
            }}
          >
            Active listings
          </Button>
          <Button
            variant={mode === "sold" ? "default" : "outline"}
            onClick={() => {
              setMode("sold");
            }}
          >
            Sold portfolio
          </Button>
        </div>
      ) : null}
      <div className="collection-grid">
        {properties.map((residence) => (
          <article className="residence" key={residence.id}>
            <div className="residence-image">
              <img src={residence.image} alt={residence.name} loading="lazy" />
              <span className="residence-badge">{residence.badge}</span>
            </div>
            <div className="residence-info">
              <div>
                <div className="eyebrow text-muted-foreground">{residence.neighborhood}</div>
                <h3>{residence.name}</h3>
                <p className="residence-detail">
                  Architectural inspiration · Details available on inquiry
                </p>
              </div>
              <Button
                variant="editorial"
                size="icon"
                aria-label={`View ${residence.name}`}
                onClick={() => {
                  setSelected(residence);
                  setSlide(0);
                }}
              >
                <ArrowUpRight />
              </Button>
            </div>
            <Button
              variant="link"
              className="p-0 h-auto text-[10px]"
              onClick={() => {
                setSelected(residence);
                setSlide(0);
              }}
            >
              View Residence <ArrowUpRight />
            </Button>
          </article>
        ))}
      </div>
      <p className="sample-note">
        Illustrative architectural collection. Images are generated; these are not advertised
        listings or recorded sales. Contact Gia for current availability and pricing.
      </p>
      <Dialog
        open={selected !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) {
            setSelected(null);
          }
        }}
      >
        <DialogContent className="gallery-dialog">
          <DialogTitle className="font-display text-3xl">{selected?.name}</DialogTitle>
          <DialogDescription>{selected?.description}</DialogDescription>
          <img
            className="gallery-image"
            src={gallery[slide]}
            alt={`${selected?.name ?? "Residence"} — architectural view ${slide + 1}`}
          />
          <div className="gallery-controls">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous photo"
              onClick={() => {
                setSlide((slide + gallery.length - 1) % gallery.length);
              }}
            >
              <ArrowLeft />
            </Button>
            <span className="text-xs">
              {slide + 1} / {gallery.length}
            </span>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next photo"
              onClick={() => {
                setSlide((slide + 1) % gallery.length);
              }}
            >
              <ArrowRight />
            </Button>
          </div>
          <h3 className="font-display text-2xl">Arrange a private conversation</h3>
          <ConciergeForm residence={selected?.name ?? "Residence inquiry"} />
        </DialogContent>
      </Dialog>
    </section>
  );
}
