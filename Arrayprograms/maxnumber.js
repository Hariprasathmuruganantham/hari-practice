let arr=    [1,2,3,4,5,6,7,8,9,10,90]
// by using the Math.max function
let max=Math.max(...arr)
//console.log(max);
//by using the for of 
let max1=arr[0]
for(item of arr){
    if(item>max1){
        max1=arr[item]
    }
}
//console.log(max1);
//forloop
let max2=arr[0]
for(let i=0;i<arr.length;i++){
    if(arr[i]>max2){
        max2=arr[i]
    }}
console.log(max2);


