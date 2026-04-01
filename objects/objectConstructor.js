function bike(name,price,color){
    this.name=name;
    this.price= price;
    this.color=color;
    this.ride=()=>{console.log(`riding the ${this.name} bike`)};
}
let hunter=new bike("hunter350","1.5l","red")
hunter.mileage="35kmpl"

console.log(Object.keys(hunter));
console.log(Object.values(hunter));
console.log(Object.entries(hunter));



// console.log(hunter)
// delete hunter.price
// console.log(hunter.price);


// console.log(hunter.mileage)