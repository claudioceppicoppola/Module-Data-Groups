function dedupe(elements) {
  let result = [];

  for (let i = 0; i < elements.length; i++) {
    let actual = elements[i];

    if (result.indexOf(actual) === -1) {
      result.push(actual);
    }
  }

  return result;
}

module.exports = dedupe;
