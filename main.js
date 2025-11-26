//  STRING MASALALAR

function countA(str) {
  const trimmedStr = str.trim();
  let count = 0;
  for (let i = 0; i < trimmedStr.length; i++) {
    if (trimmedStr[i].toLowerCase() === 'a') {
      count++;
    }
  }
  return count;
}
// console.log( countA("   salom dunyo aA   ")); //  (sAlom dunyo aA)

// 2
//  
function countA(str) {
  let trimmedStr = str;
  let start = 0;
  let end = str.length - 1;

  while (start < str.length && trimmedStr[start] === ' ') {
    start++;
  }

  while (end >= start && trimmedStr[end] === ' ') {
    end--;
  }

    trimmedStr = trimmedStr.substring(start, end + 1);
}

// 3
function reverseString(str) {
  return str.split('').reverse().join('');
}
// console.log( reverseString("hello"));  olleh

// 4
function countWords(str) {
  return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}
// console.log( countWords("   Hello world! Bu string.   ")); // Ожидаем 4

// 5
function checkAtSymbol(password) {
  return password.includes('@');
}
// console.log( checkAtSymbol("password123"));  false
// console.log( checkAtSymbol("user@domain.com")); true

// 6
function formatName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) {
    return fullName; 
  }
  const firstNameInitial = parts[0][0].toUpperCase();
  const lastName = parts.slice(1).join(' ');
  return `${firstNameInitial}. ${lastName}`;
}
// console.log( formatName("Ali Valiyev")); 
// console.log( formatName("Jon Kleyton"));

//  NUMBER MASALALARI
 
// 7
function extractNumber(str) {
  return parseInt(str, 10);
}
console.log( extractNumber("150px")); 

// 8
function extractFloat(str) {
  return parseFloat(str);
}
console.log( extractFloat("12.5kg"));
// 9
function fixFloatSum(num1, num2) {
  // Return a numeric value rounded to 1 decimal place
  return Math.round((num1 + num2) * 10) / 10;
}
console.log( fixFloatSum(0.1, 0.2)); 

// 10
function isWholeNumber(num) {
  return Number.isInteger(num);
}
console.log( isWholeNumber(10)); 
console.log( isWholeNumber(10.5));

// 11
function isNumberNotNaN(value) {
  return !isNaN(value) && typeof value === 'number';
}
console.log( isNumberNotNaN(123)); 
console.log( isNumberNotNaN(NaN));
console.log(isNumberNotNaN("hello")); 

// 12
function convertBase(num) {
  return {
    binary: num.toString(2),
    octal: num.toString(8),
    hexadecimal: num.toString(16)
  };
}
console.log( convertBase(255));


//  OBJECT MASALALARI 
 

// 13
function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log( getObjectKeys({ a: 1, b: 2, c: 3 }));

// 14
function getObjectValues(obj) {
  return Object.values(obj);
}
console.log(getObjectValues({ a: 1, b: 2, c: 3 })); 

// 15
function getObjectEntries(obj) {
  return Object.entries(obj);
}
console.log( getObjectEntries({ a: 1, b: 2 })); 

// 16
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
  return Object.assign({}, obj1, obj2);
}
console.log( mergeObjects({ a: 1 }, { b: 2, a: 3 }));

// 17
function isObjectFrozen(obj) {
  return Object.isFrozen(obj);
}
const user = { name: "Ali" };
Object.freeze(user);
console.log( isObjectFrozen(user));
 
// 18
function createProtoLessObject(key, value) {
  const obj = Object.create(null);
  obj[key] = value;
  return obj;
}
const protoLess = createProtoLessObject("name", "John");
console.log( protoLess);
console.log( Object.prototype.hasOwnProperty.call(protoLess, 'name')); 
console.log( protoLess.toString); 


//  IV. ARRAY MASALALARI 
 
// 19
function addElement(arr, element) {
  arr.push(element);
  return arr;
}
console.log(addElement([1, 2], 3)); 
// 20
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log( findMax([10, 5, 20, 8])); 

// 21
function filterPositive(arr) {
  return arr.filter(num => num > 0);
}
console.log( filterPositive([-1, 5, 0, 10, -3])); 

// 22
function doubleElements(arr) {
  return arr.map(num => num * 2);
}
console.log( doubleElements([1, 2, 3]));

// 23
function sumArray(arr) {
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}
console.log( sumArray([1, 2, 3, 4])); 

