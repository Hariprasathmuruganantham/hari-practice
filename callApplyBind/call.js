let fullname=function(a){console.log(a+" " +this.firstname+" "+this.lastname)   ;
}

let obj1= {
    firstname:"hari",
    lastname:"prasath",
    
}
let obj2 ={
    firstname:"muthu",
    lastname:"pandi",

}
fullname.call(obj2,"Hi") // call method is used to borrow the method of one object to another object
fullname.call(obj1,"Hi") // call method is used to borrow the method of one object to another object