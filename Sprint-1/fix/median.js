// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function allNumbers(list) {
  const allNumbersArray = Array.isArray(list) && list.filter(item => typeof item === 'number' && Number.isFinite(item));
    if (!allNumbersArray || allNumbersArray.length === 0) {
    return null;
  }
return allNumbersArray;
}

function calculateMedian(allNumbersArray) {
  const validArray = allNumbers(allNumbersArray);
    if (validArray === null) {
      return null;
    }

  let median = 0;
  validArray.sort((a, b) => a - b);

  if (validArray.length % 2 !== 0) {
    const middleIndex = Math.floor(validArray.length / 2);
    median = validArray.splice(middleIndex, 1)[0];
  }
  else {
    const middleIndex = Math.floor(validArray.length / 2);
    const sumItems = validArray.splice(middleIndex - 1, 2);
    median = (sumItems[0] + sumItems [1]) / 2;
  }
return median;
}

module.exports = calculateMedian;
