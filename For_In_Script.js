const person={name:"kishore",
    age:22,
    city:"chennai"
};
       /// using a for in loop
   for(const key in person){
    console.log(`${key}:${person[key]}`);
   }