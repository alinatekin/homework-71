import type {DishMutation} from "../../types";
import React, {useState} from "react";
import {Box, Button, Grid, TextField, Typography} from "@mui/material";

interface Props {
    onSubmit: (dish: DishMutation) => void;
    existingDish?: DishMutation;
    isEdit?: boolean;
    isLoading?: boolean;
}

const emptyState: DishMutation = {
    title: '',
    price: 0,
    image: '',
};

const DishForm: React.FC<Props> = ({ onSubmit, existingDish, isEdit = false, isLoading = false }) => {
    const [dish, setDish] = useState<DishMutation>(existingDish || emptyState);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setDish((prev) => ({
            ...prev,
            [name]: name === 'price' ? Number(value) : value,
        }));
    };

    const onFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(dish);
    };

    return (
        <form onSubmit={onFormSubmit}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                {isEdit ? 'Edit dish' : 'Add new dish'}
            </Typography>

            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Grid container spacing={2} direction="column">
                        <TextField
                            required
                            label="Title"
                            name="title"
                            value={dish.title}
                            onChange={handleChange}
                            fullWidth
                        />
                        <TextField
                            required
                            type="number"
                            label="Price"
                            name="price"
                            value={dish.price}
                            onChange={handleChange}
                            fullWidth
                        />
                        <TextField
                            required
                            label="Image URL"
                            name="image"
                            value={dish.image}
                            onChange={handleChange}
                            fullWidth
                        />
                    </Grid>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Box
                        component="img"
                        sx={{
                            width: '100%',
                            height: 'auto',
                            maxHeight: '200px',
                            objectFit: 'contain',
                            border: '1px solid #ccc',
                            borderRadius: 1,
                            p: 1
                        }}
                        src={dish.image || 'https://via.placeholder.com/200x200?text=No+Image'}
                        alt="Preview"
                    />
                </Grid>

                <Grid size={12}>
                    <Button type="submit" variant="contained" disabled={isLoading}>
                        {isLoading ? 'Saving...' : 'Save'}
                    </Button>
                </Grid>
            </Grid>
        </form>
    );
};

export default DishForm;