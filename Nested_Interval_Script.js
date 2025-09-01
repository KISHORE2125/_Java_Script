//using a nested time out
setTimeout(()=>{
    console.log("1 made tea");

    setTimeout(()=>{
        console.log("2 toasted bread");

        setTimeout(()=>{
            console.log("3 fried egg");

            setTimeout(()=>{
                console.log("4 served breakfast");
            },4000);
        },3000);
    },2000);
},1000);