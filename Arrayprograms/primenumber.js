let arr=    [1,2,3,4,5,6,7,8,9,10]

for (let item of arr){
    var count =0;
   for (let i=1; i<=item;i++){
if(item%i==0){
    count++
}

   }
   if (count==2){
    console.log(item);
    
}
}
