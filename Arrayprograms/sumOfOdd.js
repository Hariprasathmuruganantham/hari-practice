let a=[1,2,3,4,5,6,7,8,9]
let odd=0
a.forEach(element => {
   // console.log(element);
    
    if(element%2==1){
odd=odd+element
    }
});
console.log(odd);
