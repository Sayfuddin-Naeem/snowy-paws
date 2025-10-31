import { createBrowserRouter } from "react-router";

import MainLayout from "../layouts/MainLayout";
// security
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
// Error page
import PageNotFound from "../pages/Error/PageNotFound";
// public page
import Home from "../pages/public/Home/Home";
import Services from "../pages/public/Services/Services";
import Login from "../pages/public/Login/Login";
import Register from "../pages/public/Register/Register";
// Private page
import MyProfile from "../pages/private/MyProfile/MyProfile";
import ServiceDetails from "../pages/private/ServiceDetails/ServiceDetails";
import Loader from "../components/shared/Loader";
import getDataFromAPI from "../services/getDataFromAPI";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <PageNotFound />,
    HydrateFallback: Loader,
    loader: () => getDataFromAPI("pets.json"),

    children: [
      {
        Component: MainLayout,
        children: [
          {
            index: true,
            Component: Home,
            loader: () => getDataFromAPI("slider.json"),
          },
          { path: "/services", Component: Services },
        ],
      },
      {
        Component: PublicRoute,
        children: [
          {
            Component: MainLayout,
            children: [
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
            children: [
              { path: "/profile", Component: MyProfile },
              { path: "/service/:id", Component: ServiceDetails },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
