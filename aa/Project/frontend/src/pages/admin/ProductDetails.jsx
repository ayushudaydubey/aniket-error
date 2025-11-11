import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {useForm} from 'react-hook-form'
import { asyncdeleteproduct, asyncupdateproduct } from '../../store/actions/productActions'


const ProductDetails = () => {

  const {id} = useParams()
  const {
    productReducer:{products},
    userReducer:{users}
  } = useSelector((state)=> state);
  const product = products?.find((product) => product.id == id)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {register,handleSubmit,reset} = useForm({
    defaultValues:{
      image: product?.image,
      title: product?.title,
      description: product?.description,
      category: product?.category,
      price: product?.price

    }
  })

  const UpdateProductHandler = (product,id)=>{
    dispatch(asyncupdateproduct(product,id))
  }

  const DeleteProductHandler = () =>{
    dispatch(asyncdeleteproduct(id))
    navigate('/products')
  }
  
  return product? (
    <div className='mt-20' >
      <div className='flex ' >
        <div className='w-1/2' >
          <img className='w-2/3' src={product.image} alt="" />
        </div>
        <div className='w-1/2 mt-5 flex flex-col items-start gap-y-2 p-10' >
         <h1 className='text-2xl' >{product.title}</h1>
         <h1 className='text-xl text-green-400' > ${product.price}</h1>
         <h2 className='text-xl' >{product.description}</h2>
         <h2>{product.category}</h2>
         <button>Add to Cart</button>

        </div>
      </div>

   
    
      <div className='mt-5 p-10' >
         {users && users?.isAdmin && <form onSubmit={handleSubmit(UpdateProductHandler)} className='flex flex-col items-start mt-20 border-2 p-10 rounded-xl'  >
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
       <div>
         <button type='submit' className='text-xl  ml-4 bg-gray-400 px-4 py-1 rounded-xl hover:bg-gray-600 duration-500 mt-4'>Update Product</button>
        <button  onClick={DeleteProductHandler}  type="button" className='text-xl  ml-4 bg-gray-400 px-4 py-1 rounded-xl hover:bg-gray-600 duration-500 mt-4' >Delete Product</button>
       </div>
        </form> }

         
      </div>
    </div>
  ) : 'loading...'
}

export default ProductDetails