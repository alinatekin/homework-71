import React, {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {clearCart, removeDish, selectCartDishes, selectCartTotal} from "../../store/cartSlice.ts";
import type {ApiOrderDishes, Customer, OrderMutation} from "../../types";
import {createOrder, selectOrderCreateLoading} from "../../store/ordersSlice.ts";
import {Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box, IconButton, TextField, Divider} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface Props {
    open: boolean;
    onClose: () => void;
}

const DELIVERY_PRICE = 150;

const CheckoutModal: React.FC<Props> = ({ open, onClose }) => {
    const dispatch = useAppDispatch();
    const cartDishes = useAppSelector(selectCartDishes);
    const cartTotal = useAppSelector(selectCartTotal);
    const loading = useAppSelector(selectOrderCreateLoading);

    const [customer, setCustomer] = useState<Customer>({
        name: '',
        address: '',
        phone: '',
    });

    const grandTotal = cartTotal + DELIVERY_PRICE;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCustomer(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const apiDishes: ApiOrderDishes = {};
        cartDishes.forEach(item => {
            apiDishes[item.dish.id] = item.amount;
        });

        const order: OrderMutation = {
            customer,
            dishes: apiDishes,
        };

        await dispatch(createOrder(order));

        dispatch(clearCart());
        onClose();
        setCustomer({ name: '', address: '', phone: '' });
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Your order</DialogTitle>
            <form onSubmit={handleSubmit}>
                <DialogContent>
                    <Box sx={{ mb: 2 }}>
                        {cartDishes.map((item) => (
                            <Box key={item.dish.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                <Typography variant="body1">
                                    {item.dish.title} x {item.amount}
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Typography variant="body1" sx={{ mr: 2, fontWeight: 'bold' }}>
                                        {item.dish.price * item.amount} KGS
                                    </Typography>
                                    <IconButton edge="end" size="small" onClick={() => dispatch(removeDish(item.dish.id))}>
                                        <DeleteIcon />
                                    </IconButton>
                                </Box>
                            </Box>
                        ))}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography>Delivery</Typography>
                        <Typography fontWeight="bold">{DELIVERY_PRICE} KGS</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                        <Typography variant="h6">Total</Typography>
                        <Typography variant="h6" fontWeight="bold">{grandTotal} KGS</Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Typography variant="h6" sx={{ mb: 2 }}>Client info</Typography>
                    <TextField
                        required
                        label="Name"
                        name="name"
                        value={customer.name}
                        onChange={handleChange}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        required
                        label="Address"
                        name="address"
                        value={customer.address}
                        onChange={handleChange}
                        fullWidth
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        required
                        label="Phone"
                        name="phone"
                        value={customer.phone}
                        onChange={handleChange}
                        fullWidth
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose} color="inherit">Cancel</Button>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={loading || cartDishes.length === 0}
                    >
                        {loading ? 'Ordering...' : 'Order'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default CheckoutModal;