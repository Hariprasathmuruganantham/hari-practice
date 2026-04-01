//Homogeneous Array
let arr1=[1,2,3,4]
//heterogeneous Array
let arr2 =[1,2,3,"four"]
console.log(arr1);
console.log(arr2);
console.log(typeof(arr1))

//METHODS OF ARRAYS
//toString()
let num=arr2.toString();
console.log(typeof(num));
console.log(num);
//join()
let num2=["hi","hari","prasath"]
let join=num2.join("_");
console.log(join);
console.log(typeof(join));
//push()
let num3=[11,22,33]
let push1=num3.push(44)
console.log(num3);
console.log(push1);
//Pop()
let num4=[11,22,33,44,55]
console.log(num4);

let pop1=num4.pop()
console.log(num4)
console.log(pop1);

//unshift()
let arr6=[2,3,4,5,6]
console.log(arr6);
let unshift1=arr6.unshift(1)
console.log(arr6);
console.log(unshift1);

//shift()
let arr7=[10,2,3,4,5,6]
console.log(arr7);
let shift1=arr7.shift();
console.log(arr7);
console.log(shift1);

//concat()
console.log("Concat()");

let a=[1,2]
let b=[5,6]
let c=[3,4]
    let d=[7,8]
let aa=a.concat(c,b,d)
console.log(aa);
let ab=a.concat(c,b,7,8)
console.log(ab);

//slice()
console.log("slice()");
let arr9=["a","b","c","d","e","f"]
let slice1=arr9.slice(0)
console.log(arr9);

console.log(slice1);


//splice()
console.log("splice()");

let bike=["re","honda","bmw","benz","tvs"]
console.log(bike);
bike.splice(2,2,"ktm","bajaj","ola")
console.log(bike);
//By using the Splice method we can remove the all the elements from the array
bike.splice(0,bike.length);
console.log(bike);

//sort()
console.log("sort()");
let t=["a","e","b","d","h","r"];
let sort1=t.sort();
console.log(sort1);
//for numbers
let y=[1,2,6,22,54,34]
// let sort2=y.sort();
// console.log(sort2);
//here it will consider the value as char , so that it won,t take the string as value
let comparisionf=(a,b)=>{ return a-b}
y.sort(comparisionf)
console.log(y);

//indexof()
console.log("indexof()")
let i=[11,22,33,44,99,55,66,44]
console.log(i.indexOf(22));
console.log(i.indexOf(44));
console.log(i.lastIndexOf(44));

//reverse
let ik=[11,22,33,44,99,55,66,[6,7],{name:"hari"},"jui"]
console.log("reverse()");
console.log(ik.reverse());

//foreach()
console.log("foreach()");
let arr3=["a","b","vg","jhg","jjkij","hj"]
let foreach1=arr3.forEach((element,index,ar)=>{
    console.log(index+": "+element+": "+ar)
  
})

console.log(arr3);//undefined

//map()
console.log("map()")
let numbers=[1,2,3,4,5,6,7]
let map1=numbers.map(element=>{
   return element+2
})
console.log(map1);

//reduce()
console.log("reduce()");
let ad1=[1,2,3,4,5]
let res=ad1.reduce((a,b)=>{return a+b},4)
console.log(res);
//by using the reduce we can find the largest number
console.log("max");

let max=ad1.reduce((a,b)=>{return b>a?b:a},19)
console.log(max);

//smallest
let min=ad1.reduce((a,b)=>{return b<a?b:a},19)
console.log(min);














