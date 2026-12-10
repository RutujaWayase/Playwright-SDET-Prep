// Online JavaScript compiler (editor)
// Write and run JavaScript online using this JS editor.

import {test, expect} from '@playwright/test';

test('Print name and city', async ({request}) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.status()).toBe(200);
  const data = await response.json();
  for(let user of data) {
    console.log('Name: ', user.name);
    console.log('City: ', user.address.city);
  }
  
});

let arr = [1, 2, 3, 4, 2, 5, 3, 6, 1];
let duplicates = arr.filter((num, index) => 
  arr.indexOf(num) !== index
  );
console.log([...new Set(duplicates)]);


//abcxyabc

function lastnonRep(str){
  if(typeof str !== 'string' || str.length === 0) {
    return "Invalid Input";
  }
  let count = {};
  for (let char of str) {
    count[char] = (count[char] || 0) +1;
    
  }
  for (let i =str.length - 1; i>=0; i--){
    if(count[str[i]] === 1){
      return str[i];
    }
  }
  return null;
  
}
console.log(lastnonRep("abcxyabc"));
console.log(lastnonRep(null));
console.log(lastnonRep("    "));

