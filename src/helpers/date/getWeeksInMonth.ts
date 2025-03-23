export default function getWeeksInMonth(date: Date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const weeks: number[][] = [];
    const firstDate = new Date(year, month, 1);
    const lastDate = new Date(year, month + 1, 0);
    const numDays = lastDate.getDate();

    let dayOfWeekCounter = firstDate.getDay();

    for (let date = 1; date <= numDays; date++) {
        if (dayOfWeekCounter === 1 || weeks.length === 0) {
            weeks.push([]);
        }
        weeks[weeks.length - 1].push(date);
        dayOfWeekCounter = (dayOfWeekCounter + 1) % 7;
    }

    return weeks
        .filter((w) => !!w.length)
        .map((w) => ({
            start: w[0],
            end: w[w.length - 1],
            dates: w,
        }));
}
