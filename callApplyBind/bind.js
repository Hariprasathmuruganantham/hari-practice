let fullname=function(a,b,c){console.log(a+" "+b+" " +c+" "  +this.firstname+" "+this.lastname)   ;
}

let obj1= {
    firstname:"hari",
    lastname:"prasath",
    
}
let obj2 ={
    firstname:"muthu",
    lastname:"pandi",

}
let bindfullname=fullname.bind(obj1,"hi","this","is"); // bind method is used to borrow the method of one object to another object
bindfullname()