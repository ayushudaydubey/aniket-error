import React from 'react'
import { useForm} from 'react-hook-form'
import { nanoid } from 'nanoid'
import { asynccreateproduct } from '../../store/actions/productActions'
import { useDispatch} from 'react-redux'
import { useNavigate } from 'react-router-dom'

const CreateProduct = () => {
    const {register,handleSubmit,reset} = useForm()
    const dispatch = useDispatch()
    const navigate = useNavigate()
  
    const CreateProductHandler = (product) =>{
      product.id = nanoid()
      dispatch(asynccreateproduct(product))
      reset()
      navigate('/products')
    }

  return (
    <div className='flex justify-center items-center' >  
      <form onSubmit={handleSubmit(CreateProductHandler)} className='flex flex-col items-start mt-20 border-2 p-10 rounded-xl'  >
        <input type="text" {...register('title')} placeholder=' Product Name' 
         className='outline-0 border-b text-2xl mt-2'/>
        <input type="number" {...register('price')} placeholder='Product Price' 
         className='outline-0 border-b text-2xl mt-2' />
        <textarea type='text' {...register('description')} placeholder='Product Description' 
         className='outline-0 border-b text-2xl mt-2'></textarea>
        <input type='url' {...register('image')} placeholder='Product image' 
         className='outline-0 border-b text-2xl mt-2' />
        <input type='text' {...register('category')} placeholder='Category' 
         className='outline-0 border-b text-2xl mt-2' />
        <button type='submit' className='text-xl  ml-4 bg-gray-400 px-4 py-1 rounded-xl hover:bg-gray-600 duration-500 mt-4'>Create Product</button>
      </form>
    </div>
  )
}

export default CreateProduct