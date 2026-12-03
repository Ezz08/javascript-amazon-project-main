import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProductsFetch } from '../data/products.js';
import { loadCarts } from '../data/carts.js';
//import '../data/backend-practice.js'
//import '../data/carts-class.js';

async function loadPage() {
    await loadProductsFetch();

    await new Promise((resolve) => {
        loadCarts(() => {
            resolve();
        })
    });

    renderOrderSummary();
    renderPaymentSummary();
};

loadPage();

/*
Promise.all([
    loadProductsFetch(),
    new Promise((resolve) => {
        loadCarts(() => {
            resolve();
        });
    })
]).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
}).catch((error) => {
    console.error('Failed to load checkout data:', error);
})
    */

/*
new Promise((resolve) => {
    loadProducts(() => {
        resolve('value 1');
    });
}).then((value) => {
    console.log(value);
    return new Promise((resolve) => {
        loadCarts(() => {
            resolve();
        });
    });
}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
});
*/


/*
loadProducts(() => {
    loadCarts(() => {
        renderOrderSummary();
        renderPaymentSummary();
    });
});
*/

