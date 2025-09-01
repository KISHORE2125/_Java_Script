// call back function

function process(callback){
    console.log("Processing");
    callback();
}

function done(){
console.log("Task Completed");

}
process(done);

