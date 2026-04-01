//	The Addition of All Numbers in given string Input: AxB5#*eZ45jhjhh40gcg2000
//Output: The Addition of All Numbers are : 2090
let str="AxB5#*eZ45jhjhh40gcg2000g"
let sum=0;
let sum1=""
for(let i=0;i<str.length;i++){
    if(str[i]>="0" && str[i]<="9"){
      sum1+=str[i];
      
      
}else{
   
    
    if(sum1!==""){
        sum=sum+parseInt(sum1)
        sum1=""
    }
}
}
console.log(`The Addition of All Numbers are : ${sum}`);
