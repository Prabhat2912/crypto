import {
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

import Layout from "./Layout";
import Homepage from "./components/Homepage.jsx";
import Exchanges from "./components/Exchanges.jsx";
import News from "./components/News.jsx";
import Cryptocurrencies from "./components/Cryptocurrencies.jsx";
import Cryptodetails from "./components/Cryptodetails.jsx";
import NotFound from "./components/NotFound.jsx";
import RouteError from "./components/RouteError.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />} errorElement={<RouteError />}>
      <Route index element={<Homepage />} />
      <Route path="exchanges" element={<Exchanges />} />
      <Route path="news" element={<News />} />
      <Route path="crypto-currencies" element={<Cryptocurrencies />} />
      <Route path="crypto-details/:coinId" element={<Cryptodetails />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

export default function App() {
  return <RouterProvider router={router} />;
}
