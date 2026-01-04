// console.log('Hello');
// // alert('This is an alert');
// document.getElementById("subhead").textContent="Helo";
// document.querySelector('#subhead').textContent="hi";
let firstname = 'helo';
let lastname = "World";
console.log(`Your name is : ${firstname + " " + lastname}`);

console.log(typeof firstname);

let cart = 0;
console.log(String(cart) + 3);

if (cart == 0) {
  console.log('Cart is Empty!');
} else {
  console.log(`cart quantity: ${cart}`);
}

const prodcut = {
  name: 'Laptop',
  price: 45000,
  inStock: true,
};
console.log(`Product Name: ${prodcut.name}
Product Price: ${prodcut.price}
In Stock: ${prodcut.inStock}`);
console.log(prodcut.name );
let functioninsideobject = {
  name: 'Function Object',
  greet(name) {
    console.log(`Hello from ${name}`);
  }
};
functioninsideobject.greet(prodcut.name);
let v = JSON.stringify(functioninsideobject);console.log(JSON.parse(v));
let j=v;
v=5;
console.log(j);
const {name} = prodcut;
console.log(name);
const hi = {
  name,
  Greet(v){
    console.log('GOOD MORNING');
  }
}
hi.Greet(name);