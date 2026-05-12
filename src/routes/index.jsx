import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/Products";
import Dashboard from "../pages/Dashboard"
import Template from "../Template";
import CategoryProducts from "../pages/CategoryProducts";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import { auth, nonAuth } from "../middleware/auth";

// variable yang menyimpan daftar routing, di export biar bisa dipake di file lain
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            
            {
                path: "/", //url path
                element: <App /> // file yang akan di tampilkan
            },
            {
                path: "/products",
                element: <Products />
            },
            {
                path: "/dashboard",
                element: <Dashboard />
            },
            {
                // path dinamis (:)
                path: "/products/category/:categoryId",
                element: <CategoryProducts />
            },
        ]
    },
    {
        path: "/",
        element: <Template />,
        // memamnggil middleware sebelum menjalankan path didalam sini
        loader: auth,
        children: [
            {
                path: "/cart",
                element: <Cart />
            },
            {
                path: "/cart/checkout",
                element: <Checkout />
            }
        ]
    },
    {
        path: "/",
        element: <Template />,
        // memamnggil middleware sebelum menjalankan path didalam sini
        loader: nonAuth,
        children: [
            {
                path: "/login",
                element: <Login />
            }
        ]
    },
]);