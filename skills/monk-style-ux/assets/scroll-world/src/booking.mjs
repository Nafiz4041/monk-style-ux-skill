// Booking rules, separate from the page so they can be tested in Node.
export const CABIN_PRICE = { shapla: 16400, hijol: 14800, koroch: 13600, kodom: 13600 };   // per cabin, two people, sample prices
export const CABIN_NAME = { shapla: 'Shapla', hijol: 'Hijol', koroch: 'Koroch', kodom: 'Kodom' };
export const MAX_GUESTS = 8;
export const taka = (n) => '৳' + n.toLocaleString('en-US');

export function quote(cabins, guests) {
  const ids = [...cabins], total = ids.reduce((s, id) => s + CABIN_PRICE[id], 0), beds = ids.length * 2;
  let problem = '';
  if (!ids.length) problem = 'Choose at least one cabin.';
  else if (guests > beds) { const need = Math.ceil(guests / 2); problem = `${guests} guests need ${need} cabins. Add ${need - ids.length} more, or lower the number of guests.`; }
  return { total, beds, problem };
}
export function phoneProblem(raw) {
  const d = raw.replace(/[\s()-]/g, '');
  if (!d) return 'Enter a phone number, so we can confirm the dates.';
  return /^\+?\d{8,15}$/.test(d) ? '' : 'Check this number. Use 8 to 15 digits, for example 01712 345678.';
}
