function fun (callback1,callback2){
    console.log("hello");

    callback1(callback2)
    
}
function fun2(callback){
    callback()
    console.log("byeee");

    
}
function fun3(){
    console.log("greeting");
    
}
fun(fun2,fun3)