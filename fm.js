// 1. Given [1,2,3,4], return a new array with each number doubled.
// 2. From [{id:1,name:"Ada"},{id:2,name:"Linus"}], return an array of just the names.
// 3. Convert ["10","11","12"] into numbers using map (avoid common pitfalls).
// 4. Given ["a","b","c"], return [{index:0,value:"a"}, {index:1,value:"b"}, ...].
// 5. From [{price:100},{price:250.5}], apply a 10% discount and return prices rounded to 2 decimals.
// 6. From [{user:{email:"a@x.com"}},{user:null},{}, {user:{email:"b@y.com"}}], return an array of emails, using "N/A" when missing.
// 7. Given [" Hello ","world  ","  map "], trim whitespace and uppercase each string.
// 8. From ["Hello World","JS map rocks!"], return URL-friendly slugs (lowercase, spaces → -, non-alphanumerics removed).
// 9. Given ["2025-01-01","2025-08-25"], return Unix timestamps (ms since epoch).
// 10. From [{x:0,y:0},{x:3,y:4},{x:-5,y:12}], return Euclidean distances from origin.
// 11. Given [{id:1,tags:["a","b"]},{id:2,tags:["b"]}], return an array of {id, tagCount}.
// 12. You get a sparse array like const a = []; a[2]=10; a[5]=20;. Using map, produce a new array where holes become null and values are unchanged.
// 13. In the browser, given document.querySelectorAll("li.item"), map to an array of each element’s trimmed text content.
// 14. Given an array of URLs ["/api/u/1","/api/u/2"], use map with async callbacks to fetch JSON and then collect the parsed results.
// 15. From ["a b","c","d e f"], return a *flat* array of words (use flatMap or map + a separate flattening step).

// Given [1,2,3,4], return a new array with each number doubled.

// let arr=[1,2,3,4];

// let newarr =arr.map(tree=>tree*2);
// console.log(func);

// 2. From [{id:1,name:"Ada"},{id:2,name:"Linus"}], return an array of just the names.

// let arr = [
//   { id: 1, name: "Ada", eng: 10, math: 20 },
//   { id: 2, name: "Linus", eng: 1, math: 3 },
// ];

// let newarr = arr.map((el) => ({
//   id: el.id,
//   name: el.name,
//   eng: el.eng,
//   math: el.math,
//   total: el.eng + el.math,
// }));
// console.log(newarr);
// [Ada,Linus];

// 3. Convert ["10","11","12"] into numbers using map (avoid common pitfalls).

// let box = ["10","11","12"];

// let numArr=box.map(el=>Number(el))
// console.log(numArr);

// 4. Given ["a","b","c"], return [{index:0,value:"a"}, {index:1,value:"b"}, ...].

//

// 5. From [
// {price:100},
// {price:250.5}
// ],
// apply a 10% discount and return prices rounded to 2 decimal
// let itemsPrices = [{ price: 100 }, { price: 250.5 }];
//                                         //el{price:100}
// let discountedPrice=itemsPrices.map(el=>({price:el.price- (10/100)*el.price}))
// //[{price:90},{price:225.25}]
// console.log(discountedPrice)

// 6. From [{user:{email:"a@x.com"}},{user:null},{}, {user:{email:"b@y.com"}}], return an array of emails, using "N/A" when missing.


