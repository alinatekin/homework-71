import type {CartDish, Dish} from "../types";
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {RootState} from "../app/store.ts";

interface CartState {
    cartDishes: CartDish[];
}

const initialState: CartState = {
    cartDishes: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addDish: (state, action: PayloadAction<Dish>) => {
            const existingIndex = state.cartDishes.findIndex(
                (item) => item.dish.id === action.payload.id
            );

            if (existingIndex !== -1) {
                state.cartDishes[existingIndex].amount++;
            } else {
                state.cartDishes.push({ dish: action.payload, amount: 1 });
            }
        },
        removeDish: (state, action: PayloadAction<string>) => {
            state.cartDishes = state.cartDishes.filter(item => item.dish.id !== action.payload);
        },
        clearCart: (state) => {
            state.cartDishes = [];
        },
    },
});

export const { addDish, removeDish, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export const selectCartDishes = (state: RootState) => state.cart.cartDishes;

export const selectCartTotal = (state: RootState) => {
    return state.cart.cartDishes.reduce((sum, cartDish) => {
        return sum + cartDish.dish.price * cartDish.amount;
    }, 0);
};