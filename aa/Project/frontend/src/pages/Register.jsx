
import {useForm} from 'react-hook-form'
import {nanoid} from 'nanoid'
import {Link} from 'react-router-dom'
import {useDispatch} from 'react-redux'
import { asyncregisteruser } from  '../store/actions/userActions'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'


const Register = () => {
  const {register,handleSubmit,reset} = useForm()
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const RegisterHandler = (user)=>{
    user.id = nanoid();
    user.isAdmin = false;
    user.cart = []
    dispatch(asyncregisteruser(user))
    reset()
    toast.success('Registered Successfully')
    navigate('/login')
  }
  return (
    <div className='flex justify-center items-center' >  
      <form onSubmit={handleSubmit(RegisterHandler)} className='flex flex-col items-start mt-20 border-2 p-10 rounded-xl'  >
        <input type="text" {...register('name')} placeholder='Enter name' 
         className='outline-0 border-b text-2xl mt-2'/>
        <input type="email" {...register('email')} placeholder='Enter email' 
         className='outline-0 border-b text-2xl mt-2' />
        <input type='password' {...register('password')} placeholder='Enter password' 
         className='outline-0 border-b text-2xl mt-2' />
        <button className='text-xl  ml-4 bg-gray-400 px-4 py-1 rounded-xl hover:bg-gray-600 duration-500 mt-4'>Submit</button>
        <p>Already have an Account? <Link className="text-red-500" to="/login" >Login</Link> </p>
      </form>
    </div>
  )
}

export default Register 