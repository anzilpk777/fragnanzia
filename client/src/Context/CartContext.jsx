import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { getAuthUserId } from "../utils/authSession";

const CartContext = createContext();

const CART_API_URL = "http://localhost:5000/api/cart";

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
  qty,
});

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const refreshCart = async () => {
    const userId = getUserId();
    if (!userId) {
      setCartItems([]);
      return [];
    }

    try {
      const response = await axios.get(`${CART_API_URL}/${userId}`);
      const savedItems = Array.isArray(response.data) ? response.data : [];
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
      alert("Please login to add products to your cart.");
      return;
    }

    try {
      await axios.post(CART_API_URL, toCartPayload(product, qty, userId));
      await refreshCart();
    } catch (error) {
      console.error("Cannot save cart item to database", error);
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
      await axios.put(`${CART_API_URL}/${cartItemId}`, { qty });
      await refreshCart();
    } catch (error) {
      console.error("Cannot update cart item in database", error);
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
      await axios.delete(`${CART_API_URL}/${cartItemId}`);
      await refreshCart();
    } catch (error) {
      console.error("Cannot remove cart item from database", error);
    }
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateCartItem, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
