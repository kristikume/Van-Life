import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useSearchParams } from "react-router-dom";
import { getVans } from "../../api";

/* 
NEW WAY TO FETCH DATA WITH loader/useLoaderData HOOK:

  data fetchin is not being used inside our component and react router can delay
  the rendering of our component untill the loader has finished its task.
  This way we dont just render the component and wait for the data to show,
  we are doing the fetch request before the component renders.
  
  we updated it so we use the new way of fatching data:

*/
export function loader() {
  // in react router v6 we do it like this:
  /*
    return defer({vans:getVans()}) ;
  */
  //  in v7 we do it like this:
  // return { vans: getVans() };

  return getVans();
}

function Vans() {
  const [searchParams, setSearchParams] = useSearchParams();

  const vans = useLoaderData();
  // console.log(vans);

  // this take whatever is after the "?" for example /vans?type=simple and returns "simple"
  const typeFilter = searchParams.get("type");
  // console.log(typeFilter);

  // creatinf a filtered array based on the type in the searchParams query
  const displayVans = typeFilter
    ? vans.filter((van) => van.type === typeFilter)
    : vans;

  const vanElement = displayVans.map((van) => {
    const { id, name, price, imageUrl, type } = van;
    return (
      <div key={id} className="van-tile">
        {/* state prop is the browser internal to maintain some kind of state based on where u are on the app */}
        <Link to={id} state={{ search: `?${searchParams.toString()}` }}>
          <img src={imageUrl} alt="name" />
          <div className="van-info">
            <h3>{name}</h3>
            <p>
              ${price}
              <span>/day</span>
            </p>
          </div>
          <i className={`van-type ${type} selected`}>{type}</i>
        </Link>
      </div>
    );
  });

  return (
    <div className="van-list-container">
      <h1>Explore our van options</h1>
      <div className="van-list-filter-buttons">
        <button
          onClick={() => setSearchParams({ type: "simple" })}
          className={`van-type simple ${typeFilter === "simple" ? "selected" : ""}`}
        >
          Simple
        </button>
        <button
          onClick={() => setSearchParams({ type: "luxury" })}
          className={`van-type luxury ${typeFilter === "luxury" ? "selected" : ""}`}
        >
          Luxury
        </button>
        <button
          onClick={() => setSearchParams({ type: "rugged" })}
          className={`van-type rugged ${typeFilter === "rugged" ? "selected" : ""}`}
        >
          Rugged
        </button>
        {typeFilter && (
          <button
            onClick={() => setSearchParams({})}
            className="van-type clear-filters"
          >
            Clear Filters
          </button>
        )}
        {/* this is the hard coded path without using searchParams
        <Link to="?type=simple" className="van-type simple">
          Simple
        </Link>
        <Link to="?type=luxury" className="van-type luxury">
          Luxury
        </Link>
        <Link to="?type=rugged" className="van-type rugged">
          Rugged
        </Link>
        <Link to="." className="van-type clear-filters">
          Clear Filters
        </Link> */}
      </div>
      <div className="van-list">{vanElement}</div>
    </div>
  );
}

export default Vans;

/* 
OLD WAY/USUAL WAY TO FETCH DATA WITH useEffect HOOK:


   const [vans, setVans] = useState([]);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState(null);

   //fol me chatin per te rritur performancen dhe per ti futur ne ndonje localstorage ose cache qe mos te bejm get request perher
  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        // we fetch from "fake database" we createt with mirage-js in the server.js file
        const res = await fetch("/api/vans");
        const data = await res.json();
        // console.log(data.vans);
         setVans(data.vans);

        // calling the function from api.js
        const data = await getVans();
        setVans(data);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);


if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>There was an error: {error.message}</h2>;
  }

  return ( ... )

*/
