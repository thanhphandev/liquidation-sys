export default function roundNumber(num: number): string {
    if(num > 1000) {
        return (num - num%100)/1000 + "K";
    }
    return num + "";
}
