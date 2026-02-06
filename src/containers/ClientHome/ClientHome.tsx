import {useEffect, useState} from 'react';
import {
    Typography, CircularProgress, Card, CardMedia,
    Box, CardActionArea, Grid, Container, Button, Paper
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchDishes, selectDishes, selectDishesFetchLoading } from '../../store/dishesSlice';
import { addDish, selectCartTotal } from '../../store/cartSlice';
import type {Dish} from "../../types";
import CheckoutModal from "../../components/CheckoutModal/CheckoutModal";

const NO_IMAGE = 'https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small_2x/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg';

const ClientHome = () => {
    const dispatch = useAppDispatch();
    const dishes = useAppSelector(selectDishes);
    const loading = useAppSelector(selectDishesFetchLoading);
    const total = useAppSelector(selectCartTotal);

    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    useEffect(() => {
        dispatch(fetchDishes());
    }, [dispatch]);

    const addDishToCart = (dish: Dish) => {
        dispatch(addDish(dish));
    };

    return (
        <>
            <Typography variant="h4" sx={{ mb: 2 }}>Turtle Pizza Menu</Typography>

            {loading ? (
                <CircularProgress />
            ) : (
                <Grid container spacing={2} direction="column" sx={{ pb: 10 }}>
                    {dishes.map((dish) => (
                        <Card key={dish.id} onClick={() => addDishToCart(dish)}>
                            <CardActionArea sx={{ display: 'flex', justifyContent: 'flex-start', p: 2 }}>
                                <CardMedia
                                    component="img"
                                    sx={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 1 }}
                                    image={dish.image || NO_IMAGE}
                                    alt={dish.title}
                                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = NO_IMAGE; }}
                                />
                                <Box sx={{ ml: 2 }}>
                                    <Typography variant="h6">{dish.title}</Typography>
                                    <Typography variant="body1" fontWeight="bold">{dish.price} KGS</Typography>
                                </Box>
                            </CardActionArea>
                        </Card>
                    ))}
                </Grid>
            )}

            <Paper
                sx={{
                    position: 'fixed',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    p: 2,
                    borderTop: '1px solid #ccc',
                    bgcolor: 'white'
                }}
                elevation={3}
            >
                <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6">Order total: {total} KGS</Typography>
                    <Button variant="contained" color="primary" disabled={total === 0} onClick={() => setIsCheckoutOpen(true)}>
                        Checkout
                    </Button>
                </Container>
            </Paper>

            <CheckoutModal
                open={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                />
        </>
    );
};

export default ClientHome;