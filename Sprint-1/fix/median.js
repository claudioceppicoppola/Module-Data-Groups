// Fix this implementation
// Start by running the tests for this function
// If you're in the Sprint-1 directory, you can run `npm test -- fix` to run the tests in the fix directory

// Hint: Please consider scenarios when 'list' doesn't have numbers (the function is expected to return null)
// or 'list' has mixed values (the function is expected to sort only numbers).

function calculateMedian(list) {
  let median = 0;

  if (list.length % 2 !== 0) {
    const middleIndex = Math.floor(list.length / 2);
    median = list.splice(middleIndex, 1)[0];
  }
  else {
    const middleIndex = Math.floor(list.length / 2);
    const sumItems = list.splice(middleIndex - 1, 2);
    median = (sumItems[0] + sumItems [1]) / 2;
  }
return median;
}

module.exports = calculateMedian;
