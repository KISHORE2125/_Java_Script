const user={
    name:"kishore",
    address:{
        city:"chennai",
        state:"tamil nadu"
    }
};

const{name,address:{city,state}}=user;
console.log(name);
console.log(city);
console.log(state);