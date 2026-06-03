import React, { useEffect, useState } from "react";
import {
  useParams,
  Link,
  Outlet,
  NavLink,
  useLoaderData,
} from "react-router-dom";
import { getHostVans } from "../../api";
import { requireAuth } from "../../utils";

export async function loader({ params, request }) {
  await requireAuth(request);
  // console.log(params.id);
  return getHostVans(params.id).then((vans) => vans[0]);
}

function HostVanDetail() {
  // const [currentVan, setCurrentVan] = useState(null);
  const currentVan = useLoaderData();
  // console.log("loaderData:", currentVan);

  // const { id } = useParams();

  // useEffect(() => {
  //   fetch(`/api/host/vans/${id}`)
  //     .then((res) => res.json())
  //     .then((data) => setCurrentVan(data.vans[0]))
  //     .catch((error) => console.log(error));
  // }, []);

  // if (!currentVan) {
  //   return <h2>Loading...</h2>;
  // }

  const activeStyle = {
    fontWeight: "bold",
    textDecoration: "underline",
    color: "#161616",
  };

  return (
    <section>
      {/* relative="path" prop means to be relative to the path not the route
       so the to=".." takes us to the /host/vans path and not to /host path */}
      <Link to=".." relative="path" className="back-button">
        &larr; <span>Back to all vans</span>
      </Link>

      <div className="host-van-detail-layout-container">
        <div className="host-van-detail">
          <img src={currentVan.imageUrl} />
          <div className="host-van-detail-info-text">
            <i
              className={`van-type ${currentVan.type} selected van-type-${currentVan.type}`}
            >
              {currentVan.type}
            </i>
            <h3>{currentVan.name}</h3>
            <h4>${currentVan.price}/day</h4>
          </div>
        </div>
        {/* <HostVanDetailLayout /> */}
        <nav className="host-van-detail-nav">
          <NavLink
            style={({ isActive }) => (isActive ? activeStyle : null)}
            end
            to="."
          >
            Details
          </NavLink>
          <NavLink
            style={({ isActive }) => (isActive ? activeStyle : null)}
            to="pricing"
          >
            Pricing
          </NavLink>
          <NavLink
            style={({ isActive }) => (isActive ? activeStyle : null)}
            to="photos"
          >
            Photos
          </NavLink>
        </nav>
        <Outlet context={{ currentVan }} />
      </div>
    </section>
  );
}

export default HostVanDetail;
