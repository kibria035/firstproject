
// Print the first 20 numbers (1–20)

for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// Print odd and even numbers from 1–50
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// Print numbers from 0–100 divisible by 5


for (let i = 0; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}


// // Print the sum of odd numbers from 0–50
let sum = 0;

for (let i = 0; i <= 50; i++) {
    if (i % 2 !== 0) {
        sum = sum + i;
    }
}

console.log("Sum of odd numbers:", sum);


 let sum1 = 0;

for (let j = 0; j <= 50; j++) {
    if (j % 2 === 0) {
        sum1 = sum1 + j;
    }
}

console.log("Sum of even numbers:", sum1);

