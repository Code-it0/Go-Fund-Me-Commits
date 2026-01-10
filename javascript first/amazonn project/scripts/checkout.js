import { getcart, addToCart,updateCart ,removeFromCart } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { updateCartCounter } from "./utils/cartCounters.js";


let cartSummaryHtml = ``;
let cart = getcart();
cart.forEach(cartItem => {
  let matchingProduct;
  let productId = cartItem.productid;
  products.forEach(product => {
    if (productId === product.id) {
      matchingProduct = product;
    }
  });
  cartSummaryHtml += `
<div class="cart-item-container js-cart-item-container-${productId}">
  <div class="delivery-date">
    Delivery date: Tuesday, June 21
  </div>
  <div class="cart-item-details-grid">
    <img class="product-image" src="${matchingProduct.image}">
    <div class="cart-item-details">
      <div class="product-name">
        ${matchingProduct.name}
      </div>
      <div class="product-price">
        $${formatCurrency(matchingProduct.priceCents)}
      </div>
      <div class="product-quantity">
        <span>
          Quantity: <span class="quantity-label">${cartItem.quantity}</span>
        </span>
        <span class="update-quantity-link link-primary js-update-quantity-link" data-product-id = "${productId}">
          Update
        </span>
        <span>
          <input type="number" class="js-update-quantity-input-${productId}" min="1" value="${cartItem.quantity}" style="width: 30px; display: none;"> 
          <span class="js-save-quantity-button-${productId}" style="margin-left: 10px; display: none;">save</span>
        </span>
        <span class="delete-quantity-link link-primary js-delete-link" data-product-id = "${productId}">
          Delete
        </span>
      </div>
    </div>
    <div class="delivery-options">
      <div class="delivery-options-title">
        Choose a delivery option:
      </div>
      <div class="delivery-option">
        <input type="radio" checked class="delivery-option-input" name="delivery-option-${productId}">
        <div>
          <div class="delivery-option-date">
            Tuesday, June 21
          </div>
          <div class="delivery-option-price">
            FREE Shipping
          </div>
        </div>
      </div>
      <div class="delivery-option">
        <input type="radio" class="delivery-option-input" name="delivery-option-${productId}">
        <div>
          <div class="delivery-option-date">
            Wednesday, June 15
          </div>
          <div class="delivery-option-price">
            $4.99 - Shipping
          </div>
        </div>
      </div>
      <div class="delivery-option">
        <input type="radio" class="delivery-option-input" name="delivery-option-${productId}">
        <div>
          <div class="delivery-option-date">
            Monday, June 13
          </div>
          <div class="delivery-option-price">
            $9.99 - Shipping
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`;
});
document.querySelector('.js-order-summary').innerHTML = cartSummaryHtml;
//calling the function once to intialize the true value when page is loaded
updateCartCounter('.js-checkout-header-quantity');

const cartItem = document.querySelector('.js-order-summary');
if (!cartItem)
  cartItem.innerHTML = cartSummaryHtml;
document.querySelectorAll('.js-delete-link').forEach(link => {
  link.addEventListener('click', () => {
    const deleteId = link.dataset.productId;// OR getAttribute('productId)
    removeFromCart(deleteId);
    document.querySelector(`.js-cart-item-container-${deleteId}`).remove();
    updateCartCounter('.js-checkout-header-quantity');
  });
});

function saveUpdatedQuantity(productId, newQuantity) {
  updateCart(productId, newQuantity);
  document.querySelector(`.js-cart-item-container-${productId} .quantity-label`).innerText = newQuantity;
  updateCartCounter('.js-checkout-header-quantity');
}

document.querySelectorAll('.js-update-quantity-link').forEach(link => {
  link.addEventListener('click', () => {
    const productId = link.getAttribute('data-product-id');
    const quantityInput = document.querySelector(`.js-update-quantity-input-${productId}`);
    const save = document.querySelector(`.js-save-quantity-button-${productId}`);
    quantityInput.style.display = 'inline-block';
    save.style.display = 'inline-block';
    quantityInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        saveUpdatedQuantity(productId, parseInt(quantityInput.value));
        quantityInput.style.display = 'none';
        save.style.display = 'none';
      }
    });
    save.addEventListener('click', () => {
      saveUpdatedQuantity(productId, parseInt(quantityInput.value));
      quantityInput.style.display = 'none';
      save.style.display = 'none';
    });
  });
});