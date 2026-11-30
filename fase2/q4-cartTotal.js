// Questão 4: items = [{ name, price, qty }], coupon = "PERCENT10" | "FIXED5" | null
// Retorne o total com duas casas decimais (como número).
// Lance new Error("invalid item") se price ou qty forem negativos ou não numéricos.
function cartTotal(items = [], coupon = '') {
  // seu código aqui
  const result = items.reduce(((acc, curr) => {
    if (
      typeof curr.price !== 'number'
      || Number.isNaN(curr.price)
      || !Number.isSafeInteger(curr.qty)
      || curr.price < 0
      || curr.qty < 0
    )
      throw new Error("invalid item")


    return acc + (curr.qty * curr.price)
  }), 0)

  if (coupon === 'PERCENT10') {
    return formatNumber(result * 0.9)
  }

  if (coupon === "FIXED5") {
    let fixedValue = result - 5

    return fixedValue < 0 ? 0 : formatNumber(fixedValue)
  }

  return formatNumber(result)

}

function formatNumber(num) {
  return Number((num).toFixed("2"))
}

module.exports = { cartTotal };
