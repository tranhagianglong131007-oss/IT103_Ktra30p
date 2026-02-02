let n = 50;

let sumFizz = 0;

for (let i = 1; i <= n; i++) {
  if (i % 3 === 0 ) {
    console.log("Fizz");

  } else if (i % 5 === 0) {
    console.log("Buzz");

  } else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
    sumFizz++;
  } else {
    console.log(i);
  }
}

console.log("Tổng các số in ra 'Fizz' là:", sumFizz);
