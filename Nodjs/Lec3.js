//core module 
const fs=require('fs');
//third party module 
const moment=require('moment');
//local module 
const add=requre('./Module');
const sum= add(2,8);
console.log("Sum is : ", sum);
fs.writeFile('result.txt', 'the sum is ${sum}');
console.log('current date and time is: ', moment().format('MMMM '))