import axios from "../../Axios";

export const postRegister = async (data) => {
    const response = await axios.post("/register", data);
    return response.data;
};

export const postLogin = async (data) => {
    const response = await axios.post("/login", data);
    return response.data;
};

export const getProfile = async (userId) => {
    const response = await axios.get(`/profile/${userId}`);
    return response.data;
};

export const updateProfile = async (userId, data) => {
    const response = await axios.put(`/profile/${userId}`, data);
    return response.data;
};

export const getAddressesByUserId = async (userId) => {
    const response = await axios.get(`/address/${userId}`);
    return response.data;
};

export const createAddress = async (data) => {
    const response = await axios.post("/address", data);
    return response.data;
};

export const updateAddress = async (addressId, data) => {
    const response = await axios.put(`/address/${addressId}`, data);
    return response.data;
};

export const deleteAddress = async (addressId) => {
    const response = await axios.delete(`/address/${addressId}`);
    return response.data;
};

export const setDefaultAddress = async (addressId) => {
    const response = await axios.put(`/address/${addressId}/default`);
    return response.data;
};

export const getOrdersByUserId = async (userId) => {
    const response = await axios.get(`/orders/${userId}`);
    return response.data;
};

export const createOrder = async (data) => {
    const response = await axios.post("/orders", data);
    return response.data;
};

export const getCartByUserId = async (userId) => {
    const response = await axios.get(`/cart/${userId}`);
    return response.data;
};

export const addCartItem = async (data) => {
    const response = await axios.post("/cart", data);
    return response.data;
};

export const updateCartItemQty = async (cartItemId, data) => {
    const response = await axios.put(`/cart/${cartItemId}`, data);
    return response.data;
};

export const deleteCartItem = async (cartItemId) => {
    const response = await axios.delete(`/cart/${cartItemId}`);
    return response.data;
};

export const getWishlistByUserId = async (userId) => {
    const response = await axios.get(`/wishlist/${userId}`);
    return response.data;
};

export const addWishlistItem = async (data) => {
    const response = await axios.post("/wishlist", data);
    return response.data;
};

export const deleteWishlistItem = async (userId, productId) => {
    const response = await axios.delete(`/wishlist/${userId}/${productId}`);
    return response.data;
};

export const cancelOrder = async (orderId) => {
    const response = await axios.put(`/orders/${orderId}/status`, { deliveryStatus: "Cancelled" });
    return response.data;
};

export const returnOrder = async (orderId, returnReason) => {
    const response = await axios.put(`/orders/${orderId}/status`, { deliveryStatus: "Returned", returnReason });
    return response.data;
};
