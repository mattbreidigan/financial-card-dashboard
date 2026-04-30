/**
 * Add thousands separators to a decimal or integer, appending
 * a dollar symbol to the result
 */
export const formatUSD = (n?: string): string | undefined => {
  if (!n) return;
  const arr = n.split('.');
  arr[0] = arr[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `$${arr.join('.')}`;
};

export const formatCardLast4 = (cardLast4: string | null | undefined): string =>
  cardLast4 ? `(...${cardLast4})` : '';
