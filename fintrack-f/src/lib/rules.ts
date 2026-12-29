export const RULES = {
  accountName: { max: 40 },
  categoryName: { max: 40 },
  goalPurpose: { max: 60 },
  movementNote: { max: 200 },
  money: { decimals: 4 },
} as const;