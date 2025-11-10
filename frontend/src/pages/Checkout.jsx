import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { useHistory } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, totalAmount } = useContext(CartContext);
    const history = useHistory();

    const handleCheckout = () => {
        // Logic for handling checkout process
        // This could involve calling an API to create an order
        // For now, we'll just redirect to a success page
        history.push('/success');
    };

    return (
        <div className="checkout">
            <h1>Checkout</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <h2>Your Items:</h2>
                    <ul>
                        {cartItems.map(item => (
                            <li key={item.id}>
                                {item.name} - ${item.price}
                            </li>
                        ))}
                    </ul>
                    <h3>Total Amount: ${totalAmount}</h3>
                    <button onClick={handleCheckout}>Proceed to Checkout</button>
                </div>
            )}
        </div>
    );
};

export default Checkout;