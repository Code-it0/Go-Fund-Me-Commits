export { renderOrderSummary } from "../checkout.js";
import { renderOrderSummary } from "../checkout.js";
import { renderPaymentSummary } from "./PaymentSummary.js";
import { loadProducts } from "../../data/products.js";
import '../../data/cart.js';
import { loadCart } from "../../data/cart.js";
// import '../../data/cart-class.js';

Promise.all([
    new Promise((resolve) =>//better way to ensure products are loaded before proceeding
    {
        loadProducts(() => {
            resolve('vlaue1');
        });
    }),
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
        
    })
]).then((value) => {
    renderOrderSummary();
    renderPaymentSummary();
    console.log('promise value :', value);
});
    /*
new Promise((resolve) =>//better way to ensure products are loaded before proceeding
{
    loadProducts(() => {
        resolve();
    });

}).then(() => {
    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    });

}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
});
*/