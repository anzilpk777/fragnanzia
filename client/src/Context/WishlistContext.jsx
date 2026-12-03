import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";
import { getAuthUserId } from "../utils/authSession";
import {
  addWishlistItem,
  deleteWishlistItem,
  getWishlistByUserId,
} from "../services/user-api-service/UserService";

const WishlistContext = createContext();

const getProductId = (product) => product?._id || product?.id || product?.productId;

const getUserId = () => {
  if (typeof window === "undefined") return null;
  return getAuthUserId();
};

export const WishlistProvider = ({ children }) => {
  const { auth } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);

  const refreshWishlist = async () => {
    const userId = getUserId();

    if (!userId) {
      setWishlistItems([]);
      return [];
    }

    try {
      const response = await getWishlistByUserId(userId);
      const items = Array.isArray(response) ? response : [];
      setWishlistItems(items);
      return items;
    } catch (error) {
      console.error("Cannot fetch wishlist from database", error);
      setWishlistItems([]);
      return [];
    }
  };

  useEffect(() => {
    refreshWishlist();
  }, [auth?.id, auth?.accessToken]);

  const wishlistIds = useMemo(
    () => new Set(wishlistItems.map((item) => getProductId(item)).filter(Boolean)),
    [wishlistItems]
  );

  const isInWishlist = (product) => wishlistIds.has(getProductId(product));

  const addToWishlist = async (product) => {
    const userId = getUserId();
    const productId = getProductId(product);

    if (!productId) return;

    if (!userId) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to add products to your wishlist.",
      });
      return;
    }

    try {
      const response = await addWishlistItem({ userId, productId });
      setWishlistItems(Array.isArray(response) ? response : []);
      Swal.fire({
        icon: "success",
        title: "Added to Wishlist",
        text: `${product.title} has been added to your wishlist.`,
        timer: 1400,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Cannot save wishlist item to database", error);
      Swal.fire({
        icon: "error",
        title: "Wishlist Error",
        text: "Could not add this product to your wishlist.",
      });
    }
  };

  const removeFromWishlist = async (productId) => {
    const userId = getUserId();

    if (!userId || !productId) {
      return;
    }

    try {
      const response = await deleteWishlistItem(userId, productId);
      setWishlistItems(Array.isArray(response) ? response : []);
      Swal.fire({
        icon: "success",
        title: "Removed from Wishlist",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Cannot remove wishlist item from database", error);
      Swal.fire({
        icon: "error",
        title: "Wishlist Error",
        text: "Could not remove this product from your wishlist.",
      });
    }
  };

  const toggleWishlist = async (product) => {
    const productId = getProductId(product);

    if (!productId) return;

    if (wishlistIds.has(productId)) {
      await removeFromWishlist(productId);
      return;
    }

    await addToWishlist(product);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        refreshWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
