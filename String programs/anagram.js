let str1 ="race"
let str2="care"
str1 = str1.replace(/\s/g, "").toLowerCase(); 
str2 = str2.replace(/\s/g, "").toLowerCase();
if(str1.length==str2.length){
if(str1.split("").sort().join("")===str2.split("").sort().join("")){
    console.log("itr is anangram");
    
}
else
{
    console.log("not a anagram");
    
}
}


