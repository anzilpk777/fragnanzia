import { createContext, useContext, useEffect, useMemo, useState } from "react";

const WishlistContext = createContext();
const WISHLIST_KEY = "wishlistItems";

const getProductId = (product) => product?._id || product?.id || product?.productId;

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    setWishlistItems(Array.isArray(savedWishlist) ? savedWishlist : []);
  }, []);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const wishlistIds = useMemo(
    () => new Set(wishlistItems.map((item) => getProductId(item)).filter(Boolean)),
    [wishlistItems]
  );

  const isInWishlist = (product) => wishlistIds.has(getProductId(product));

  const addToWishlist = (product) => {
    const productId = getProductId(product);
    if (!productId) return;

    setWishlistItems((items) => {
      if (items.some((item) => getProductId(item) === productId)) {
        return items;
      }

      return [...items, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems((items) => items.filter((item) => getProductId(item) !== productId));
  };

  const toggleWishlist = (product) => {
    const productId = getProductId(product);
    if (!productId) return;

    if (wishlistIds.has(productId)) {
      removeFromWishlist(productId);
      return;
    }

    addToWishlist(product);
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
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
