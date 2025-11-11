import React from 'react'
import { useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'





const Navbar = () => {
 
  const user = useSelector((state)=>state.userReducer.users)
 

 

  return (
     <div className=' flex justify-center gap-x-10 items-center text-4xl'>
    <NavLink to={'/'} >Home</NavLink>

    {user ? (
      <>
      {user && user?.isAdmin &&  <NavLink to= {'/admin/create-product'}>Create Product</NavLink> }
    
     <NavLink to= {'/admin/user-profile'}>Settings</NavLink>
     <NavLink to={'/cart'} >Cart</NavLink>
   
      </>
    ):(
    <>
    <NavLink to={'/login'} >Login</NavLink>
    </> )
  }    
    
     </div>
  )
}

export default Navbar