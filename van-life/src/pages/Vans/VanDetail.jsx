import React from "react";
import { Link, useLoaderData, useLocation } from "react-router-dom";
import { getVans } from "../../api";

// NEW WAY WE FETCH THE VAN(id) DATA WITH LOADERS(we use less code than usind useState and useEffect)

export function loader({ params }) {
  // console.log(params);
  return getVans(params.id);
}

function VanDetail() {
  const van = useLoaderData();
  // console.log(van);

  // we use this to get the state from the vans.jsx and
  // so when the use as a filter and we go back we dont go back to all vans
  // but to the filtered vans
  const location = useLocation();
  // console.log(location);
  const search = location.state?.search || "";

  //
  return (
    <div className="van-detail-container">
      <Link to={`..${search}`} relative="path" className="back-button">
        &larr; <span>Back to all vans</span>
      </Link>

      {/* with the loader function we do not need to check if van exist because it will,
       since we are loading it before this component ever mount */}
      <div className="van-detail">
        <img src={van.imageUrl} alt={van.name} />
        <i className={`van-type ${van.type} selected`}>{van.type}</i>
        <h2>{van.name}</h2>
        <p className="van-price">
          <span>${van.price}</span>
          /day
        </p>
        <p>{van.description}</p>
        <button className="link-button">Rent this Van</button>
      </div>
    </div>
  );
}

export default VanDetail;

/*
  OLD WAY WE FETCHED THE VAN(id) WITH useEffect() and useParams() HOOK:

  import { Link, useParams, useLocation } from "react-router-dom";

  function VanDetail() {
  const [van, setVan] = useState(null);
  const params = useParams(); //this catches the id because in the Link we specified it as /:id

  // we use this to get the state from the van.jsx and
  // so when the user as a filter and we go back we dont go back to all vans
  // but to the filtered vans
  const location = useLocation();
  // console.log(location);
  const search = location.state?.search || "";

  //fol me chatin per te rritur performancen dhe per ti futur ne ndonje localstorage
  // ose cache qe mos te bejm get request perher
  useEffect(() => {
    fetch(`/api/vans/${params.id}`)
      .then((res) => res.json())
      .then((data) => setVan(data.vans))
      .catch((error) => console.log(error));
  }, [params.id]);
  //   console.log(params);

  return (
    <div className="van-detail-container">
      <Link to={`..${search}`} relative="path" className="back-button">
        &larr; <span>Back to all vans</span>
      </Link>
      {van ? (
        <div className="van-detail">
          <img src={van.imageUrl} alt={van.name} />
          <i className={`van-type ${van.type} selected`}>{van.type}</i>
          <h2>{van.name}</h2>
          <p className="van-price">
            <span>${van.price}</span>
            /day
          </p>
          <p>{van.description}</p>
          <button className="link-button">Rent this Van</button>
        </div>
      ) : (
        <h2>Loading...</h2>
      )}
    </div>
  );
}

*/
