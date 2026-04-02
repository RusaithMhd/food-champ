import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, CreditCard } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import './Order.css';

import img1 from '../assets/Menu/Item (1).jpeg';
import img2 from '../assets/Menu/Item (2).jpeg';
import img3 from '../assets/Menu/Item (3).jpeg';
import img4 from '../assets/Menu/Item (4).jpeg';
import img5 from '../assets/Menu/Item (5).jpeg';
import img6 from '../assets/Menu/Item (6).jpeg';
import img7 from '../assets/Menu/Item (7).jpeg';
import img8 from '../assets/Menu/Item (8).jpeg';
import img9 from '../assets/Menu/Item (9).jpeg';

const ORDER_MENU = [
  { id: 1, name: 'Tandoori Chicken Tikka', category: 'Starters', price: 2200, image: img1 },
  { id: 2, name: 'Saffron Seafood Bisque', category: 'Starters', price: 1800, image: img2 },
  { id: 3, name: 'Fresh Mango Lassi', category: 'Drinks', price: 1200, image: img3 },
  { id: 4, name: 'Ceylon Spiced Mutton on Egg Flap', category: 'Mains', price: 3500, image: img4 },
  { id: 5, name: 'Black Pepper Mutton Fry', category: 'Mains', price: 2800, image: img5 },
  { id: 6, name: 'Crispy Chilli Chicken 65', category: 'Starters', price: 2400, image: img6 },
  { id: 7, name: 'Honey Sesame Crispy Chicken', category: 'Mains', price: 2600, image: img7 },
  { id: 8, name: 'Royal Cashew Biryani', category: 'Mains', price: 3800, image: img8 },
  { id: 9, name: 'Saffron Jewel Biryani', category: 'Mains', price: 2500, image: img9 },
];

const Order = () => {
  const { showNotification } = useNotification();
  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ address: '', phone: '' });
  const [placing, setPlacing] = useState(false);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
      showNotification(`${item.name} added to cart.`, 'success', 2500);
    }
  };

  const removeFromCart = (id) => {
    const existing = cart.find(c => c.id === id);
    if (existing.qty === 1) {
      setCart(cart.filter(c => c.id !== id));
      showNotification(`${existing.name} removed from cart.`, 'info', 2500);
    } else {
      setCart(cart.map(c => c.id === id ? { ...c, qty: c.qty - 1 } : c));
    }
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleCheckoutChange = (e) => {
    setCheckoutForm({ ...checkoutForm, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkoutForm.address.trim() || !checkoutForm.phone.trim()) {
      showNotification('Please provide your delivery address and contact number.', 'error', 4000);
      return;
    }
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setCart([]);
      setCheckout(false);
      setCheckoutForm({ address: '', phone: '' });
      showNotification(
        `Order confirmed! Your meal is being prepared and will arrive shortly.`,
        'success',
        6000
      );
    }, 1600);
  };

  return (
    <div className="order-page container">
      <div className="order-header">
        <h1>Order <span className="gold-text">Online</span></h1>
        <p>Curated culinary excellence, delivered to your door.</p>
      </div>

      {!checkout ? (
        <div className="order-content">
          <div className="order-menu">
            <h2>Select Items</h2>
            <div className="order-grid">
              {ORDER_MENU.map(item => (
                <div key={item.id} className="order-item glass-panel">
                  <div className="order-item-left">
                    <div className="order-thumb" style={{ backgroundImage: `url("${item.image}")` }}></div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p className="gold-text">Rs {item.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <button className="btn-outline add-btn" onClick={() => addToCart(item)}>
                    <Plus size={16} /> Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="order-cart glass-panel">
            <h2><ShoppingBag size={20} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} /> Your Cart</h2>
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is elegantly empty.</p>
            ) : (
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>Rs {(item.price * item.qty).toLocaleString()}</p>
                    </div>
                    <div className="cart-controls">
                      <button onClick={() => removeFromCart(item.id)}><Minus size={14} /></button>
                      <span>{item.qty}</span>
                      <button onClick={() => addToCart(item)}><Plus size={14} /></button>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <h3>Total</h3>
                  <h3 className="gold-text">Rs {total.toLocaleString()}</h3>
                </div>
                <button className="btn-primary w-100" onClick={() => setCheckout(true)}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="checkout-view glass-panel">
          <h2>
            <CreditCard size={24} style={{ marginRight: '10px', verticalAlign: 'bottom' }} />
            Secure Checkout
          </h2>
          <form className="checkout-form" onSubmit={handlePlaceOrder} noValidate>
            <div className="form-group">
              <label>Delivery Address</label>
              <textarea
                name="address"
                rows="3"
                value={checkoutForm.address}
                onChange={handleCheckoutChange}
                placeholder="Enter full address in Oluvil…"
              />
            </div>
            <div className="form-group">
              <label>Contact Number</label>
              <input
                type="text"
                name="phone"
                value={checkoutForm.phone}
                onChange={handleCheckoutChange}
                placeholder="+94 7X XXX XXXX"
              />
            </div>
            <div className="payment-summary">
              <h3>Amount Due: <span className="gold-text">Rs {total.toLocaleString()}</span></h3>
              <p>Payment Method: Cash on Delivery (Card coming soon)</p>
            </div>
            <div className="checkout-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setCheckout(false)}
                disabled={placing}
              >
                Back to Menu
              </button>
              <button type="submit" className="btn-primary" disabled={placing}>
                {placing ? 'Placing Order…' : 'Confirm Order'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Order;
