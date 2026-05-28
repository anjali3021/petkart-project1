import axios from "axios";

const API = axios.create({

  baseURL:
    "http://localhost:5000/api"

});

// =======================================
// AUTH
// =======================================

export const registerUser =
(data) =>
API.post(
  "/auth/register",
  data
);

export const loginUser =
(data) =>
API.post(
  "/auth/login",
  data
);

// =======================================
// PRODUCTS
// =======================================

export const getProducts =
() =>
API.get("/products");

export const getSingleProduct =
(id) =>
API.get(`/products/${id}`);

export const addProduct =
(data) =>
API.post(
  "/products",
  data
);

export const updateProduct =
(id, data) =>
API.put(
  `/products/${id}`,
  data
);

export const deleteProduct =
(id) =>
API.delete(
  `/products/${id}`
);

// =======================================
// ORDERS
// =======================================

export const placeOrder =
(data) =>
API.post(
  "/orders",
  data
);

export const getOrders =
() =>
API.get("/orders");

export const getUserOrders =
(userId) =>
API.get(
  `/orders/user/${userId}`
);

export const updateOrder =
(id, data) =>
API.put(
  `/orders/${id}`,
  data
);

export const deleteOrder =
(id) =>
API.delete(
  `/orders/${id}`
);

// =======================================
// APPOINTMENTS
// =======================================

export const addAppointment =
(data) =>
API.post(
  "/appointments",
  data
);

export const getAppointments =
() =>
API.get(
  "/appointments"
);

export const updateAppointment =
(id, data) =>
API.put(
  `/appointments/${id}`,
  data
);

export const deleteAppointment =
(id) =>
API.delete(
  `/appointments/${id}`
);

// =======================================
// DONATIONS
// =======================================

export const addDonation =
(data) =>
API.post(
  "/donations",
  data
);

export const getDonations =
() =>
API.get(
  "/donations"
);

export const updateDonation =
(id, data) =>
API.put(
  `/donations/${id}`,
  data
);

export const deleteDonation =
(id) =>
API.delete(
  `/donations/${id}`
);

// =======================================
// CATEGORIES
// =======================================

export const getCategories =
() =>
API.get(
  "/categories"
);

export const addCategory =
(data) =>
API.post(
  "/categories",
  data
);

export const updateCategory =
(id, data) =>
API.put(
  `/categories/${id}`,
  data
);

export const deleteCategory =
(id) =>
API.delete(
  `/categories/${id}`
);

// =======================================
// CONTACT
// =======================================

export const sendContact =
(data) =>
API.post(
  "/contact",
  data
);

// =======================================
// TOKEN INTERCEPTOR
// =======================================

API.interceptors.request.use(

  (config) => {

    const token =
      localStorage.getItem(
        "token"
      );

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;

    }

    return config;

  },

  (error) => {

    return Promise.reject(error);

  }

);

// =======================================
// EXPORT
// =======================================

export default API;