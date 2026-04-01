let p1= new Promise((reslove,reject)=>{
    setTimeout(() => {
       // console.log("url launched");
        reslove("success");
        reject("failure");
    }, 1000);
})
    
let p2=new Promise((resolve,reject)=>{
    setTimeout(() => {
       // console.log("login");
        resolve("login success");
        reject("login fail")
        
    }, 2000);
})


let p3=new Promise((reslove,reject)=>{
    setTimeout(() => {
       //console.log("homepage launched");
        reslove("hompage launced ")
        reject("homepage failed")
    }, 2000);
})

//promise all and promise any
Promise.any([p1,p2,p3]).then((result)=>{console.log(result);
}).catch((error)=>{console.log(error);
})