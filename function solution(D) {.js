function solution(D) {
  const labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

  // YYYY-MM-DD -> weekday index Mon=0..Sun=6 (UTC-safe)
  const toIdx = s => (new Date(s + 'T00:00:00Z').getUTCDay() + 6) % 7;

  // Sum values by weekday
  const sums = Array(7).fill(0);
  const seen = Array(7).fill(false);
  for (const [date, v] of Object.entries(D)) {
    const i = toIdx(date);
    sums[i] += v|0;
    seen[i] = true;
  }

  // Fill gaps with linear interpolation between prev/next seen days
  let i = 0;
  while (i < 7) {
    if (seen[i]) { i++; continue; }
    let j = i + 1;
    while (j < 7 && !seen[j]) j++;

    const prev = sums[i - 1];     // Mon is guaranteed seen, so i>0 here
    const next = sums[j];         // Sun is guaranteed seen, so j<7
    const gaps = j - i;
    const step = (next - prev) / (gaps + 1);

    for (let k = 1; k <= gaps; k++) {
      sums[i + k - 1] = Math.round(prev + step * k); // keep integers
      seen[i + k - 1] = true;
    }
    i = j;
  }

  // Build output dictionary
  const out = {};
  for (let k = 0; k < 7; k++) out[labels[k]] = sums[k];
  return out;
}
