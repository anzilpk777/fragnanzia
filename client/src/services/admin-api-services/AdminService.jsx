import axios from "../../Axios";

export const getProducts = async () => {
    const response = await axios.get("/products");
    return response.data;
};

export const getProductById = async (productId) => {
    const response = await axios.get(`/products/${productId}`);
    return response.data;
};

export const createProduct = async (data) => {
    const response = await axios.post("/products", data);
    return response.data;
};

export const getCategories = async () => {
    const response = await axios.get("/category");
    return response.data;
};

export const createCategory = async (data) => {
    const response = await axios.post("/category", data);
    return response.data;
};

export const getOrders = async () => {
    const response = await axios.get("/orders");
    return response.data;
};

export const updateOrderStatus = async (orderId, deliveryStatus) => {
    const response = await axios.put(`/orders/${orderId}/status`, { deliveryStatus });
    return response.data;
};

export const getCustomers = async () => {
    const response = await axios.get("/users");
    return response.data;
};

export const updateProduct = async (productId, data) => {
    const response = await axios.put(`/products/${productId}`, data);
    return response.data;
};

export const deleteProduct = async (productId) => {
    const response = await axios.delete(`/products/${productId}`);
    return response.data;
};

export const updateCategory = async (categoryId, data) => {
    const response = await axios.put(`/category/${categoryId}`, data);
    return response.data;
};

export const deleteCategory = async (categoryId) => {
    const response = await axios.delete(`/category/${categoryId}`);
    return response.data;
};
