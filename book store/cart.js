document.addEventListener('DOMContentLoaded', () => {
    const cartTableBody = document.querySelector('.cart-table tbody');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    const cartCountElement = document.getElementById('cart-count');
    const clearCartBtn = document.getElementById('clear-cart-btn');

    // Helper function to parse price string (e.g., "₹1,599") into a number
    const parsePrice = (priceString) => {
        return parseFloat(priceString.replace(/₹|,/g, ''));
    };

    /**
     * Main function to render all cart items on the page.
     */
    const renderCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        // Clear existing cart view
        cartTableBody.innerHTML = '';

        if (cart.length === 0) {
            cartTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 20px;">Your cart is empty.</td></tr>';
        } else {
            cart.forEach((item, index) => {
                const price = parsePrice(item.price);
                const itemTotal = price * item.quantity;
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td class="product-col">
                        <div class="cart-product">
                            <img src="${item.image}" alt="${item.name}">
                            <span>${item.name}</span>
                        </div>
                    </td>
                    <td>${item.price}</td>
                    <td>
                        <div class="quantity-selector">
                            <button class="quantity-btn" data-index="${index}" data-action="decrease">-</button>
                            <input type="number" value="${item.quantity}" min="1" class="quantity-input" data-index="${index}" readonly>
                            <button class="quantity-btn" data-index="${index}" data-action="increase">+</button>
                        </div>
                    </td>
                    <td class="item-total">₹${itemTotal.toFixed(2)}</td>
                    <td>
                        <button class="btn btn-remove" data-index="${index}">Remove</button>
                    </td>
                `;
                cartTableBody.appendChild(row);
            });
        }

        // Update summary and header count after rendering
        updateCartSummary(cart);
        updateCartCounter(cart);
        addRemoveButtonListeners();
        addQuantityListeners();
    };

    /**
     * Calculates and displays the total price of all items in the cart.
     */
    const updateCartSummary = (cart) => {
        const subtotal = cart.reduce((total, item) => {
            const price = parsePrice(item.price);
            return total + (price * item.quantity);
        }, 0);
        cartSubtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
    };

    /**
     * Updates the cart item count in the navigation bar.
     */
    const updateCartCounter = (cart) => {
        if (cartCountElement) {
            // Calculate total number of items by summing quantities
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountElement.textContent = totalItems;
        }
    };

    /**
     * Clears all items from the cart in localStorage and re-renders the view.
     */
    const clearCart = () => {
        if (confirm('Are you sure you want to clear your entire cart?')) {
            localStorage.removeItem('cart');
            renderCart();
        }
    };

    /**
     * Adds event listeners to all "Remove" buttons.
     */
    const addRemoveButtonListeners = () => {
        document.querySelectorAll('.btn-remove').forEach(button => {
            button.addEventListener('click', (event) => {
                const indexToRemove = parseInt(event.target.dataset.index, 10);
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                // Remove the item at the specified index
                cart.splice(indexToRemove, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                // Re-render the cart to reflect the removal
                renderCart();
            });
        });
    };

    /**
     * Adds event listeners to all quantity increase/decrease buttons.
     */
    const addQuantityListeners = () => {
        document.querySelectorAll('.quantity-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const index = parseInt(event.target.dataset.index, 10);
                const action = event.target.dataset.action;
                let cart = JSON.parse(localStorage.getItem('cart')) || [];

                if (cart[index]) {
                    if (action === 'increase') {
                        cart[index].quantity++;
                    } else if (action === 'decrease') {
                        if (cart[index].quantity > 1) {
                            cart[index].quantity--;
                        }
                    }
                }

                localStorage.setItem('cart', JSON.stringify(cart));
                renderCart();
            });
        });
    };

    // --- Initial Execution ---

    // Add a listener to the "Clear All" button.
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }

    // Render the cart as soon as the page loads.
    renderCart();
});