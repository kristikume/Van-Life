import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Link,
} from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Vans, { loader as vansLoader } from "./pages/Vans/Vans";
import VanDetail, { loader as vansDetailLoader } from "./pages/Vans/VanDetail";
import Layout from "./components/Layout";
import Reviews from "./pages/Host/Reviews";
import Dashboard, { loader as dashboardLoader } from "./pages/Host/Dashboard";
import Income from "./pages/Host/Income";
import HostVans, { loader as vansHostLoader } from "./pages/Host/HostVans";
import HostVanDetail, {
  loader as vansHostDetailLoader,
} from "./pages/Host/HostVanDetail";
import HostVanInfo from "./pages/Host/HostVanInfo";
import HostVanPricing from "./pages/Host/HostVanPricing";
import HostVanPhotos from "./pages/Host/HostVanPhotos";
import HostLayout from "./components/HostLayout";
import NotFound from "./pages/NotFound";
import Error from "./components/Error";
import Login, {
  loader as loginLoader,
  action as loginAction,
} from "./pages/Login";
import { requireAuth } from "./utils";
// localStorage.removeItem("loggedin");

import "./server";

function App() {
  // ROUTING METHOD WITH DATA LAYER API:

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route
          path="login"
          element={<Login />}
          action={loginAction}
          loader={loginLoader}
        />
        <Route
          path="vans"
          element={<Vans />}
          errorElement={<Error />}
          loader={vansLoader}
        />
        <Route
          path="vans/:id"
          loader={vansDetailLoader}
          errorElement={<Error />}
          element={<VanDetail />}
        />

        <Route path="/host" element={<HostLayout />}>
          {/* to make the HostLayout protected we add a loader func to all Route (for the host van we modify the loader func in their components) */}
          <Route loader={dashboardLoader} index element={<Dashboard />} />
          <Route
            loader={async ({ request }) => await requireAuth(request)}
            path="income"
            element={<Income />}
          />
          <Route
            loader={async ({ request }) => await requireAuth(request)}
            path="reviews"
            element={<Reviews />}
          />
          <Route
            loader={vansHostLoader}
            path="vans"
            errorElement={<Error />}
            element={<HostVans />}
          />
          <Route
            loader={vansHostDetailLoader}
            path="vans/:id"
            errorElement={<Error />}
            element={<HostVanDetail />}
          >
            <Route
              loader={async ({ request }) => await requireAuth(request)}
              index
              element={<HostVanInfo />}
            />
            <Route
              loader={async ({ request }) => await requireAuth(request)}
              path="pricing"
              element={<HostVanPricing />}
            />
            <Route
              loader={async ({ request }) => await requireAuth(request)}
              path="photos"
              element={<HostVanPhotos />}
            />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>,
    ),
  );

  return <RouterProvider router={router} />;
}

export default App;

/* 
  ROUTING METHOD WITH NON DATA LAYER API (<BrouserRouter>):

  

  import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

  return (
    <BrowserRouter>
      <Routes>
        // the path "/" means its home/default path 
        <Route path="/" element={<Layout />}>
          // the index just means to render the element in the parent path to the home/default path 
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vans" element={<Vans />} />
          <Route path="vans/:id" element={<VanDetail />} />

          // we remove the "/host/" to make it from absolute to relative(to parent host) path 

          <Route path="/host" element={<HostLayout />}>
            // the index means to render Dashboard in the default path or "/host" path 
            <Route index element={<Dashboard />} />
            <Route path="income" element={<Income />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="vans" element={<HostVans />} />
            <Route path="vans/:id" element={<HostVanDetail />}>
              <Route index element={<HostVanInfo />} />
              <Route path="pricing" element={<HostVanPricing />} />
              <Route path="photos" element={<HostVanPhotos />} />
            </Route>
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
  
*/
