import { getProduct, loadProductsFetch } from '../../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { getOrders } from '../../data/orders.js';
import { addToCart } from '../../data/carts.js';

export function renderOrderPage() {

    const orders = getOrders();
    console.log(orders);

    let ordersHtml = '';

    orders.forEach((order) => {

        const orderDate = dayjs(order.orderTime).format('MMMM D');

        const totalCost = `$${(order.totalCostCents / 100).toFixed(2)}`;

        ordersHtml += `
            <div class="order-container">

                <div class="order-header">
                    <div class="order-header-left-section">

                        <div class="order-date">
                            <div class="order-header-label">Order Placed:</div>
                            <div>${orderDate}</div>
                        </div>

                        <div class="order-total">
                            <div class="order-header-label">Total:</div>
                            <div>${totalCost}</div>
                        </div>

                    </div>

                    <div class="order-header-right-section">
                        <div class="order-header-label">Order ID:</div>
                        <div>${order.id}</div>
                    </div>
                </div>

                <div class="order-details-grid">
        `;

        order.products.forEach((cartItem) => {

            const matchingProduct = getProduct(cartItem.productId);

            const deliveryDate = dayjs(
                cartItem.estimatedDeliveryTime
            ).format('MMMM D');

            ordersHtml += `
                <div class="product-image-container">
                    <img src="${matchingProduct.image}">
                </div>

                <div class="product-details">
                    <div class="product-name">
                        ${matchingProduct.name}
                    </div>

                    <div class="product-delivery-date">
                        Arriving on: ${deliveryDate}
                    </div>

                    <div class="product-quantity">
                        Quantity: ${cartItem.quantity}
                    </div>

                    <button class="buy-again-button button-primary js-buy-again-button"
                    data-product-id="${cartItem.productId}"
                    data-quantity="${cartItem.quantity}">
                        <img class="buy-again-icon" src="images/icons/buy-again.png">
                        <span class="buy-again-message">Buy it again</span>
                    </button>
                </div>

                <div class="product-actions">
                    <a href="tracking.html">
                        <button class="track-package-button button-secondary">
                            Track package
                        </button>
                    </a>
                </div>
            `;
        });

        ordersHtml += `
                </div>
                <br>
                <br>
            </div>
        `;
    });

    if (orders.length === 0) {
        ordersHtml = '<p>You have no orders yet.</p>';
    }

    document.querySelector('.js-orders-container').innerHTML = ordersHtml;

}

async function initializeOrderPage() {
    try {
        await loadProductsFetch();
        renderOrderPage();
    } catch (error) {
        console.error('Failed to load products:', error);
    }
};

initializeOrderPage();

