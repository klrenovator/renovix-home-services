import { pricingEntries } from './pricing';

/** The catalogue is the only numeric source for inline starting-price claims. */
export function startingPrice(id: string): string {
  const entry = pricingEntries.find((row) => row.id === id);
  if (!entry) throw new Error(`Unknown pricing entry: ${id}`);
  return `RM${Number.isInteger(entry.startingPrice) ? entry.startingPrice.toLocaleString('en-MY') : entry.startingPrice.toFixed(2)}`;
}
