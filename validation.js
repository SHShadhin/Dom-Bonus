// check type validation
// string, number, boolean;
const number = 222;
if (typeof number === 'number') {
  console.log('This is a number')
} else {
  console.log('This is not a number')
}

const number2 = '222';
if (typeof number2 === 'number') {
  console.log('This is a number')
} else {
  console.log('This is not a number')
}

// check array or object
const numbers = [3, 53, 55, 23, 88];
console.log(Array.isArray(numbers))// check array or not 
const shadhin = {name: 'Shadhin', job: 'Student', Class: 'Seven'}
console.log(typeof (numbers));
console.log(typeof (shadhin));


// check isNaN or not a number
// isNaN er vitore jai thakuk se first a otake number a convert kore tarpor check kore.

console.log(isNaN(55))
console.log(isNaN('55'))
console.log(isNaN('abc'))
console.log(isNaN([]))
console.log(isNaN({}))

console.log(Number('')) // 0 return korbe.