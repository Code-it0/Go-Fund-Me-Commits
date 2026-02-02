export { renderOrderSummary } from "../checkout.js";
import { renderOrderSummary } from "../checkout.js";
import { renderPaymentSummary } from "./PaymentSummary.js";
import { loadProducts } from "../../data/products.js";
// import '../../data/cart-class.js';
loadProducts(() => {
    renderOrderSummary();
    renderPaymentSummary();
});
