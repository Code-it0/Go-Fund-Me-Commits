console.log("Amazon project script loaded");
// This can also be used: import { products } from "./products.js";
generateProductHTML(products);
// creating a function that uses the product data to generate HTML
function generateProductHTML(products) {
  let productshtml = ``;
  products.forEach(product => {
    productshtml += `<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${(product.rating.stars) * 10}.png">
            <div class="product-rating-count link-primary">
                ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            ${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>`;
  });
  document.querySelector(".products-grid").innerHTML = productshtml;
  //adding event listeners to add to cart buttonss
  // storing cart data on clickin to cart variable
}
document.querySelectorAll('.js-add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const productid = button.dataset.productId;
    let productFound = false;
    cart.forEach(item => {
      if (item.productid === productid) {
        item.quantity += 1;
        productFound = true;
      }
    });
    if (!productFound) {
      cart.push({
        productid,
        quantity: 1
      });
    }
    console.log(cart);
    //updating cart quantity display image
    let cartQuantity = 0;
    cart.forEach(item => {
      cartQuantity += item.quantity;

    });
    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
  });
});

