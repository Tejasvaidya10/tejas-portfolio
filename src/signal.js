// Shared by the hero scope and the project-card waveforms.
// Deterministic hash noise in [0, 1): same x and seed always give the same value.
export const noise = (x, s) => {
  const v = Math.sin(x * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
