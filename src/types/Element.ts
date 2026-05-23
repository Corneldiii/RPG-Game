export const Element = {
  Fire: 0,
  Earth: 1,
  Water: 2,
  Wind: 3,
} as const;

export type Element = typeof Element[keyof typeof Element];