let str="hariprasath"
let vowels=""
let con=""
for(item of str.toLowerCase()){
    if(item>="a"&&item<="z"){
        if("aeiou".includes(item)){
            vowels=vowels+item
          //  console.log(`vowels ${item}`);

    }
else{
    //console.log(`consonants : ${item}`);}}
    con=con+item
}

}
}
console.log(`vowels : ${vowels}`);
console.log(`consonants : ${con}`)