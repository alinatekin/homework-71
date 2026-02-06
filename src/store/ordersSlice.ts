import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {ApiOrdersList, Order, OrderMutation} from "../types";
import axiosApi from "../axiosApi.ts";
import type {RootState} from "../app/store.ts";

interface OrdersState {
    items: Order[];
    fetchLoading: boolean;
    createLoading: boolean;
    deleteLoading: boolean | string;
}

const initialState: OrdersState = {
    items: [],
    fetchLoading: false,
    createLoading: false,
    deleteLoading: false,
};

export const createOrder = createAsyncThunk<void, OrderMutation>(
    'orders/create',
    async (order) => {
        await axiosApi.post('/orders.json', order);
    }
);

export const fetchOrders = createAsyncThunk<Order[]>(
    'orders/fetchAll',
    async () => {
        const response = await axiosApi.get<ApiOrdersList | null>('/orders.json');
        const orders = response.data;

        if (!orders) {
            return [];
        }

        return Object.keys(orders).map(id => ({
            ...orders[id],
            id,
            totalPrice: 0,
        }));
    }
);

export const deleteOrder = createAsyncThunk<void, string>(
    'orders/delete',
    async (id) => {
        await axiosApi.delete('/orders/' + id + '.json');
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

        builder.addCase(fetchOrders.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchOrders.fulfilled, (state, { payload: orders }) => {
            state.fetchLoading = false;
            state.items = orders;
        });
        builder.addCase(fetchOrders.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(deleteOrder.pending, (state, { meta }) => {
            state.deleteLoading = meta.arg;
        });
        builder.addCase(deleteOrder.fulfilled, (state) => {
            state.deleteLoading = false;
        });
        builder.addCase(deleteOrder.rejected, (state) => {
            state.deleteLoading = false;
        });
    },
});

export const ordersReducer = ordersSlice.reducer;
export const selectOrders = (state: RootState) => state.orders.items;
export const selectOrderCreateLoading = (state: RootState) => state.orders.createLoading;
export const selectOrderFetchLoading = (state: RootState) => state.orders.fetchLoading;
export const selectOrderDeleteLoading = (state: RootState) => state.orders.deleteLoading;