let car={
    manfacturer:"Tata",
    model:"Nexon",
    year:2020,  
    color:"red",
    start:function(){
        console.log("car started");     
    },
    seater:5
}

let car2=Object.create(car)
console.log(car2.color);
car2.start()
car2.color="blue"
console.log(car2.color);
car2.start=()=>{console.log("car2 started")};
car2.start()