let arr=[1,2,3,4,5,6,7,8,9,10,1,2,3,4,5]
// arr.sort((a,b)=>a-b)
// console.log(arr)

//using forloop

for(let i=0;i<arr.length;i++){
    for (let j=0;j<arr.length-1;j++){
        if(arr[j]>arr[j+1]){
            let temp =arr[i]
arr[j]=arr[j+1]
arr[j+1]=temp
        }


    }
}
console.log(arr);
