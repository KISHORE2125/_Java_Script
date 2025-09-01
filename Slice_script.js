//slice 

const fruit=['apple','banana','orange','grape','kiwi'];

//Basic slicing
console.log(fruit.slice(1,3));
console.log(fruit.slice(2));
console.log(fruit.slice());

//negative indices
console.log(fruit.slice(-2));
console.log(fruit.slice(-3,-1));
console.log(fruit.slice(1,-1));