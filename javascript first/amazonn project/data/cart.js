export let cart = JSON.parse(localStorage.getItem('cart')) ||
[{
      productid :"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity : 2
    },{
      productid : "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 1
    }];
    const cartQuantityElement = document.querySelector('.js-cart-quantity');
    if (cartQuantityElement) {
      cartQuantityElement.innerHTML = 3;
    }

function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}

export function addToCart(productid, selectedQuantity) {
  let productFound = false;
  cart.forEach(cartItem => {
    if (cartItem.productid === productid) {
      cartItem.quantity += Number(selectedQuantity);
      productFound = true;
    }
    saveToStorage();
  });
  if (!productFound) {
    cart.push({
      productid,
      quantity: Number(selectedQuantity)
    });
  }
}

export function removeFromCart(productId) { 
  const index = cart.findIndex(item => item.productid === productId);
  if (index !== -1) {
    cart.splice(index, 1);
  }
  saveToStorage();
}

//example of closure
/*let add=(
    ()=>{
    let count = 0;
    count+=1;
    return (()=>{
        count+=1;
        console.log(`count: ${count}`);
        });
    }) ();
add();
add();*/

