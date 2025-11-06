let numbers = ["1", "2", "3", "4", "5"]

for (let number of numbers) {
    console.log(number)
}

let count = 5

while (count >= 1) {
    console.log(count)
    count--
}

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i]);
  }
}

let total = 0;
for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}

console.log("Sum:", total);



