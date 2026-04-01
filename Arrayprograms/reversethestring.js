let str = "m@dhu!rudra*";


let letters = [];
for (let i = 0; i < str.length; i++) {
    let ch = str.charAt(i);
    if (
        (ch >= 'a' && ch <= 'z') ||
        (ch >= 'A' && ch <= 'Z')
    ) {
        letters.push(ch);
    }
}
letters.reverse();
let rev = "";
let index = 0;

for (let i = 0; i < str.length; i++) {
    let ch = str.charAt(i);

    if (
        (ch >= 'a' && ch <= 'z') ||
        (ch >= 'A' && ch <= 'Z')
    ) {
        rev += letters[index++];
        //console.log(rev);
        
    } else {
        rev += ch;
    }
}

console.log(rev); 
 