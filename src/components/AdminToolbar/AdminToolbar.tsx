import {AppBar, Box, Button, Container, Toolbar, Typography} from "@mui/material";
import {NavLink} from "react-router-dom";

const AdminToolbar = () => {
    return (
        <Box sx={{ mb: 4 }}>
            <AppBar position="static">
                <Container maxWidth="lg">
                    <Toolbar disableGutters>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            <NavLink to="/admin/dishes" style={{ color: 'inherit', textDecoration: 'none' }}>
                                Turtle Pizza Admin
                            </NavLink>
                        </Typography>
                        <Button color="inherit" component={NavLink} to="/admin/dishes">
                            Dishes
                        </Button>
                        <Button color="inherit" component={NavLink} to="/admin/orders">
                            Orders
                        </Button>
                    </Toolbar>
                </Container>
            </AppBar>
        </Box>
    );
};

export default AdminToolbar;