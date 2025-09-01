console.log("hello");                // fixed spelling
console.log("2" + 1);                // "21" (string concatenation)
console.log("5" + 2);                // "52" (string concatenation)
console.log(true + 1);               // 2 (true = 1)
console.log(false + 1);              // 1 (false = 0)
console.log("10" - true);            // 9 ("10" -> 10, true -> 1)

console.log("--------explicit--------");

console.log(Number("123"));          // 123 (string to number)
console.log(String("abc"));          // "abc"
console.log(String(123));            // "123"
console.log(Boolean(0));             // false
console.log(Boolean());             // false
console.log(Boolean("hi"));             // true


