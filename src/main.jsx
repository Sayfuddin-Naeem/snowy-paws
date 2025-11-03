import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import router from "./routes/router.jsx";
import AuthProvider from "./context/AuthProvider.jsx";
import FormProvider from "./context/FormContext.jsx";
import ToastConfig from "./components/ui/ToastConfig.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <FormProvider>
        <ToastConfig />
        <RouterProvider router={router} />
      </FormProvider>
    </AuthProvider>
  </StrictMode>
);
