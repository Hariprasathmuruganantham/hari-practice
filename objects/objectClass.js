class Bike{
     constructor(name,model,price){
        this.name=name;
        this.model=model;
        this.price=price;
                }
     ride(){console.log(`riding the ${this.name} bike`)};
     }
     let hunter =new Bike("hunter","350","1.54lpa")
//      console.log(hunter)
// let activa=new Bike("activa","125","1.15lpa")
// console.log(activa) 
hunter.color="red";
console.log(hunter);
delete hunter.price
console.log(hunter);
hunter.ride()