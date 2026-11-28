import { carts, removeFromCart, updateDeliveryOption } from '../../data/carts.js';
import { products, getProduct } from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions, getDeliveryOption } from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';

export function renderOrderSummary() {

  let cartsHtml = '';

  carts.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionsId;

    let deliveryOption = getDeliveryOption(deliveryOptionId);

    const today = dayjs();
    const deliveryDate = today.add(
      deliveryOption.deliveryDays,
      'days'
    );
    const deliveryString = deliveryDate.format(
      'dddd, MMMM D'
    );

    cartsHtml += `
    <div class="cart-item-container
    js-cart-item-container
     js-cart-item-container-${matchingProduct.id}">
          <div class="delivery-date">
            Delivery date: ${deliveryString}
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
              <div class="product-quantity
               js-product-quantity-${matchingProduct.id}">
                <span>
                  Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary">
                  Update
                </span>
                <span class="delete-quantity-link link-primary js-link-delete
                js-link-delete-${matchingProduct.id}"
                data-product-id="${matchingProduct.id}">
                  Delete
                </span>
              </div>
            </div>

            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
                  ${deliveryOptionHtml(matchingProduct, cartItem)}
            </div>
          </div>
        </div>
    `

  });



  function deliveryOptionHtml(matchingProduct, cartItem) {
    let optionHtml = '';

    deliveryOptions.forEach((deliveryOption) => {
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        'days'
      );
      const deliveryString = deliveryDate.format(
        'dddd, MMMM D'
      );
      const priceString = deliveryOption.priceCents
        === 0
        ? 'FREE'
        : `$${formatCurrency(deliveryOption.priceCents)} -`

      const isChecked = deliveryOption.id ===
        cartItem.deliveryOptionsId;

      optionHtml += `
             <div class="delivery-option js-delivery-option" 
             data-product-id = ${matchingProduct.id}
             data-delivery-option-id = ${deliveryOption.id}>
                <input type="radio" ${isChecked ? 'checked' : ''} class="delivery-option-input" name="delivery-option-${matchingProduct.id}">
                <div>
                  <div class="delivery-option-date">
                    ${deliveryString}
                  </div>
                  <div class="delivery-option-price">
                    ${priceString} Shipping
                  </div>
                </div>
              </div>
    `
    });
    return optionHtml;
  };

  document.querySelector('.js-cart-container').
    innerHTML = cartsHtml;

  document.querySelectorAll('.js-link-delete').
    forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.dataset.productId;
        removeFromCart(productId);
        renderOrderSummary();
        renderPaymentSummary();

      });
    });

  document.querySelectorAll('.js-delivery-option').
    forEach((element) => {
      element.addEventListener('click', () => {
        const { productId, deliveryOptionId } = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
        renderOrderSummary();
        renderPaymentSummary();
      });
    });
};
