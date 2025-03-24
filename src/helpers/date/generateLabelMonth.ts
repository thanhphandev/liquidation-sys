export default function generateLabelMonth(numOfMonth: number) {
  const date = new Date()
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  const result = [];

  while (numOfMonth > 0) {
    result.unshift(`${month < 10 ? "0" + month : month}/${year}`);
    month--;
    if (month < 1) {
      year--;
      month = 12;
    }
    numOfMonth--
  }
  return result;
}

