export default function getWeeksFromNow(n: number) {
  const now = new Date();
  const weeks = [];

  for (let i = 0; i < n; i++) {
    const endOfWeek = new Date(now);
    endOfWeek.setDate(now.getDate() - i * 7);

    const startOfWeek = new Date(endOfWeek);
    const dayOfWeek = startOfWeek.getDay();
    const offset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    startOfWeek.setDate(endOfWeek.getDate() + offset);

    weeks.unshift({
      week: n - i,
      start: startOfWeek,
      end: endOfWeek,
    });
  }

  return weeks;
}
