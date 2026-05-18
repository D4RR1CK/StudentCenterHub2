/*Manages the shooping cart for the whole app, 
   any screen can call useCart() to read or modify the cart*/

   import React, {createContext, useContext, useState, useCallback } from 'react';

   const CartContext = createContext(null);

   export function CartProvider({ children }) {
    const [items, setItems] = useState({});

    //each cart item has a unique key = vendorId_productId
    const makeKey = (vendorId, productId) => `${vendorId}_${productId}`;

    const addItem = useCallback((vendor, product) => {
        const k = makeKey(vendor.id, product.id);
        setItems(prev => ({
            ...prev,
            [k]: {
                vendorId:    vendor.id,
                vendorName:  vendor.name,
                vendorEmoji: vendor.emoji,
                productId:   product.id,
                productName: product.name,
                price:       product.price,
                isService: product.isService || false,
                qty: (prev[k]?.qty || 0) + 1,
            },
        }));
    }, []);

    const removeItem = useCallback((vendorId, productId) => {
        const k = makeKey(vendorId, productId);
        setItems(prev => {
            const updated = { ...prev };
            if (!updated[k]) return updated;
            if (updated[k].qty <= 1) delete updated[k];
            else updated[k] = { ...updated[k], qty: updated[k].qty - 1 };
            return updated;
        });
    }, []);

    const removeAll = useCallback((vendorId, productId) => {
        const k = makeKey(vendorId, productId);
        setItems(prev =>{
            const updated = { ...prev };
            delete updated[k];
            return updated;
        });
    }, []);

    const clearCart = useCallback(() => setItems({}), []);

    const getQty = useCallback(
        (vendorId, productId) => items[makeKey(vendorId, productId)]?.qty || 0,
        [items]
    );

    const cartList = Object.values(items);
    const totalItems = cartList.reduce((sum, i) => sum + i.qty, 0);
    const totalAmount = cartList.reduce((sum, i) => sum + i.price * i.qty, 0);

    //Group items by the vendor, used in CartScreen to show vendor sections
    const byVendor = cartList.reduce((acc, item) => {
        if (!acc[item.vendorId]) {
            acc[item.vendorId] = {
                name: item.vendorName,
                emoji: item.vendorEmoji,
                items: [],
            };
        }
        acc[item.vendorId].items.push(item);
        return acc;
    }, {});

    return (
        <CartContext.Provider value={{
            items, cartList, totalItems, totalAmount, byVendor, addItem,
            removeItem, removeAll, clearCart, getQty,
        }}>
            {children}
        </CartContext.Provider>
    );
   }

   export const useCart = () => useContext(CartContext);