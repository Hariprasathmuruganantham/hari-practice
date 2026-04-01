let str="hariprasath"
let freq={}
for (item of str.toLowerCase()){
    if(item>="a"&& item<="z"){
        freq[item]=((freq[item]||0)+1)}
}
console.log(freq);
