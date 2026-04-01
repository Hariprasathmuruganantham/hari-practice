let str="I love indij indik"
let str1=""
let word=str.split(" ")
//console.log(word);
// for(let i=0;i<word.length;i++){
// if(word[i].length>str1.length){
//     str1=word[i]
// }
// }
// console.log(str1)


for(item of word){
    if(item.length>=str1.length){
        str1=item
    }
}
console.log(str1)

let aj="Employee123SH78R24"
let gg=aj.toLowerCase()
console.log(gg);
