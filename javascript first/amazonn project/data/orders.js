import { loadProductsFetch } from "./products.js";
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import { formatCurrency } from "../scripts/utils/money.js";
import { addToCart } from "./cart.js";
import {updateCartCounter} from "../scripts/utils/cartCounters.js";

export const orders = JSON.parse(localStorage.getItem('orders')) || [
    {
        "id": "0e3713e6-209f-4bef-a3e2-ca267ad830ea",
        "orderTime": "2024-02-27T20:57:02.235Z",
        "totalCostCents": 5800,
        "products": [
            {
                "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                "quantity": 2,
                "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z"
            },
            {
                "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                "quantity": 1,
                "estimatedDeliveryTime": "2024-03-05T20:57:02.235Z"
            }
        ]
    }
];

//backend sends the data in the above format by taking the cart using a POST request it generates all by itself...

export function addOrder(order) {
    orders.unshift(order);
    saveToStorage();
    generateOrderHtml(orders);
}

function saveToStorage() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

console.log('loaded orders:', orders);

function formatDate(isoDate) {
    return dayjs(isoDate).format('MMMM D');
}

async function generateOrderHtml(orders) {
    let allProducts = [];
    await loadProductsFetch().then(Response => {
        allProducts = Response;
    });
    console.log('all products :', allProducts);

    orders.map(order => {
        const { id, orderTime, totalCostCents, products } = order;
        let orderHtml = '';

        // Generating Header 
        const orderHeaderHtml = `
        <div class="order-container js-order-container">
            <div class="order-header js-order-header">
            <div class="order-header-left-section">
            <div class="order-date">
                    <div class="order-header-label">Order Placed:</div>
                    <div>${formatDate(orderTime)}</div>
                </div>
                <div class="order-total">
                    <div class="order-header-label">Total:</div>
                    <div>$${formatCurrency(totalCostCents)}</div>
                </div>
            </div>
            <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${id}</div>
            </div>
            </div>
            </div>`;
        orderHtml += orderHeaderHtml

        //Generating Product Details
        orderHtml += `<div class="order-details-grid js-order-details-grid">`;

        products.map(product => {
            const { productId, quantity, estimatedDeliveryTime } = product; // Assuming one product per order for simplicity

            const productDetails = allProducts.find(p => p.id === productId); //searchiing for all the details of the product i.e searching for its object from all products
            const orderDetailsHtml = `
            <div class="product-image-container">
                <img src="${productDetails.image}">
            </div>
            <div class="product-details">
                <div class="product-name">
                    ${productDetails.name}
                </div>
                <div class="product-delivery-date">
                Arriving on: ${formatDate(estimatedDeliveryTime)}
                </div>
                <div class="product-quantity">
                Quantity: ${quantity}
                </div>
                <button class="buy-again-button button-primary js-buy-again-button" data-productId="${productId}">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
                </button>
                </div>
                <div class="product-actions">
                <a href="tracking.html?orderId=${id}&productId=${productId}">
                <button class="track-package-button button-secondary">
                Track package
                </button>
                </a>
                </div>`;
            orderHtml += orderDetailsHtml;
        });
        orderHtml += `</div>`;
        document.querySelector('.js-orders-grid').innerHTML += orderHtml;
    });
    
    updateCartCounter('.js-cart-quantity');//Updating the cart counter at the top left tho match the items in cart
    
    
    //Eventlistenr for buy again button
    document.querySelectorAll('.js-buy-again-button').forEach(button => {
        button.addEventListener('click', (event) => {
            console.log('clicked buy again');
            const productId = button.getAttribute('data-productId'); 
            let quantity = 0;
            orders.forEach(order => {
                const product = order.products.find(p => p.productId === productId);
                if (product) {
                    quantity = product.quantity;
                }
                });
            console.log('quantity:', quantity);
            addToCart(productId,quantity);
            updateCartCounter('.js-cart-quantity');
        });
    });
}
document.addEventListener('DOMContentLoaded', () => {
    generateOrderHtml(orders);
});

