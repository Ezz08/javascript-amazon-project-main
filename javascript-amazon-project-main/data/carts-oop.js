function Cart(localStorageKey) {
    const carts = {
        cartsItems: undefined,
        loadFromStorage() {
            this.cartsItems = JSON.parse(localStorage.getItem(localStorageKey));

            if (!this.cartsItems) {
                this.cartsItems = [{
                    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
                    quantity: 2,
                    deliveryOptionsId: '1'
                },
                {
                    productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
                    quantity: 1,
                    deliveryOptionsId: '2'
                }];
            }
        },
        saveToStorage() {
            localStorage.setItem(localStorageKey, JSON.stringify(this.cartsItems));
        },
        addToCart(productId) {
            let matchingItem;

            this.cartsItems.forEach((cartItem) => {
                if (productId === cartItem.productId) {
                    matchingItem = cartItem;
                }
            });

            if (matchingItem) {
                matchingItem.quantity += 1;
            } else {

                this.cartsItems.push({
                    productId: productId,
                    quantity: 1,
                    deliveryOptionsId: '1'
                });
            }

            this.saveToStorage();
        },

        removeFromCart(productId) {
            const newCart = this.cartsItems.filter((cartItem) => {
                return cartItem.productId !== productId;
            });

            this.cartsItems = newCart;

            this.saveToStorage();
        },
        updateDeliveryOption(productId, deliveryOptionId) {
            let matchingItem;

            this.cartsItems.forEach((cartItem) => {
                if (productId === cartItem.productId) {
                    matchingItem = cartItem;
                }
            });

            matchingItem.deliveryOptionsId = deliveryOptionId;

            this.saveToStorage();
        }

    };
    return carts;
}

const carts = Cart('carts-oop');
const businessCarts = Cart('business-carts');
carts.loadFromStorage();


businessCarts.loadFromStorage();
