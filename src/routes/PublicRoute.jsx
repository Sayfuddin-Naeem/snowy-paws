import React from "react";
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthProvider";
import Loader from "../components/shared/Loader";

function PublicRoute() {
  const { loading, setLoading, user } = useAuth();

  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  return (
    <>
      {loading ? (
        <Loader time={1.5} setLoading={setLoading} />
      ) : user ? (
        <Navigate to={from} replace />
      ) : (
        <Outlet></Outlet>
      )}
    </>
  );
}

export default PublicRoute;
