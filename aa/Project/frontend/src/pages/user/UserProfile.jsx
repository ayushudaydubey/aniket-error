import {useForm} from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import {useNavigate} from 'react-router-dom'
 import { asyncupdateuser , asyncdeleteuser ,asynclogoutuser} from '../../store/actions/userActions'


const UserProfile = () => {

    const users = useSelector((state)=> state.userReducer.users)
    const dispatch = useDispatch()
    const navigate = useNavigate()
   
   

    const {register,handleSubmit,reset} = useForm()


    useEffect(()=>{
      if(users){
        reset({
          name:users.name,
          password:users.password,
          email:users.email
        })
      } 
    },[users,reset])

 const UpdateUserHandler = ( user) =>{
  dispatch(asyncupdateuser(user,users.id))
 }

 const DeleteHandler = () =>{
  dispatch(asyncdeleteuser(users.id))
  navigate('/login')

 }


 const LogoutHandler = () =>{
  dispatch(asynclogoutuser())
  navigate('/login')
 }

  return (
    <div className='flex justify-center items-center' >  
      <form onSubmit={handleSubmit(UpdateUserHandler)}  className='flex flex-col items-start mt-20 border-2 p-10 rounded-xl'  >
        <input type="text" {...register('name')}   
         className='outline-0 border-b text-2xl mt-2'/>
        <input type="email" {...register('email')}     
         className='outline-0 border-b text-2xl mt-2' />
        <input type='password' {...register('password')}  
         className='outline-0 border-b text-2xl mt-2' />
        <button type='submit' className='text-xl  ml-4 bg-green-400 px-4 py-1 rounded-xl   duration-500 mt-4'>Update User</button>
        <button onClick={DeleteHandler} type="button" className='text-xl  ml-4 bg-red-400 px-4 py-1 rounded-xl  duration-500 mt-4'>Delete User</button>
        <button onClick={LogoutHandler} type="button" className='text-xl  ml-4 bg-red-400 px-4 py-1 rounded-xl  duration-500 mt-4'>Logout User</button>
      </form>
    </div>
  )
}

export default UserProfile