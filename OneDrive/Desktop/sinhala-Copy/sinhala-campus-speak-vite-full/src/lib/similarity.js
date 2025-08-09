export function levenshtein(a = "", b = "") {
  a = a.toLowerCase(); b = b.toLowerCase();
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      m[i][j] = Math.min(m[i-1][j] + 1, m[i][j-1] + 1, m[i-1][j-1] + cost);
    }
  }
  return m[a.length][b.length];
}
export function similarity(a = "", b = "") {
  const L = Math.max(a.length, b.length) || 1;
  return (L - levenshtein(a, b)) / L;
}
