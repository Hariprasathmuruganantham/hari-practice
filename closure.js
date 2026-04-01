var b=20
function outer(){
    var a=60;
    var b=78
    var c =90
    function inner(){
        console.log(a);
        console.log(b);
        let d=100
        function inner1(){
            console.log(a);
            console.log(c)
            console.log(d);
            
            
        } 
        inner1()
    }
return inner
    

}
let innerfunction=outer()
innerfunction()