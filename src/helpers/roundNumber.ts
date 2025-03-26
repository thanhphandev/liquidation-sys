export default function roundNumber(num: number): string {
    if(num >= 1_000_000_000) {
        return (num - num%100_000_000)/1_000_000_000 + " tỉ";
    }
    if(num >= 1_000_000) {
        return (num - num%100_000)/1_000_000 + " tr";
    }
    if(num >= 1_000) {
        return (num - num%100)/1000 + " k";
    }
    return num + "";
}
