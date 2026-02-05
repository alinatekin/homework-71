import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useNavigate} from "react-router-dom";
import type {DishMutation} from "../../types";
import {createDish, selectDishesCreateLoading} from "../../store/dishesSlice.ts";
import {Typography} from "@mui/material";
import DishForm from "../../components/DishForm/DishForm.tsx";

const NewDish = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const createLoading = useAppSelector(selectDishesCreateLoading);

    const onSubmit = async (dish: DishMutation) => {
        await dispatch(createDish(dish));
        navigate('/admin/dishes');
    };

    return (
        <>
            <Typography variant="h4" sx={{ mb: 2 }}>
                New Dish
            </Typography>
            <DishForm onSubmit={onSubmit} isLoading={createLoading} />
        </>
    );
};

export default NewDish;