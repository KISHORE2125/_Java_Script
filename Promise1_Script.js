// promise

let milkshake = new Promise((resolve, reject) => {
    let isReady = true;
    if (isReady) {
        resolve("milkshake is ready");
    } else {
        reject("milkshake isn't ready");
    }
});

milkshake
    .then((message) => {
        console.log("Yah! " + message);
    })
    .then(()=>{
        console.log("yah!hello");
    })
    .then(()=>{
        console.log("yah!hello next");
    })
    .catch((error) => {
        console.log("Oops! " + error);
    });
