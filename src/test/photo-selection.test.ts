import { describe, expect, it } from "vitest";
import { galleryPhotoIndices, heroPhotoIndices } from "../lib/photo-selection";

describe("Property carousel selection", () => {
  it("opens both carousels with the sunset front exterior", () => {
    expect(heroPhotoIndices[0]).toBe(14);
    expect(galleryPhotoIndices(45)[0]).toBe(14);
  });
  it("excludes the daylight front exterior from every carousel", () => {
    expect(heroPhotoIndices).not.toContain(15);
    expect(galleryPhotoIndices(45)).not.toContain(15);
    expect(galleryPhotoIndices(45)).toHaveLength(44);
  });
});