export { renderOrderSummary } from "../checkout.js";
import { renderOrderSummary } from "../checkout.js";
import { renderPaymentSummary } from "./PaymentSummary.js";
import { loadProductsFetch } from "../../data/products.js";
import '../../data/cart.js';
import { loadCart } from "../../data/cart.js";
// import '../../data/cart-class.js';

async function loadPage() {
    try {
        await loadProductsFetch(); // await can only be used inside async functions
        await new Promise((resolve,reject) => {
            loadCart(() => {
                //reject('asynchronous error');
                resolve();
            });
        });

    } catch (error) {
        throw 'Unexpected error. Try again later!!';
    }
    console.log('returns a promise');
    renderOrderSummary();
    renderPaymentSummary();
}
loadPage();


/*Promise.all([
    loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
        
    })
]).then((value) => {
    renderOrderSummary();
    renderPaymentSummary();
    console.log('promise value :', value);
});*/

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