import { getcart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";

export function renderPaymentSummary(){
    const cart = getcart();
    let productPriceCents = 0;
    cart.forEach(cartItem =>{
        const product = getProduct(cartItem.productid);
        productPriceCents+= product.priceCents * cartItem.quantity;
    });
    console.log(productPriceCents);
}
renderPaymentSummary();
