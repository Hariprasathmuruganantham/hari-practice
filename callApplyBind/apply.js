let fullname=function(a,b,c){console.log(a+" "+b+" "+c+" " +this.firstname+" "+this.lastname)   ;
}

let obj1= {
    firstname:"hari",
    lastname:"prasath",
    
}
let obj2 ={
    firstname:"muthu",
    lastname:"pandi",

}
fullname.apply(obj1,["hi","this","is"]) // apply method is used to borrow the method of one object to another object
fullname.apply(obj2,["hi","this","is"]) // apply method is used to borrow the method of one object to another object