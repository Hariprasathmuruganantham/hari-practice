//Max()
console.log("max()");
let a=[1,22,33,44,33,55,76,55,778]
console.log(Math.max(...a));
console.log(Math.max(1,22,33,44,33,55,76,55,778));

//math.Abs()
console.log("Math.Abs()");

console.log(Math.abs(-2))
console.log(Math.abs(-10))
console.log(Math.abs())

//Math.Round()
console.log("Math.Round()");
console.log(Math.round(2.3))
console.log(Math.round(2.8))
console.log(Math.round(2.5))    
console.log(Math.round(-2.3))
console.log(Math.round(-2.8))
console.log(Math.round(-2.5)) 
//Math.floor() it will round down to the nearest integer
console.log("Math.floor()");
console.log(Math.floor(2.3))
console.log(Math.floor(2.8))
console.log(Math.floor(2.5))
console.log(Math.floor(-2.3))
console.log(Math.floor(-2.8))
console.log(Math.floor(-2.5))
//Math.ceil() it will round up to the nearest integer
console.log("Math.ceil()");
console.log(Math.ceil(2.3)) 
console.log(Math.ceil(2.8))
console.log(Math.ceil(2.5))
console.log(Math.ceil(-2.3))
console.log(Math.ceil(-2.8))
console.log(Math.ceil(-2.5))

//math.sqrt()
console.log("Math.sqrt()");
console.log(Math.sqrt(16));
console.log(Math.sqrt(4));
console.log(Math.sqrt(0));
console.log(Math.sqrt(36));
console.log(Math.sqrt(77));
//math.random()
console.log("Math.random()");
console.log(Math.random());

//to get the range from 0-6
console.log("range0-6");

for(let i=0;i<=6;i++){
    console.log(Math.floor(Math.random()*6))
}

//customize range
console.log("customize range");
for(let i=0;i<10;i++){
    console.log(Math.floor(Math.random()*(30-20)+20)+1);
    
}