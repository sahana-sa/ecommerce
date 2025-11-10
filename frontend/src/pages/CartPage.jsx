import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import Cart from '../components/Cart';

const CartPage = () => {
    const { cartItems, totalAmount } = useContext(CartContext);

    return (
        <div className="cart-page">
            <h1>Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <Cart items={cartItems} />
                    <h2>Total Amount: ${totalAmount.toFixed(2)}</h2>
                </>
            )}
        </div>
    );
};

export default CartPage;