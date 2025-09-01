const user2={
    name:"kishore",
    age:22
};

function greet({name,age}){
    console.log(`hello ${name},you are ${age} year`)
}
greet(user2);