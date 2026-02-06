import { Container, Typography } from '@mui/material';
import { Route, Routes, useLocation } from 'react-router-dom';
import AdminToolbar from './components/AdminToolbar/AdminToolbar';
import AdminDishes from './containers/AdminDishes/AdminDishes';
import NewDish from './containers/NewDish/NewDish';
import EditDish from './containers/EditDish/EditDish';
import ClientHome from "./containers/ClientHome/ClientHome.tsx";
import AdminOrders from "./containers/AdminOrders/AdminOrders.tsx";

const App = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      {isAdmin && (
          <header>
            <AdminToolbar />
          </header>
      )}
      <main>
        <Container maxWidth="lg" sx={{ mt: 2 }}>
          <Routes>
            <Route path="/" element={<Typography variant="h4">{<ClientHome />}</Typography>} />
            <Route path="/admin/dishes" element={<AdminDishes />} />
            <Route path="/admin/dishes/add" element={<NewDish />} />
            <Route path="/admin/dishes/edit/:id" element={<EditDish />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="*" element={<Typography variant="h4">Not found</Typography>} />
          </Routes>
        </Container>
      </main>
    </>
  )
};

export default App
