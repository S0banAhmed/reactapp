import './App.css';
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from './layout/mainLayout'
import Categories from './components/Categories'
import CategoriesComponents from './components/CategoriesComponents'
import Home from './components/Home';
import CarDetails from './components/CarDetails';
import PostAdvertismentForm from './components/PostAdvertismentForm';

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
          <Route path='/PostAdvertismentForm' element={<PostAdvertismentForm />} ></Route>
      </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
