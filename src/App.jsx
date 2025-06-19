import './App.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './layout/mainLayout'
import Categories from './components/Categories'
import CategoriesComponents from './components/CategoriesComponents'
import Home from './components/Home';
import CarDetails from './components/CarDetails';
import Login from './components/Login';
import Signup from './components/Signup';
import OTP from './components/OTP';

function App() {

  return (
    <> 
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainLayout />} >
          <Route index element={<Home />} /> 
          <Route path='/Home' element={<Home />} ></Route>
        </Route>
          <Route path='/Categories' element={<Categories />} ></Route>
          <Route path='/CategoriesComponents' element={<CategoriesComponents />} ></Route>
          <Route path='/CarDetails' element={<CarDetails />} ></Route>
          <Route path='/Login' element={<Login />} ></Route>
          <Route path='/Signup' element={<Signup />} ></Route>
          <Route path='/OTP' element={<OTP />} ></Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
