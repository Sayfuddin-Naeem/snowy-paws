import React from 'react'
import { Outlet } from 'react-router';

function PublicRoute() {
  return (
    <>
      <h2>Public Route</h2>
      <Outlet></Outlet>
    </>
  )
}

export default PublicRoute;