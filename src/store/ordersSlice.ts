import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {OrderMutation} from "../types";
import axiosApi from "../axiosApi.ts";
import type {RootState} from "../app/store.ts";

interface OrdersState {
    createLoading: boolean;
}

const initialState: OrdersState = {
    createLoading: false,
};

export const createOrder = createAsyncThunk<void, OrderMutation>(
    'orders/create',
    async (order) => {
        await axiosApi.post('/orders.json', order);
    }
);

export const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(createOrder.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createOrder.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createOrder.rejected, (state) => {
            state.createLoading = false;
        });
    },
});

export const ordersReducer = ordersSlice.reducer;
export const selectOrderCreateLoading = (state: RootState) => state.orders.createLoading;