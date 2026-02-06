import { useEffect } from 'react';
import {Typography, CircularProgress, Card, CardContent, Box, Button, Grid} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { deleteOrder, fetchOrders, selectOrderDeleteLoading, selectOrderFetchLoading, selectOrders } from '../../store/ordersSlice';
import { fetchDishes, selectDishes } from '../../store/dishesSlice';

const DELIVERY_PRICE = 150;

const AdminOrders = () => {
    const dispatch = useAppDispatch();
    const orders = useAppSelector(selectOrders);
    const dishes = useAppSelector(selectDishes);
    const loading = useAppSelector(selectOrderFetchLoading);
    const deleteLoading = useAppSelector(selectOrderDeleteLoading);

    useEffect(() => {
        dispatch(fetchOrders());
        dispatch(fetchDishes());
    }, [dispatch]);

    const handleDelete = async (id: string) => {
        await dispatch(deleteOrder(id));
        dispatch(fetchOrders());
    };

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3 }}>Orders</Typography>

            {loading ? (
                <CircularProgress />
            ) : (
                <Grid container spacing={2} direction="column">
                    {orders.map((order) => {
                        let orderTotal = 0;

                        return (
                            <Card key={order.id} sx={{ mb: 2, border: '1px solid #ccc' }}>
                                <CardContent>
                                    <Grid container justifyContent="space-between">

                                        <Grid size={{ xs: 12, md: 8 }}>
                                            {Object.keys(order.dishes).map(dishId => {
                                                const dish = dishes.find(d => d.id === dishId);
                                                const amount = order.dishes[dishId];

                                                if (dish) {
                                                    const price = dish.price * amount;
                                                    orderTotal += price;
                                                    return (
                                                        <Box key={dishId} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, width: '80%' }}>
                                                            <Typography>{amount} x {dish.title}</Typography>
                                                            <Typography fontWeight="bold">{price} KGS</Typography>
                                                        </Box>
                                                    );
                                                }
                                                return <Typography key={dishId} color="error">Dish deleted ({amount} pc)</Typography>;
                                            })}

                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, width: '80%', mt: 2, borderTop: '1px solid #eee', pt: 1 }}>
                                                <Typography>Delivery</Typography>
                                                <Typography fontWeight="bold">{DELIVERY_PRICE} KGS</Typography>
                                            </Box>
                                        </Grid>

                                        <Grid size={{ xs: 12, md: 4 }} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                            <Box>
                                                <Typography variant="h6">Order total:</Typography>
                                                <Typography variant="h5" fontWeight="bold">
                                                    {orderTotal + DELIVERY_PRICE} KGS
                                                </Typography>
                                            </Box>

                                            <Button
                                                variant="contained"
                                                color="primary"
                                                onClick={() => handleDelete(order.id)}
                                                disabled={deleteLoading === order.id}
                                                sx={{ mt: 2 }}
                                            >
                                                {deleteLoading === order.id ? 'Completing...' : 'Complete order'}
                                            </Button>
                                        </Grid>
                                    </Grid>

                                    {order.customer && (
                                        <Box sx={{ mt: 2, p: 1, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                                            <Typography variant="subtitle2" fontWeight="bold">Customer:</Typography>
                                            <Typography>
                                                {order.customer.name}, {order.customer.address} ({order.customer.phone})
                                            </Typography>
                                        </Box>
                                    )}

                                </CardContent>
                            </Card>
                        );
                    })}

                    {!loading && orders.length === 0 && (
                        <Typography variant="h6" color="text.secondary">No active orders.</Typography>
                    )}
                </Grid>
            )}
        </Box>
    );
};

export default AdminOrders;