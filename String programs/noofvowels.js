let str="hello world"

let freq={}
    for (item of str.toLowerCase()){
        if(item>="a"&& item<="z"){
            if("aeiou".includes(item)){

freq[item]=(freq[item]||0)+1
            }
        }
            
            }

            //console.log(`vowels : ${str1}`);
            console.log(freq);
            
            