function sum(elements) {
  let total = 0;

  for (let i = 0; i < elements.length; i++) {
    let actual = elements[i];

    if (typeof actual === "number" && !Number.isNaN(actual)) {
      total = total + actual;
    }
  }

  return total;
}

module.exports = sum;
