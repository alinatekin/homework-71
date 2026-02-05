import type {ApiDishesList, Dish, DishMutation} from "../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axiosApi from "../axiosApi.ts";
import type {RootState} from "../app/store.ts";


interface DishesState {
    items: Dish[];
    fetchLoading: boolean;
    createLoading: boolean;
    deleteLoading: boolean | string;
    fetchOneLoading: boolean;
    updateLoading: boolean;
    oneDish: DishMutation | null;
}

const initialState: DishesState = {
    items: [],
    fetchLoading: false,
    createLoading: false,
    deleteLoading: false,
    fetchOneLoading: false,
    updateLoading: false,
    oneDish: null,
};

export const fetchDishes = createAsyncThunk<Dish[]>(
    'dishes/fetchAll',
    async () => {
        const response = await axiosApi.get<ApiDishesList | null>('/dishes.json');
        const dishes = response.data;

        if (!dishes) {
            return [];
        }

        return Object.keys(dishes).map((id) => ({
            ...dishes[id],
            id,
        }));
    }
);

export const createDish = createAsyncThunk<void, DishMutation>(
    'dishes/create',
    async (dish) => {
        await axiosApi.post('/dishes.json', dish);
    }
);

export const deleteDish = createAsyncThunk<void, string>(
    'dishes/delete',
    async (id) => {
        await axiosApi.delete('/dishes/' + id + '.json');
    }
);

export const fetchOneDish = createAsyncThunk<DishMutation, string>(
    'dishes/fetchOne',
    async (id) => {
        const response = await axiosApi.get<DishMutation | null>('/dishes/' + id + '.json');
        const dish = response.data;

        if (!dish) {
            throw new Error('Not found');
        }

        return dish;
    }
);

interface UpdateDishParams {
    id: string;
    dish: DishMutation;
}

export const updateDish = createAsyncThunk<void, UpdateDishParams>(
    'dishes/update',
    async ({ id, dish }) => {
        await axiosApi.put('/dishes/' + id + '.json', dish);
    }
);

export const dishesSlice = createSlice({
    name: 'dishes',
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(fetchDishes.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchDishes.fulfilled, (state, { payload: items }) => {
            state.fetchLoading = false;
            state.items = items;
        });
        builder.addCase(fetchDishes.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(createDish.pending, (state) => {
            state.createLoading = true;
        });
        builder.addCase(createDish.fulfilled, (state) => {
            state.createLoading = false;
        });
        builder.addCase(createDish.rejected, (state) => {
            state.createLoading = false;
        });

        builder.addCase(deleteDish.pending, (state, { meta }) => {
            state.deleteLoading = meta.arg;
        });
        builder.addCase(deleteDish.fulfilled, (state) => {
            state.deleteLoading = false;
        });
        builder.addCase(deleteDish.rejected, (state) => {
            state.deleteLoading = false;
        });

        builder.addCase(fetchOneDish.pending, (state) => {
            state.fetchOneLoading = true;
            state.oneDish = null;
        });
        builder.addCase(fetchOneDish.fulfilled, (state, { payload: dish }) => {
            state.fetchOneLoading = false;
            state.oneDish = dish;
        });
        builder.addCase(fetchOneDish.rejected, (state) => {
            state.fetchOneLoading = false;
        });

        builder.addCase(updateDish.pending, (state) => {
            state.updateLoading = true;
        });
        builder.addCase(updateDish.fulfilled, (state) => {
            state.updateLoading = false;
        });
        builder.addCase(updateDish.rejected, (state) => {
            state.updateLoading = false;
        });
    },
});

export const dishesReducer = dishesSlice.reducer;

export const selectDishes = (state: RootState) => state.dishes.items;
export const selectDishesFetchLoading = (state: RootState) => state.dishes.fetchLoading;
export const selectDishesCreateLoading = (state: RootState) => state.dishes.createLoading;
export const selectDishesDeleteLoading = (state: RootState) => state.dishes.deleteLoading;
export const selectOneDish = (state: RootState) => state.dishes.oneDish;
export const selectDishesFetchOneLoading = (state: RootState) => state.dishes.fetchOneLoading;
export const selectDishesUpdateLoading = (state: RootState) => state.dishes.updateLoading;