//splice

// let fruits=['apple','banana','cherry','orangr'];
// fruits.splice(1,2);
// console.log(fruits);


//
// let fruits=['apple','orange'];
// fruits.splice(1,0,'banana','cherry');
// console.log(fruits);


// let words=['apple','banaba','kiwi'];
// const word=words.map(m=>m.length) 
// console.log(word);

//another method
    let words=['apple','banana','kiwi'];
    const word=words.map(m=>{
        return m.length;
    });
    console.log(word);

//similar
const arr1=[1,2,3];
const arr2=[4,5,6];

const combined=[...arr1,...arr2];
