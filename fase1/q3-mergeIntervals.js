// Questão 3: mescle intervalos sobrepostos ou encostados, ordenados pelo início.
function mergeIntervals(intervals = []) {
  const newIntervals = intervals.map(item => [...item])
    .sort((a, b) => a[0] - b[0])

  const array = []
  let j = -1

  for (let i = 0; i < newIntervals.length; i++) {
    if (array[j] && (
      newIntervals[i][0] <= array[j][1]
    )) {
      let y = Math.max(newIntervals[i][1], array[j][1])
      array[j] = [array[j][0], y]
    }
    else {
      j++
      array[j] = [...newIntervals[i]]
    }
  }

  return array
}

module.exports = { mergeIntervals };
