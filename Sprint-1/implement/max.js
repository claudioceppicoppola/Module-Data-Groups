function findMax(elements) {
  let max = -Infinity;

  for (let i = 0; i < elements.length; i++) {
    let actual = elements[i];

    if (typeof actual === "number" && !Number.isNaN(actual)) {
      if (actual > max) {
        max = actual;
      }
    }
  }

  return max;
}

module.exports = findMax;
