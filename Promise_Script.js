let icecreampromise=new Promise((succ,failu)=>{
    let icecreamready=true;
    if(icecreamready){
        succ("ice cream is ready");
    }
    else{
        failu("no ice cream today");
    }
});
async function geticecream(){
    try{
        let message =await icecreampromise;
        console.log("yah!❤️‍🔥"+message);

    }catch(error){
        console.log("oops!"+error);
    }
}
geticecream();