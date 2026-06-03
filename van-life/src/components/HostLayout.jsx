import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function HostLayout() {
  const activeStyle = {
    fontWeight: "bold",
    textDecoration: "underline",
    color: "#161616",
  };

  return (
    <>
      <nav className="host-nav">
        {/* there is a bug where the style on dashboard is always active so we use the
         "end prop" to end the match of nested routes */}
        {/* with the end/end={true} prop now the style is active only when we click the dashboard  */}

        {/* the path/to="." is to replace the absolute to="/host" path and it means to link me to the 
        current route where the HostLayout is being rendered (its a relative path) */}
        <NavLink
          style={({ isActive }) => (isActive ? activeStyle : null)}
          end
          to="."
        >
          Dashboard
        </NavLink>
        {/* the HostLayout is nested in the Layout Route so we can use relative paths/to to Links/NavLinks */}
        <NavLink
          style={({ isActive }) => (isActive ? activeStyle : null)}
          to="income"
        >
          Income
        </NavLink>
        <NavLink
          style={({ isActive }) => (isActive ? activeStyle : null)}
          to="vans"
        >
          Vans
        </NavLink>
        <NavLink
          style={({ isActive }) => (isActive ? activeStyle : null)}
          to="reviews"
        >
          Reviews
        </NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export default HostLayout;
