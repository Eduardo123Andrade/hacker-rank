// Questão 5: janela deslizante. allow(userId, now) -> true/false

//recebo a quantidade de maxima de requests(2) e o espaco em tempo(1000ms)
function createRateLimiter(maxRequests, windowMs) {
  // seu código aqui
  //armazendo a request do usuario
  const requests = new Map()

  //userio da requisicao e tempo que passo (ex: 200ms desde o primeiro request) [segunda chamada]
  return function allow(userId, now) {
    if (maxRequests == 0) {
      return false
    }

    //verifico se ja fez algum request, se sim
    if (requests.has(userId)) {
      let userRequests = requests.get(userId)

      if (userRequests.length < maxRequests) {
        userRequests.push({ createdAt: now })
        requests.set(userId, userRequests)

        return true
      }


      let [firstRequest] = userRequests
      let diffTime = now - firstRequest.createdAt

      if (diffTime < windowMs) {
        return false
      }

      let [, ...rest] = userRequests
      rest.push({ createdAt: now })

      requests.set(userId, rest)

      return true
    } else {
      requests.set(userId, [{ createdAt: now }])
      return true
    }

  };
}

module.exports = { createRateLimiter };
