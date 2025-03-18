import type { ICartProduct } from '@/types';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartStore {
    cartProducts: ICartProduct[];
    addToCart: (product: ICartProduct, quantity?: number) => void;
    updateQuantity: (_id: string, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set) => ({
            cartProducts: [],

            addToCart: (product, quantity = 1) =>
                set((state) => {
                    const existingProduct = state.cartProducts.find((p) => p._id === product._id);
                    if (existingProduct) {
                        return {
                            cartProducts: state.cartProducts.map((p) =>
                                p._id === product._id
                                    ? { ...p, quantity: p.quantity + quantity }
                                    : p
                            ),
                        };
                    }
                    return { cartProducts: [...state.cartProducts, { ...product, quantity }] };
                }),

            updateQuantity: (_id, quantity) =>
                set((state) => {
                    if (quantity === 0) {
                        return {
                            cartProducts: state.cartProducts.filter((p) => p._id !== _id)
                        };
                    }

                    return {
                        cartProducts: state.cartProducts.map((p) =>
                            p._id === _id ? { ...p, quantity } : p
                        )
                    };
                }),

            clearCart: () => set({ cartProducts: [] }),
        }),
        { name: 'cart-storage' }
    )
);