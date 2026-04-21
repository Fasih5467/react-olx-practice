import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom"
import Show_Products from "../../views/products";
import Single_Product from "../../views/detail_product";
import Login from "../../views/login";
import Signup from "../../views/signup"
import DashBoard from "../../views/dashboard";
import SellItem from "../../views/add_sell_item"
import CartItem from "../../views/show_cart_item";
import Forgot from "../../views/forgotpassword";
import MapBox from "../../views/map";


const router = createBrowserRouter([
    {
        path: "/",
        element: <DashBoard />,
    },
    {
        path: "/single_product/:adId",
        element: <Single_Product />,
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/signup",
        element: <Signup />,
    },
    {
        path: "/forgot",
        element: <Forgot />,
    },
    {
        path: "/additem",
        element: <SellItem />,
    },
    {
        path: "/cartitem",
        element: <CartItem />,
    },
    {
        path: "/map",
        element: <MapBox />,
    },
   
]);

function Router() {
    return <RouterProvider router={router} />
}

export default Router