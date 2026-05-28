import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Doctor from "./pages/Doctor";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Donate from "./pages/Donate";
import ProductDetails from "./pages/ProductDetails";
import Shop from "./pages/Shop";
import AdminDashboard from "./pages/AdminDashboard";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Contact from "./pages/Contact";
import ReportPage from "./pages/ReportPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

import {
  ToastContainer
} from "react-toastify";

// ================= PROTECTED ROUTE =================

function ProtectedRoute({
  children
}) {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  return user
    ? children
    : <Navigate to="/login" />;

}

// ================= ADMIN ROUTE =================

function AdminRoute({
  children
}) {

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  return user?.isAdmin
    ? children
    : <Navigate to="/" />;

}

function App() {

  return (

    <BrowserRouter>

      {/* TOAST */}

      <ToastContainer
        position="top-center"
        autoClose={2000}
      />

      <Routes>

        {/* PUBLIC ROUTES */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/shop"
          element={<Shop />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        {/* PROTECTED USER ROUTES */}

        <Route
          path="/doctor"
          element={
            <ProtectedRoute>
              <Doctor />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        <Route
          path="/donate"
          element={
            <ProtectedRoute>
              <Donate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ROUTE */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
<Route path="/report" element={<ReportPage />} />
        {/* 404 PAGE */}

        <Route
          path="*"
          element={
            <div
              className="d-flex justify-content-center align-items-center vh-100 flex-column"
            >

              <h1
                style={{
                  fontSize: "80px"
                }}
              >
                😢
              </h1>

              <h2>
                Page Not Found
              </h2>

            </div>
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;