import React, { createContext, useState, useReducer } from 'react';

// 1. إنشاء السياق (Context)
export const CartContext = createContext();

// دالة Reducer لمعالجة العمليات على السلة
const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM':
            // تحقق مما إذا كان المنتج موجودًا بالفعل
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }
            // إذا لم يكن موجودًا، أضفه بالكمية 1
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }],
            };

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload),
            };

        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ).filter(item => item.quantity > 0), // إزالة إذا أصبحت الكمية صفر
            };

        case 'CLEAR_CART':
            // عند إتمام الشراء، قم بتفريغ السلة وقم بتفعيل حالة الإكمال
            return { items: [], isCheckoutComplete: true };
            
        case 'RESET_CHECKOUT':
            // لإعادة تعيين الإشعار بعد الشراء
            return { ...state, isCheckoutComplete: false };

        default:
            return state;
    }
};

// 2. الموفر (Provider)
export const CartProvider = ({ children }) => {
    // 👈 حالة الشريط الجانبي (مضافة حديثاً)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [sidebarMode, setSidebarMode] = useState('menu'); // 'menu' أو 'cart'

    const [cartState, dispatch] = useReducer(cartReducer, { 
        items: [],
        isCheckoutComplete: false 
    });
    
    // دالة للتحكم في فتح وغلق الشريط الجانبي وتحديد وضعه
    const toggleSidebar = (mode = 'menu') => {
        setIsSidebarOpen(prev => {
            // إذا كان الشريط مفتوحاً بالفعل بنفس الوضع، نغلقه.
            if (prev && sidebarMode === mode) {
                return false;
            }
            // إذا كان مغلقاً أو بوضع مختلف، نفتحه بالوضع الجديد.
            setSidebarMode(mode);
            return true;
        });
    };
    
    // حساب الإجمالي
    const total = cartState.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    const contextValue = {
        cart: cartState.items,
        total: total,
        isCheckoutComplete: cartState.isCheckoutComplete,
        
        // 👈 القيم الجديدة للتحكم في الشريط الجانبي
        isSidebarOpen,
        sidebarMode,
        toggleSidebar,
        
        addItem: (product) => dispatch({ type: 'ADD_ITEM', payload: product }),
        removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: id }),
        updateQuantity: (id, quantity) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } }),
        clearCart: () => dispatch({ type: 'CLEAR_CART' }),
        resetCheckout: () => dispatch({ type: 'RESET_CHECKOUT' }),
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};