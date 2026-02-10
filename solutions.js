// Problem 1: Reverse a String

let newText="hello"
function reverseString(str) {
  let result=""
  for(let i=str.length-1;i>=0;i--){
    result +=str[i]
  }
  return result;
}
console.log(reverseString(newText));  // "olleh"


// Problem 2: Check Palindrome (String)

function isPalindrome(str) {
  return str === reverseString(str);
}
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false


// Problem 3: Find Largest Number in Array

function findLargest(arr) {
  let largest = arr[0];
  for (let i = 1; i<arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(findLargest([3, 7, 2, 9, 5])); // 9


// Problem 4: Factorial Calculator

const factorial=(n)=>{
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}
console.log(factorial(5)); // 120


// Problem 5: FizzBuzz

function fizzBuzz() 
{
  for (let i = 1; i <= 100; i++) 
  {
    if (i % 3 === 0 && i % 5 === 0) 
    {
      console.log("FizzBuzz");
    } 
    else if (i % 3 === 0) 
    {
      console.log("Fizz");
    } 
    else if (i % 5 === 0) 
    {
      console.log("Buzz");
    }
    else 
    {
      console.log(i);
    }
  }
}


// Problem 6: Sum of Array

let numbers=[1,2,3,4,5]
let sum=0
for(let i=0;i<numbers.length;i++) {
  sum=sum+numbers[i]
}
console.log(sum); // 15


// Problem 7: Count Vowels

  let text="javascript"
  let count=0
  for(let i=0;i<text.length;i++){
    if("aeiou".includes(text[i])){
        count++
    }
  }
console.log("vowels=",count); // 3


// Problem 8: Prime Number Check

function Prime(num) {
  if (num <= 1) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(Prime(7)); // true
console.log(Prime(10)); // false


// Problem 9: Remove Duplicates (Array)

function removeDuplicates(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // [1,2,3,4]



// Problem 10: Merge Arrays and Remove Duplicates

function mergeArrays(arr1, arr2) {
  return removeDuplicates(arr1.concat(arr2));
}
console.log(mergeArrays([1,2,3], [3,4,5])); // [1,2,3,4,5]


// Problem 11: Find Missing Number (1–100)


function findMissing(arr, n) {
  let expectedSum = n * (n + 1) / 2;
  let actualSum = arr.reduce((a, b) => a + b, 0);
  return expectedSum - actualSum;
}

console.log(findMissing([1,2,3,4,5,6,7,8,10], 10)); // 9


// Problem 12: Array Rotation

function rotateArray(arr, n) {
  let rotated = [];

  for (let i = n; i < arr.length; i++) {
    rotated.push(arr[i]);
  }
  for (let i = 0; i < n; i++) {
    rotated.push(arr[i]);
  }
  return rotated;
}
console.log(rotateArray([1,2,3,4], 2)); // [3,4,1,2]



// Problem 13: Anagram Check

let str1="listen"
let str2="silent"
let string = str1.split("").sort().join("")
let string2 = str2.split("").sort().join("")
if(string===string2)
   console.log("true")
else
    console.log("false") //true


// Problem 14: Find Duplicates

function findDuplicates(arr) {
  let duplicates = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }
  return duplicates;
}
console.log(findDuplicates([1,2,3,2,1,4])); // [1,2]


// Problem 15: Capitalize Words

function capitalizeWords(sentence) {
  let words = sentence.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    result.push(word[0].toUpperCase() + word.slice(1));
  }
  return result.join(" ");
}
console.log(capitalizeWords("hello world")); // "Hello World"


// Problem 16: Longest Word

function longestWord(sentence) {
  let words = sentence.split(" ");
  let longest = words[0];

  for (let i = 1; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}
console.log(longestWord("I love programming")); // programming


// Problem 17: Array Chunking

function chunkArray(arr, size) {
  let chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}
console.log(chunkArray([1, 2, 3, 4, 5], 2)); // [[1,2],[3,4],[5]]


// Problem 18: Second Largest Number
function secondLargest(arr) {
  let unique = removeDuplicates(arr);
  unique.sort(function(a, b) {
    return b - a;
  });
  return unique[1];
}
console.log(secondLargest([10, 20, 20, 5, 8])); // 10


// Problem 19: Sum of Digits
function sumOfDigits(num) {
  let sum = 0;
  let str = num.toString();

  for (let i = 0; i < str.length; i++) {
    sum += Number(str[i]);
  }
  return sum;
}
console.log(sumOfDigits(1234)); // 10


// Problem 20: Object Deep Clone

function deepClone(obj) {
  if (obj === null || typeof obj !== "object"){
    return obj;
  } 

  let copy = Array.isArray(obj) ? [] : {};

  for (let key in obj) {
    copy[key] = deepClone(obj[key]);
  }

  return copy;
}




