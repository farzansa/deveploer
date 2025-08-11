import { useEffect, useState } from "react";

import logo from "./logo.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import HomePage from "./pages/HomePages";
import PageNotFound from "./pages/PageNotFound";
import AppLayout from "./pages/AppLayout";
import Login from "./pages/Login";
import CityList from "./Components/CityList";
import CountriesList from "./Components/CountriesList";
import City from "./Components/City.js";
import Form from "./Components/Form";
import { CitiesProvider } from "./contexts/CItiesContext.js";

const BASE_URL = `http://localhost:9000`;

function App() {
  return (
    <CitiesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="product" element={<Product />} />
          <Route path="pricing" element={<Pricing />} />
          <Route index element={<HomePage />} />
          <Route path="*" element={<PageNotFound />} />
          <Route path="login" element={<Login />} />
          <Route path="app" element={<AppLayout />}>
            <Route index element={<CityList />} />
            <Route path="cities" element={<CityList />} />
            <Route path="cities/:id" element={<City />} />
            <Route path="countries" element={<CountriesList />} />
            <Route path="form" element={<Form />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CitiesProvider>
  );
}

export default App;

//createpages
//NPM I REACT-ROUTER-DOM@6
//<BrowserROUTER></BrowserRouter>
//<Routes></Routes>
//<ROute path="product" element={<Product />}
//<link to=''/>

//styleing
//createing file.module.css
//import style from nav
//classnem={style.nav}

//npm i json-server
//package.json
//"server":'json-server --watched data/cities.json --port 8000 -delay

//create route id:
//create route:
//path="cities/:id

//use params
//use searchparaams
//use form
//use navigate
//back page
// <Button
//type={"back"}
//onClick={(e) => {
//e.preventDefault();
//  navigate(-1);

//}}

//context
//
// <Link className={`${styles.cityItem} ${id===currentCity.id?styles['cityItem--active']:''}`} to={`${id}?lat=${position.lat}&lng=${position.lng} `}>


//router new
//const router= createBrowserROuter([
//{path:"/", element:<Mnue/>}
//])


///function App()
//{return<ROuterProvider router={router} />;}