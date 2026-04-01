let str1="hello world"
let str2="welcome to javascript"
let str3="bye"
//length of the string
console.log(str1.length);
//using index to print the char
console.log(str2[2])
//uppercase
console.log(str2.toUpperCase())
//lowercase
console.log(str1.toLowerCase())
//slice
console.log(str2.slice(3,4));
console.log(str2.slice(3));
//split
console.log(str1.split("o",1))
//trim
console.log(str2.trim())
//replace
console.log(str1.replace("l","i"))
//By using the replace we are replacing the all the matching characters
console.log(str1.replace(/l/g,"i"))
//for space
console.log(str2.replace(/\s+/g,""))
//using the replace all
console.log(str2.replaceAll("a","u"))
//concat
console.log(str1.concat(" ",str2," ",str3))
//using +operator
console.log(str1+" "+str2+" "+str3)
//template literals `${}`
let v="good evening all"
let z= `hi all ${v}`
console.log(z);

//includes()
console.log(str1.includes("hello",7))
//charAt
console.log(str1.charAt(4))
//indexOf
console.log(str2.indexOf("a"))
//lastIndexOf
console.log(str2.lastIndexOf("z"))