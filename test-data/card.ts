export type Card = { number: string; name: string; expiry: string; cvv: string };

export function testCard(changes: Partial<Card> = {}): Card {
  return { number: '4111111111111111', name: 'Priya Sharma', expiry: '12/30', cvv: '123', ...changes };
}
