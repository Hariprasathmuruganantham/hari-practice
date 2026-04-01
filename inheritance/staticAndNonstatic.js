class Animal{
    static kingdom = "Animalia";
    name1="lion"
    static sound(){
        console.log("roar");
    }
    greet(){
        console.log("hello");
        
    }
}
Animal.sound();
console.log(Animal.kingdom);
console.log(Animal.name1);
let a=new Animal();
console.log(a.name1);

a.greet();