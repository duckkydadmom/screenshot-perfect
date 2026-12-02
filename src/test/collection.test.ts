import { describe, expect, it } from "vitest";
import { filterResidences } from "@/components/castyliving/content";
describe("Collection status filtering", () => {
  it("shows only active residences for Active Listings", () => {
    const result = filterResidences("active");
    expect(result.map((residence) => residence.id)).toEqual(["hillside", "indoor-outdoor"]);
    expect(result.every((residence) => residence.status === "active")).toBe(true);
  });
  it("shows only sold portfolio entries for Sold Portfolio", () => {
    const result = filterResidences("sold");
    expect(result.map((residence) => residence.id)).toEqual(["los-feliz"]);
    expect(result.every((residence) => residence.status === "sold")).toBe(true);
  });
});
