const descriptor = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(Math.PI);
// Math.PI = 5;
// console.log(Math.PI);

console.log(descriptor);

const Chai = {
    name: "ginger chai", 
    price: 250,
    isAvailable: true,
    orderChai: function(){
        console.log(`Chai not made`)
    }
}

console.log(Chai);
console.log(Object.getOwnPropertyDescriptor(Chai, "name"));

Object.defineProperty(Chai, "name", {
    //writable: false, 
    enumerable: false
} )

// console.log(Object.getOwnPropertyDescriptor(Chai, "name"));


for(const [key, value] of Object.entries(Chai)){
    if(typeof value!== 'function')
    console.log(`${key} : ${value}`);
}
