let words = ["car", "bicycle", "aeroplane", "bus"];

let longest = words.reduce((a, b) => 
  a.length > b.length ? a : b
);

console.log(longest); // "aeroplane"
