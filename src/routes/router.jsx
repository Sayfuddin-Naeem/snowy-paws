import { createBrowserRouter } from "react-router";

import MainLayout from "../layouts/MainLayout";
import PublicRoute from "./PublicRoute";
import PageNotFound from "../pages/Error/PageNotFound";
import Home from "../pages/public/Home/Home";
import Services from "../pages/public/Services/Services";
import MyProfile from "../pages/private/MyProfile/MyProfile";
import Login from "../pages/public/Login/Login";
import Register from "../pages/public/Register/Register";
import PrivateRoute from "./PrivateRoute";
import ServiceDetails from "../pages/private/ServiceDetails/ServiceDetails";

const router = createBrowserRouter([
  {
    Component: PublicRoute,
    children: [
      {
        Component: MainLayout,
        errorElement: <PageNotFound />,
        children: [
          { path: "/", Component: Home },
          { path: "/services", Component: Services },
          { path: "/login", Component: Login },
          { path: "/register", Component: Register },
        ],
      },
    ],
  },

  {
    Component: PrivateRoute,
    children: [
      {
        Component: MainLayout,
        errorElement: <PageNotFound />,
        children: [
          { path: "/profile", Component: MyProfile },
          { path: "/service:id", Component: ServiceDetails },
        ],
      },
    ],
  },
]);

export default router;
