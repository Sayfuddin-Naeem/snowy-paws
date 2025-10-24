import React from 'react'
import { Outlet } from 'react-router';

function PrivateRoute() {
  return (
    <>
      <h2>Private Route</h2>
      <Outlet></Outlet>
    </>
  )
}

export default PrivateRoute;