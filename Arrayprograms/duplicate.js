let arr=[1,2,3,4,5,6,7,8,9,10,1,2,3,4,5]
let freq ={}
let duplicate=[]
for (item of arr){
    freq[item]=(freq[item]||0)+1
}
console.log(freq);
for (let value in freq){
     if(freq[value]>1){
duplicate.push(value)
    }
}
console.log(duplicate)
