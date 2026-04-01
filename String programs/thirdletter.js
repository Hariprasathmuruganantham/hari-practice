let str="45657hariprasath"
let count=0
for(item of str){
   
    if(item>="a"&& item<="z"){
        count++
        if(count==3){
            console.log(item);
        }
    }
    
}