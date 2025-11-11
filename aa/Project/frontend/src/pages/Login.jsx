import React from 'react'
import {useForm} from 'react-hook-form'
import {Link, useNavigate} from 'react-router-dom'
import { asyncloginuser } from '../store/actions/userActions'
import { useDispatch } from 'react-redux'


const Login = () => {
  const {register,handleSubmit,reset} = useForm()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const LoginHandler = (user)=>{
   dispatch(asyncloginuser(user))
   navigate('/')
   reset()
   
  
  }
  return (
    <div className='flex justify-center items-center' >  
      <form onSubmit={handleSubmit(LoginHandler)} className='flex flex-col items-start mt-20 border-2 p-10 rounded-xl'  >
        
        <input type="email" {...register('email')} placeholder='Enter email' 
         className='outline-0 border-b text-2xl mt-2' />
        <input type='password' {...register('password')} placeholder='Enter password' 
         className='outline-0 border-b text-2xl mt-2' />
        <button className='text-xl  ml-4 bg-gray-400 px-4 py-1 rounded-xl hover:bg-gray-600 duration-500 mt-4'>Submit</button>
        <p>Don't have an Account? <Link className="text-red-500" to="/register" >Register</Link> </p>
      </form>
    </div>
  )
}

export default Login