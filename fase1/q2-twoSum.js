// Questão 2: retorne [i, j] (i < j) tal que nums[i] + nums[j] === target.
function twoSum(nums = [], target = 0) {
  const map = new Map()

  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i])) {
      return [map.get(nums[i]), i]
    }

    let rest = target - nums[i]
    map.set(rest, i)
  }

  return []

}

module.exports = { twoSum };
