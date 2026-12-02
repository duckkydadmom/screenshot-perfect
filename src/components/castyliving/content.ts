import residenceAsset from "@/assets/residence.asset.json";
import estateAsset from "@/assets/estate.asset.json";
import interiorAsset from "@/assets/interior.asset.json";
import giaAsset from "@/assets/gia.asset.json";

export const images = {
  residence: residenceAsset.url,
  estate: estateAsset.url,
  interior: interiorAsset.url,
  gia: giaAsset.url,
};
export type CollectionMode = "all" | "active" | "sold";
export interface Residence {
  id: string;
  name: string;
  neighborhood: string;
  status: "active" | "sold";
  badge: string;
  image: string;
  description: string;
}
export const residences: Array<Residence> = [
  {
    id: "hillside",
    name: "The Hillside Sanctuary",
    neighborhood: "Beverly Hills",
    status: "active",
    badge: "ARCHITECTURAL INSPIRATION",
    image: images.estate,
    description:
      "Sculptural stone, sunlit interiors, and a considered connection to the California landscape. An illustration of the architectural homes we love.",
  },
  {
    id: "indoor-outdoor",
    name: "The California Retreat",
    neighborhood: "Hollywood Hills",
    status: "active",
    badge: "CURATED INSPIRATION",
    image: images.residence,
    description:
      "A quiet indoor-outdoor retreat, where warm natural materials meet expansive glass and a serene pool terrace.",
  },
  {
    id: "los-feliz",
    name: "The Modernist Residence",
    neighborhood: "Los Feliz",
    status: "sold",
    badge: "PORTFOLIO INSPIRATION",
    image: images.interior,
    description:
      "Timeless proportions, tactile materials, and interiors designed for an effortless way of living. Illustrative portfolio imagery, not a recorded sale.",
  },
];
export function filterResidences(mode: CollectionMode): Array<Residence> {
  return residences.filter((residence) => mode === "all" || residence.status === mode);
}
interface PageMetadata {
  meta: Array<
    { title: string } | { name: string; content: string } | { property: string; content: string }
  >;
}
export function pageHead(title: string, description: string): PageMetadata {
  return {
    meta: [
      { title: `${title} | CASTYLIVING` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | CASTYLIVING` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
