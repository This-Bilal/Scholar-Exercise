// SECTION A
// 1.
const letters = ["a", "b", "c", "d", "e"]
let result = letters.slice(1, 4)
console.log(result);

// 2.
console.log(letters);

// 3 & 4.
let res = letters.splice(2, 1)
console.log(res);

// 5.
console.log(letters);

// 6.
letters.splice(2,1, "x")
console.log(letters);

letters.splice(2,1, "y")
console.log(letters);

// SECTION B
const nums = [3, 7, 10, 7, 2]
// 1.
console.log(nums.includes(10));

// 2.
console.log(nums.indexOf(7));

// 3.
console.log(nums.lastIndexOf(7));

// 4.
const x = nums.find(numz => numz >= 6)
console.log(x);

// 5. 
const index = nums.findIndex(value => value > 6)
console.log(index);

// 6.
const response = nums.some(lot => lot % 2 === 0)
console.log(response);

// 7.
const even = nums.every(evens => evens > 0)
console.log(even);

// SECTION C
// 1.
const prices = [100, 50, 25, 10]
const newTax = prices.map(function(tax) {
    return tax * 1.075
})

console.log(newTax);

// 2. 
let expensive = prices.filter(red => red >= 50)
console.log(expensive);

// 3.
let total = prices.reduce(function(tol, net) {
    return tol + net;
})

console.log(total);

// 4. 
let high = prices.filter(numA => numA >= 50).reduce(function(numA, numB) {
    return numA + numB;
})

console.log(high);

// SECTION D
const numberz = [10, 2, 1, 20]
// 1.
console.log(numberz.sort((a, b) => a - b));

// 2.
console.log(numberz.sort((a, b) => b - a));

// 3.
const fruits = ["banana", "Apple", "mango"]
let fruit = fruits.toString()
console.log(fruit);
console.log(fruit.toLowerCase());

// SECTION E
const student = [
    {
        name: "Ada",
        score: 91
    },
    {
        name: "Ben",
        score: 55
    },
    {
        name: "Chi",
        score: 78
    },
    {
        name: "Dan",
        score: 55
    }
]

// 1.
let names = student.map(namez => namez.name)
console.log(names);

// 2.
let scores = student.filter(scorez => scorez.score >= 60)
console.log(scores);

// 3.
let higher = student.find((students => students.score === 55))
console.log(higher);

// 4.
const reduced = student.reduce(function(sum, values) {
    return sum + values.score
}, 0);

console.log(reduced);

const average = reduced / student.length
console.log(average);

// 5. 
let ascend = student.sort((function(a, b){
    return a.score - b.score
}))

console.log(ascend);

// 6. 
let alpha = student.sort((function(a, b) {
    return a.name.localeCompare(b.name)
}))

console.log(alpha);