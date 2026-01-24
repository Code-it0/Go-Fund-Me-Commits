import { getcart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js"

let Costs = {
    Items :0,
    Delivery : 0
}

export function renderPaymentSummary() {
    console.log('renderpayment')
    const PaymentSummaryHtml = `
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${totalCost()}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${deliveryTotal()}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(Costs.Delivery + Costs.Items)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency((Costs.Delivery + Costs.Items)/10)} </div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(((Costs.Delivery + Costs.Items)/10)+(Costs.Delivery + Costs.Items))}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
        </div>`;
    document.querySelector('.js-payment-summary').innerHTML = PaymentSummaryHtml;
    deliveryTotal();
}

function totalCost() {
    const cart = getcart();
    let productPriceCents = 0;
    cart.forEach(cartItem => {
        const product = getProduct(cartItem.productid);
        productPriceCents += product.priceCents * cartItem.quantity;
    });
    Costs.Items = productPriceCents;
    return formatCurrency(productPriceCents);

}

function deliveryTotal() {
    const cart = getcart();
    let deliveryTotalCost = 0;
    cart.forEach(cartItem => {
        const deliveryCost = cartItem.deliveryOptionsId === 1 ? 999 :
            cartItem.deliveryOptionsId === 2 ? 499 : 0;
        deliveryTotalCost += deliveryCost;
    });
    Costs.Delivery = deliveryTotalCost;
    return  formatCurrency(deliveryTotalCost);
}