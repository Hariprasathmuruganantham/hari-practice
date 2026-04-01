let str="hhyyttggyytgjfhsiyt"
let str1=""

console.log(str);
for (item of str.toLowerCase()){
    if(item=="t"){
        str1=str1+item.toUpperCase()
    }
    else{
        str1=str1+item
    }
}
console.log(str1);
