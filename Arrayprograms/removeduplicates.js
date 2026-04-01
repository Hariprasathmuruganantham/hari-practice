let arr=[1,2,3,4,5,6,7,8,9,10,1,2,3,4,5]
let unique = new Set(arr);
let uniqueArray = [...unique];
//console.log(uniqueArray);

//includes
let unique1=[]
for (item of arr){
    if(!unique1.includes(item)){
        unique1.push(item)
    }
}
//console.log(unique1);

//for loop
let unique2=[]
for(item of arr){
    let found=false;
    for (let i=0;i<unique2.length;i++){
if (unique2[i]===item){
    found=true;
    break;
}
    }
    if (!found){
        unique2.push(item)
    }
}
console.log(unique2);


