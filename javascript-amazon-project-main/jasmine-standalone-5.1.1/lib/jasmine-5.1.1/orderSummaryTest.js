import { renderOrderSummary } from '../../../js/checkout/orderSummary.js';
import { loadFromStorage, carts } from '../../../data/carts.js';
import { loadProductsFetch } from '../../../data/products.js';

describe('test suite: renderOrderSummary', () => {
    const product1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const product2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

    beforeAll((done) => {
        loadProductsFetch().then(() =>{
            done();
        })
    });

    beforeEach(() => {
        spyOn(localStorage, 'setItem');
        document.querySelector('.test-js-container').innerHTML = `
            <div class="js-cart-container"></div>
            <div class="js-payment-summary-container"></div>
        `
        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                quantity: 2,
                deliveryOptionsId: '1'
            },
            {
                productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
                quantity: 1,
                deliveryOptionsId: '2'
            }]);
        });
        loadFromStorage();
        renderOrderSummary();
    });

    it('display the cart', () => {
        expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(2);
        expect(document.querySelector(`.js-product-quantity-${product1}`).innerText)
            .toContain('Quantity: 2');
        expect(document.querySelector(`.js-product-quantity-${product2}`).innerText)
            .toContain('Quantity: 1');
    });

    it('delete a product from the cart', () => {
        document.querySelector(`.js-link-delete-${product1}`).click();
        expect(document.querySelectorAll('.js-cart-item-container').length).toEqual(1);
        expect(document.querySelector(`.js-cart-item-container-${product1}`)).toBeNull();
        expect(document.querySelector(`.js-cart-item-container-${product2}`)).not.toBeNull();
        expect(carts.length).toEqual(1);
        expect(carts[0].productId).toEqual(product2);
    });

    afterEach(() => {
        document.querySelector('.test-js-container').innerHTML = '';
    });
});