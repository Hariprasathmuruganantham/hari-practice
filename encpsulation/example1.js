class Bank{
    #bal=50000;
    #pin=1234
    accno=1234567890;
    get getBal(){
        return this.#bal
    }
    get getpin(){
        return this.#pin
    }
    set setpin(pin){
        this.#pin=pin;
    }
}
let b= new Bank();

console.log(b.getBal);
console.log(b.getpin);
b.setpin=4321
console.log(b.getpin);
