import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem('flashsale_cart');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('flashsale_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = useCallback((product, quantity = 1) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.skuCode === product.skuCode);
            if (existing) {
                return prev.map((item) =>
                    item.skuCode === product.skuCode
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { ...product, quantity }];
        });
    }, []);

    const updateQuantity = useCallback((skuCode, quantity) => {
        if (quantity <= 0) return;
        setCart((prev) =>
            prev.map((item) => (item.skuCode === skuCode ? { ...item, quantity } : item))
        );
    }, []);

    const removeItem = useCallback((skuCode) => {
        setCart((prev) => prev.filter((i) => i.skuCode !== skuCode));
    }, []);

    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    const getCartCount = useCallback(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    const getCartTotal = useCallback(() => {
        return cart.reduce((total, item) => total + item.flashSalePrice * item.quantity, 0);
    }, [cart]);

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                updateQuantity,
                removeItem,
                clearCart,
                getCartCount,
                getCartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};