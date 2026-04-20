import { Routes, Route, Outlet } from "react-router-dom";

/* PAGES */
import Login from "./pages/Login.jsx";
import Signup from "./pages/Sign.jsx";
import Home from "./pages/Home.jsx";
import Features from "./pages/Features.jsx";
import Product from "./pages/Product.jsx";
import ProductSlider from "./pages/ProductSlider.jsx";
import Category from "./pages/Category.jsx";
import Offer from "./pages/Offer.jsx";
import Details from "./pages/Details.jsx";
import Cart from "./pages/Cart.jsx";
import Pshow from "./pages/Pshow.jsx";
import Payment from "./pages/Payment.jsx";
import About from "./pages/About.jsx";
import Wishlist from "./pages/Wishlist.jsx";

/* COMPONENTS */
import Navbar from "./Component/Navbar.jsx";
import Footer from "./Component/Footer.jsx";
import Dashboard from "./pages/Admin/Dashboard.jsx";
import AdminProduct from "./pages/Admin/AdminProduct.jsx";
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
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* HOME PAGE */}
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
            <Footer />
          </>
        }
      />

      {/* NAVBAR PAGES */}
      <Route element={<NavbarLayout />}>
        <Route path="/product/:id" element={<Details />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/pshow" element={<Pshow />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Route>

      <Route path="/dash" element={<Dashboard />}>
      </Route>
      <Route path="/Adminproducts" element={<AdminProduct />} />
      <Route path="/Add" element={<AddProduct />} />
      <Route path="/cat" element={<AddCategory/>}/>



    </Routes>
  );
}

export default App;
