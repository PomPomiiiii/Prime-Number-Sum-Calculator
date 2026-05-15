function sumPrimes(num) {
  // If number is less than 2, return 0
  if (num < 2) {
    return 0;
  }

  // Function to check if a number is prime
  function isPrime(number) {
    if (number < 2) return false;

    for (let i = 2; i <= Math.sqrt(number); i++) {
      if (number % i === 0) {
        return false;
      }
    }

    return true;
  }

  let sum = 0;

  // Loop through all numbers from 2 to num
  for (let i = 2; i <= num; i++) {
    if (isPrime(i)) {
      sum += i;
    }
  }

  return sum;
}

// Example tests
console.log(sumPrimes(10)); // 17 (2 + 3 + 5 + 7)
console.log(sumPrimes(20)); // 77
console.log(sumPrimes(1));  // 0