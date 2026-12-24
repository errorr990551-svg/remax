// Weight of a flat steel plate: thickness, width and length in mm, result in kg (steel at 7,850 kg per cubic metre).
export const plateKg = (t, w, l) => (t * w * l * 7.85) / 1e6;
