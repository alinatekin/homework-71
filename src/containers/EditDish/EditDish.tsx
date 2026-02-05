import {useNavigate, useParams} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import DishForm from "../../components/DishForm/DishForm.tsx";
import {
    fetchOneDish,
    selectDishesFetchOneLoading,
    selectDishesUpdateLoading,
    selectOneDish, updateDish
} from "../../store/dishesSlice.ts";
import {useEffect} from "react";
import type {DishMutation} from "../../types";
import {CircularProgress, Typography} from "@mui/material";

const EditDish = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const dish = useAppSelector(selectOneDish);
    const fetchLoading = useAppSelector(selectDishesFetchOneLoading);
    const updateLoading = useAppSelector(selectDishesUpdateLoading);

    useEffect(() => {
        if (id) {
            dispatch(fetchOneDish(id));
        }
    }, [dispatch, id]);

    const onSubmit = async (updatedDish: DishMutation) => {
        if (id) {
            await dispatch(updateDish({ id, dish: updatedDish }));
            navigate('/admin/dishes');
        }
    };

    return (
        <>
            <Typography variant="h4" sx={{ mb: 2 }}>
                Edit Dish
            </Typography>

            {fetchLoading && <CircularProgress />}

            {dish && !fetchLoading && (
                <DishForm
                    onSubmit={onSubmit}
                    existingDish={dish}
                    isEdit
                    isLoading={updateLoading}
                />
            )}
        </>
    );
};

export default EditDish;