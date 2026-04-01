let  arr=[1,2,3,4,5,6,7,8,9,10,1,2,3,4,5]
let freq={}
for (let item of arr){
    freq[item]=(freq[item]||0)+1
}
console.log(freq)
let duplicates={}
for (let value in freq){
    if(freq[value]>1){
        duplicates[value]=freq[value]
    }
}
console.log(duplicates)