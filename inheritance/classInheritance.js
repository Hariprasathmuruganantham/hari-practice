class Animal{
    static kingdom = "Animalia";
   static name1="lion"
    static sound(){
        console.log("roar");
    }
 static   greet(){
        console.log(`hello from ${this.name1}`);
        
    }
}
class Dog extends Animal{
static kingdom="canine"
//static name1="pitbull"

}
Dog.sound();
console.log(Dog.kingdom);
console.log(Dog.name1);
console.log(Animal.name1);
Animal.greet()
Dog.greet();