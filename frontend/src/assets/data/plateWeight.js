// Weight of a flat steel plate: thickness, width and length in mm, result in kg (steel at 7,850 kg per cubic metre).
export const plateKg = (t, w, l) => (t * w * l * 7.85) / 1e6;

// Standard containers (Hapag-Lloyd data, December 2026): door width and inside length in mm, maximum payload in kg.
export const BOX = {
  20: { door: 2340, inside: 5900, kg: 28130 },
  40: { door: 2340, inside: 12032, kg: 28750 },
};
// Longest and widest plate to plan for, which leaves room to load it, and an allowance for wood and lashings.
export const FIT = { 20: 5800, 40: 11800, width: 2300, packing: 500 };

// Smallest container a plate lies flat in (20 or 40), or why it goes in neither ('wide' or 'long').
export const boxFor = (a, b) => {
  if (Math.min(a, b) > FIT.width) return 'wide';
  const l = Math.max(a, b);
  return l <= FIT[20] ? 20 : l <= FIT[40] ? 40 : 'long';
};
// How many plates of this weight one container may carry. Steel reaches the weight limit long before it fills the space.
export const platesPerBox = (each, size) => Math.floor((BOX[size].kg - FIT.packing) / each);
