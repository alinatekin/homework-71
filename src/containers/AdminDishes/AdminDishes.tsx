import { useEffect } from 'react';
import { Button, Grid, Typography, CircularProgress, Card, CardMedia, CardActions, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { deleteDish, fetchDishes, selectDishes, selectDishesDeleteLoading, selectDishesFetchLoading } from '../../store/dishesSlice';

const NO_IMAGE = 'https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small_2x/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg';

const AdminDishes = () => {
    const dispatch = useAppDispatch();
    const dishes = useAppSelector(selectDishes);
    const fetchLoading = useAppSelector(selectDishesFetchLoading);
    const deleteLoading = useAppSelector(selectDishesDeleteLoading);

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this dish?')) {
            await dispatch(deleteDish(id));
            dispatch(fetchDishes());
        }
    };

    return (
        <Grid container direction="column" spacing={2}>
            <Grid container justifyContent="space-between" alignItems="center">
                <Typography variant="h4">Dishes</Typography>
                <Button component={Link} to="/admin/dishes/add" variant="contained">
                    Add new Dish
                </Button>
            </Grid>

            {fetchLoading ? (
                <CircularProgress />
            ) : (
                <Grid container spacing={2} direction="column">
                    {dishes.map((dish) => (
                        <Card key={dish.id} sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
                            <CardMedia
                                component="img"
                                sx={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 1 }}
                                image={dish.image || NO_IMAGE}
                                alt={dish.title}
                                onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src = NO_IMAGE;
                                }}
                            />

                            <Box sx={{ flexGrow: 1, ml: 2 }}>
                                <Typography variant="h6">{dish.title}</Typography>
                                <Typography variant="body1" fontWeight="bold">{dish.price} KGS</Typography>
                            </Box>

                            <CardActions>
                                <Button
                                    component={Link}
                                    to={`/admin/dishes/edit/${dish.id}`}
                                    variant="outlined"
                                    size="small"
                                    sx={{ mr: 1 }}
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="contained"
                                    color="error"
                                    size="small"
                                    disabled={deleteLoading ? deleteLoading === dish.id : false}
                                    onClick={() => handleDelete(dish.id)}
                                >
                                    {deleteLoading === dish.id ? '...' : 'Delete'}
                                </Button>
                            </CardActions>
                        </Card>
                    ))}
                </Grid>
            )}
        </Grid>
    );
};

export default AdminDishes;