let a=[3,5,7,8,10,9,56,88,7,55,20,30]
let b=[]
a.forEach(element => {
    if(element%3==0&&element%5==0){
b.push(element)
    }
});
console.log(b);
