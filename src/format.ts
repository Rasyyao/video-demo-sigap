/**
 * Indonesian number formatting: dot for thousands, comma for decimals.
 * Implemented by hand so render output never depends on the browser's ICU data.
 */
export const formatID = (n: number, decimals = 0): string => {
  const fixed = Math.abs(n).toFixed(decimals);
  const [int, dec] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const sign = n < 0 ? "-" : "";
  return dec ? `${sign}${grouped},${dec}` : `${sign}${grouped}`;
};
