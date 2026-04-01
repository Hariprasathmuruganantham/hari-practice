let frequency = {};
let items = ["apple", "banana", "apple","orange","banana"]

for (let item of items) {
   
     frequency[item] = (frequency[item] || 0) + 1;
}

console.log(frequency)