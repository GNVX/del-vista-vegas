// Indices refer to the stable source-photo ordering, not presentation positions.
export const SUNSET_FRONT_INDEX = 14;
export const DAYLIGHT_FRONT_INDEX = 15;
export const heroPhotoIndices = [SUNSET_FRONT_INDEX, 33, 24, 8, 16];
const priority = [14, 24, 33, 8, 4, 16, 26, 1, 32, 29, 11, 35, 41, 40, 43, 0, 12, 19, 21, 38];
export function galleryPhotoIndices(count: number) {
  return [...priority, ...Array.from({ length: count }, (_, index) => index).filter((index) => !priority.includes(index))]
    .filter((index) => index < count && index !== DAYLIGHT_FRONT_INDEX);
}