import React from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthProvider";
import Loader from "../components/shared/Loader";

function PrivateRoute() {
  const location = useLocation();
  const { user, loading, setLoading } = useAuth();
  return (
    <>
      {loading ? (
        <Loader time={1.5} setLoading={setLoading} />
      ) : user ? (
        <Outlet></Outlet>
      ) : (
        <Navigate to={"/login"} state={{ from: location }} replace />
      )}
    </>
  );
}

export default PrivateRoute;
