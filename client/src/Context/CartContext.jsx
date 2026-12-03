import { createContext, useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getAuthUserId } from "../utils/authSession";
import { addCartItem, deleteCartItem, getCartByUserId, updateCartItemQty } from "../services/user-api-service/UserService";

const CartContext = createContext();

const getProductId = (item) => item?.productId || item?._id || item?.id || null;
const getCartItemId = (item) => item?._id || item?.id || item?.productId || null;

const getUserId = () => {
  if (typeof window === "undefined") return null;
  return getAuthUserId();
};

const toCartPayload = (product, qty, userId) => ({
  userId,
  productId: getProductId(product),
  title: product.title,
  price: product.price,
  salePrice: product.salePrice,
  image: product.image,
  stockQuantity: product.quantity ?? product.stockQuantity,
  qty,
});

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);

  const refreshCart = async () => {
    const userId = getUserId();
    if (!userId) {
      setCartItems([]);
      return [];
    }

    try {
      const response = await getCartByUserId(userId);
      const savedItems = Array.isArray(response) ? response : [];
      setCartItems(savedItems);
      return savedItems;
    } catch (error) {
      console.error("Cannot fetch cart from database", error);
      setCartItems([]);
      return [];
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadCart = async () => {
      const savedItems = await refreshCart();

      if (ignore) {
        return;
      }

      setCartItems(savedItems);
    };

    loadCart();

    return () => {
      ignore = true;
    };
  }, []);

  const addToCart = async (product, qty = 1) => {
    const userId = getUserId();
    const productId = getProductId(product);

    if (!productId) return;

    if (!userId) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to add products to your cart.",
      });
      return;
    }

    try {
      await addCartItem(toCartPayload(product, qty, userId));
      await refreshCart();
      Swal.fire({
        icon: "success",
        title: "Added to Cart",
        text: `${product.title} has been added to your cart.`,
        timer: 1400,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Cannot save cart item to database", error);
      const message = error.response?.data?.message || "Could not add this product to your cart.";
      Swal.fire({
        icon: "error",
        title: "Cart Error",
        text: message,
      });
    }
  };

  const updateCartItem = async (id, qty) => {
    const currentItem = cartItems.find(
      (item) => getCartItemId(item) === id || getProductId(item) === id
    );
    const cartItemId = currentItem?._id;

    if (!cartItemId || !getUserId()) {
      return;
    }

    try {
      await updateCartItemQty(cartItemId, { qty });
      await refreshCart();
    } catch (error) {
      console.error("Cannot update cart item in database", error);
      await refreshCart();
      Swal.fire({
        icon: "error",
        title: "Cart Error",
        text: error.response?.data?.message || "Could not update this cart item.",
      });
    }
  };

  const removeFromCart = async (id) => {
    const currentItem = cartItems.find(
      (item) => getCartItemId(item) === id || getProductId(item) === id
    );
    const cartItemId = currentItem?._id;

    if (!cartItemId || !getUserId()) {
      return;
    }

    try {
      await deleteCartItem(cartItemId);
      await refreshCart();
    } catch (error) {
      console.error("Cannot remove cart item from database", error);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, cartCount, addToCart, removeFromCart, updateCartItem, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
