import React from 'react';
import './App.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './layout/mainLayout'
import Categories from './components/Categories'
import Home from './components/Home';
import CarDetails from './components/CarDetails';
import Login from './components/Login';
import Signup from './components/Signup';
import OTP from './components/OTP';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import UserProfile from './components/UserProfile';
import CarCategories from './components/carCategories';


function App() {


  return (
    <> 
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />} >
          <Route index element={<Home />} /> 
          <Route path='/Home' element={<Home />} ></Route>
          <Route path='/Categories' element={<Categories />} ></Route>
          <Route path='/CarDetails' element={<CarDetails />} ></Route>
          <Route path='/Login' element={<Login />} ></Route>
          <Route path='/Signup' element={<Signup />} ></Route>
          <Route path='/OTP' element={<OTP />} ></Route>
          <Route path='/AboutUs' element={<AboutUs />} ></Route>
          <Route path='/ContactUs' element={<ContactUs />} ></Route>
          <Route path='/UserProfile' element={<UserProfile />} ></Route> 
          <Route path='/carCategories' element={<CarCategories />} ></Route> 

        </Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;

