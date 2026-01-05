export const cart = [];
console.log('Cart module loaded');

export function addToCart(productid, selectedQuantity) {
  let productFound = false;
  cart.forEach(cartItem => {
    if (cartItem.productid === productid) {
      cartItem.quantity += Number(selectedQuantity);
      productFound = true;
    }
  });
  if (!productFound) {
    cart.push({
      productid,
      quantity: Number(selectedQuantity)
    });
  }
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

