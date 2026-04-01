let str="hariprasath"
let res1=""
for (item of str){
    if(!res1.includes(item)){
        res1=res1+item
    }
}
//console.log(res1);
// for loop
let res2=""
for (let i = 0; i < str.length; i++) {
    let isDuplicate = false;
 for (let j = 0; j < res2.length; j++) {
        if (res2[j] === str[i]) {
            isDuplicate = true;
            break;
        }
    }
    if (!isDuplicate) {
        res2 += str[i];
    }
}



console.log(res2);

