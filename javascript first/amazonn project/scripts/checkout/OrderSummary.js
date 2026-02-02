export { renderOrderSummary } from "../checkout.js";
import { renderOrderSummary } from "../checkout.js";
import { renderPaymentSummary } from "./PaymentSummary.js";
import { loadProductsFetch } from "../../data/products.js";
import '../../data/cart.js';
import { loadCart } from "../../data/cart.js";
// import '../../data/cart-class.js';

async function loadPage() {
    console.log('returns a promise');
    await loadProductsFetch(); // await can only be used inside async functions
    await new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });

    }).then(() => {
        renderOrderSummary();
        renderPaymentSummary();
    });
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