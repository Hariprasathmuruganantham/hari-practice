// function add(x,y,cb1,cb2){
//     let a=x+y
//     cb1(x,y,cb2,a)

// }
// function sub(a,b,cb2,res){
//     let s= a-b
//     cb2(res,s)
// }
// function res(a,b){
// console.log(`result of add ${a}`)
// console.log(`result of add ${b}`)
// }
// add(20,10,sub,res)

//Async
// let order
// function placeorder(){
//     console.log("order pizza");
//     setTimeout(() => {
//         order="pizza"
//         console.log(order);
        
//     }, 3000);
//     console.log("order placed");
    
    
// }
// placeorder()
// console.log(order);

//making As the sync

let order
function placeorder(order1,review){
    console.log("order pizza");
    setTimeout(() => {
        order="pizza"
        order1();
        review();
        }, 3000);
    console.log("order placed");
    
    
}
function order1(){
    console.log(order);
    
}
function review(){
    setTimeout(() => {
        console.log("order reviewed");
        
    }, 2000);
}
placeorder(order1,review)
