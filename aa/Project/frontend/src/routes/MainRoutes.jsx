import { Routes,Route } from 'react-router-dom'
import Products from '../pages/Products'
import Login from '../pages/Login'
import Register from '../pages/Register'
import CreateProduct from '../pages/admin/CreateProduct'
import ProductDetails from '../pages/admin/ProductDetails'
import UserProfile from '../pages/user/UserProfile'
import Cart from '../pages/Cart'
import AuthWrapper from './AuthWrapper'

const MainRoutes = () => {


  return (
    <Routes>
        <Route path={'/'} element={  <Products/>} />
        <Route path={'/login'} element={<Login/>} /> 
        <Route path={'/register'} element={<Register/>} />   

        <Route path={'/admin/create-product'} element={ 
        
             <CreateProduct/>
          } />   
        <Route path={'/product/:id'} element={
         
          <ProductDetails/>
       
          } />   
        <Route path = {'/admin/user-profile'} element={
        
          <UserProfile/>
         
          } />
        <Route path = {'/cart'} element={
        
          <Cart/>
         
          } />
    </Routes>
  )
}

export default MainRoutes