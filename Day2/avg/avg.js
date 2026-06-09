function average(arr) {
  if (arr.length === 0) return 0;
  const sum = arr.reduce((acc, num) => acc + num, 0);
  return sum / arr.length;
}

module.exports = average;

console.log(average([120, 490, 360, 900, 850]));
