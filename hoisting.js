//console.log(nam);
//console.log(name1);
//console.log(name2);
//f1()
//a()
var nam ="hari" // Logs "undefined" due to hoisting of variable declaration
let name1="hari"
const name2="hari"
//console.log(h)
function f1(){
    console.log(h);
    
    console.log("f1")
    //let h=19
}
let a=function(){
    console.log("f2");
}

let t=(function(){return "hari"})()

