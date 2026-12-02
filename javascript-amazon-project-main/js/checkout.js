import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts } from '../data/products.js';
import { loadCarts } from '../data/carts.js';
//import '../data/backend-practice.js'
//import '../data/carts-class.js';

Promise.all([
    new Promise((resolve) => {
        loadProducts(() => {
            resolve('value 1');
        });
    }),
    new Promise((resolve) => {
        loadCarts(() => {
            resolve();
        });
    })
]).then((value) =>{
    console.log(value);
    renderOrderSummary();
    renderPaymentSummary();
})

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

