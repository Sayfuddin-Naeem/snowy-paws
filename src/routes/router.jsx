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
import ResetPassword from "../pages/private/ResetPassword/ResetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <PageNotFound />,
    HydrateFallback: Loader,
    loader: () => getDataFromAPI("pets.json"),

    children: [
      {
        children: [
          {
            index: true,
            Component: Home,
            loader: () => {
              const sliderData = getDataFromAPI("slider.json");
              const winterTipsData = getDataFromAPI("winterTips.json");
              const expertVetsData = getDataFromAPI("expertVets.json");

              return { sliderData, winterTipsData, expertVetsData };
            },
          },
          { path: "/services", Component: Services },
        ],
      },
      {
        Component: PublicRoute,
        children: [
          {
            children: [
              { path: "/login", Component: Login },
              { path: "/register", Component: Register },
              { path: "/reset-password", Component: ResetPassword },
            ],
          },
        ],
      },

      {
        Component: PrivateRoute,
        children: [
          {
            children: [
              { path: "/profile", Component: MyProfile },
              { path: "/service/:serviceId", Component: ServiceDetails },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
