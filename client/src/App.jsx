import { Routes, Route, Outlet, Navigate } from "react-router-dom";

/* PAGES */
import Login from "./pages/Login.jsx";
import Signup from "./pages/Sign.jsx";
import Home from "./pages/Home.jsx";
import Features from "./pages/Features.jsx";
import Product from "./pages/Product.jsx";
import ProductSlider from "./pages/ProductSlider.jsx";
import Category from "./pages/Category.jsx";
import Offer from "./pages/Offer.jsx";
import FrameBanner from "./pages/FrameBanner.jsx";
import Details from "./pages/Details.jsx";
import Cart from "./pages/Cart.jsx";
import Pshow from "./pages/Pshow.jsx";
import Payment from "./pages/Payment.jsx";
import About from "./pages/About.jsx";
import Wishlist from "./pages/Wishlist.jsx";

/* COMPONENTS */
import Navbar from "./Component/Navbar.jsx";
import Footer from "./Component/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminProtect from "./components/AdminProtect.jsx";
import Dashboard from "./pages/Admin/Dashboard.jsx";
import AdminProduct from "./pages/Admin/AdminProduct.jsx";
import AdminOrders from "./pages/Admin/AdminOrders.jsx";
import AdminCustomers from "./pages/Admin/AdminCustomers.jsx";
import AddProduct from "./pages/Admin/AddProduct.jsx";
import AddCategory from "./pages/Admin/AddCategory.jsx";
import Profile from "./pages/Profile.jsx";

/* NAVBAR LAYOUT */
const NavbarLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

function App() {
  return (
    <Routes>

      {/* LOGIN / SIGNUP */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* HOME PAGE - DEFAULT ROUTE */}
      <Route
        path="/"
        element={
          <>
            <Home />
            <Features />
            <Product />
            <ProductSlider />
            <Category />
            <Offer />
            <FrameBanner />
            <Footer />
          </>
        }
      />

      {/* HOME PAGE ALIAS */}
      <Route
        path="/home"
        element={
          <>
            <Home />
            <Features />
            <Product />
            <ProductSlider />
            <Category />
            <Offer />
            <FrameBanner />
            <Footer />
          </>
        }
      />

      {/* NAVBAR PAGES */}
      <Route element={<NavbarLayout />}>
        <Route path="/product/:id" element={<Details />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pshow" element={<Pshow />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Route>

      {/* PROTECTED ROUTE - PAYMENT */}
      <Route element={<NavbarLayout />}>
        <Route path="/payment" element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        } />
      </Route>

      

      <Route path="/dash" element={
        <AdminProtect>
          <Dashboard />
        </AdminProtect>
      }>
        <Route path="products" element={<AdminProduct />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="categories" element={<AddCategory />} />
      </Route>

     
      <Route path="/admin/dashboard" element={
        <AdminProtect>
          <Dashboard />
        </AdminProtect>
      }>
        <Route path="products" element={<AdminProduct />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="categories" element={<AddCategory />} />
      </Route>
      <Route path="/Adminproducts" element={<Navigate to="/dash/products" replace />} />
      <Route path="/Add" element={<Navigate to="/dash/add-product" replace />} />
      <Route path="/cat" element={<Navigate to="/dash/categories" replace />} />



    </Routes>
  );
}

export default App;
