// Questão 1: retorne o primeiro caractere que aparece exatamente uma vez em str, ou "".
function firstUnique(str = '') {
  const x = new Map()

  for (let i = 0; i < str.length; i++) {
    let letter = str[i].toUpperCase()
    x.set(letter, (x.get(letter) ?? 0) + 1)

  }

  for (let i = 0; i < str.length; i++) {
    let letter = str[i].toUpperCase()
    if (x.get(letter) == 1)
      return str[i]
  }

  return ""

}

module.exports = { firstUnique };