// 24
function mergeArraysConcat(arr1, arr2) {
  return arr1.concat(arr2);
}
console.log( mergeArraysConcat([1, 2], [3, 4]));

// 25
function reverseArrayManually(arr) {
  const newArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);
  }
  return newArr;
}
console.log( reverseArrayManually([1, 2, 3]));

// 26
function includesElement(arr, element) {
  return arr.includes(element);
}
console.log( includesElement([1, 2, 3], 2)); 
console.log( includesElement([1, 2, 3], 5)); 


//  Array Methods (forEach, map, filter)
 

// 1) forEach

const numbers1 = [3, 6, 10, 5, 1, 4];
let sumOfEvenSquares = 0;

numbers1.forEach(num => {
  if (num % 2 === 0) {
    sumOfEvenSquares += num * num;
  }
});

console.log( sumOfEvenSquares); //  6*6 + 10*10 + 4*4 = 36 + 100 + 16 = 152


// 2

const students = [
  { name: "Ali", scores: [5, 4, 3, 5] },
  { name: "Vali", scores: [3, 2, 4, 3] },
  { name: "Javlon", scores: [2, 4, 3, 4] },
];

students.forEach(student => {
  let totalScore = 0;
  student.scores.forEach(score => {
    totalScore += score;
  });

  const average = (totalScore / student.scores.length).toFixed(2); 

  console.log('(forEach): ${student.name}: ${average}');
});



// 3

const transactions = [
  { type: "income", amount: 500000 },
  { type: "expense", amount: 100000 },
  { type: "income", amount: 200000 },
  { type: "transfer", amount: 50000 }, 
  { type: "expense", amount: 80000 },
];

let balance = 0;

transactions.forEach(transaction => {
  if (transaction.type === 'income') {
    balance += transaction.amount;
  } else if (transaction.type === 'expense') {
    balance -= transaction.amount;
  }
});

console.log(" Final balance:", balance); //  500k - 100k + 200k - 80k = 520000


// 4

const fullNames = ["Ali Karimov", "Laylo Usmonova", "Javlon Bekmurodov"];

const users = fullNames.map(fullName => {
  const parts = fullName.split(' ');
  const firstName = parts[0];
  const lastName = parts.slice(1).join(' '); 
  return {
    firstName: firstName,
    lastName: lastName
  };
});

console.log(" Converted users:", users);

// [
//   { firstName: 'Ali', lastName: 'Karimov' },
//   { firstName: 'Laylo', lastName: 'Usmonova' },
//   { firstName: 'Javlon', lastName: 'Bekmurodov' }
// ]



// 5

const prices = [120000, 3500000, 500, 987654];
const UZS_TO_USD_RATE = 12000;

const dollarPrices = prices.map(uzsPrice => {
  const usdPrice = (uzsPrice / UZS_TO_USD_RATE).toFixed(2);
  return `${usdPrice}$`;
});

console.log(" Prices in USD:", dollarPrices);

// (агар курс 12000):
// [ '10.00$', '291.67$', '0.04$', '82.31$' ]



// 6

const tasks = [
  { title: "Uylarni tozalash", completed: true },
  { title: "o'qishni tugallash", completed: false },
  { title: "do'konga borish", completed: true },
];

const taskStatuses = tasks.map(task => {
  const status = task.completed ? "tugallangan" : "tugallanmagan";
  return `${task.title} - ${status}`;
});
console.log( taskStatuses);

// [
//   'Uylarni tozalash - tugallangan',
//   "o'qishni tugallash - tugallanmagan",
//   'do\'konga borish - tugallangan'
// ]


// 7) filter

const products = [
  { name: "Qalam", price: 50000, inStock: true },
  { name: "Noutbuk", price: 8000000, inStock: true },
  { name: "sumka", price: 490000, inStock: true },
  { name: "Mobil telefon", price: 1500000, inStock: false },
  { name: "Workbook", price: 550000, inStock: true },
];

const expensiveInStock = products.filter(product => {
  const minPrice = 500000;
  return product.price > minPrice && product.inStock === true;
});

console.log( expensiveInStock);




// 8


const words = ["Apple", "banana", "Cherry", "date", "Elderberry", "grape"];

const filteredWords = words.filter(word => {
  const isLongerThanFive = word.length > 5;
  const isFirstLetterUppercase = word[0] >= 'A' && word[0] <= 'Z';

  return isLongerThanFive && isFirstLetterUppercase;
});

console.log(" Filtered words:", filteredWords);