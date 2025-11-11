import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { asyncupdateuser } from '../store/actions/userActions'
import {toast} from 'react-toastify'
import axios from '../api/axiosconfig'
import InfiniteScroll from 'react-infinite-scroll-component'

const Products = () => {
  
  const dispatch = useDispatch()
  const users = useSelector((state)=>state.userReducer.users)

  const [products,setproducts] = useState([])
  const [hasMore,sethasMore]  = useState([])

  const fetchProducts =async () =>{
    const {data} = await axios.get(`/products?_start=${products.length}&_limit=6`)
    
    if(data.length == 0){
      sethasMore(false)
    } else{
        sethasMore(true)
      setproducts([...products,...data])
      
    }

  }

  useEffect(()=>{
    fetchProducts()
  },[])
  
const CartHandler = (product) => {
  const copyuser = structuredClone(users)

  if (copyuser) {

    const productIndex = copyuser?.cart?.findIndex(c => c?.product?.id == product.id);

    if (productIndex === -1) {

      copyuser?.cart?.unshift({
        product: { ...product },
        quantity: 1
      })
      toast.success('Product added to cart')
    } else {

      copyuser.cart[productIndex].quantity += 1
      toast.success('Product quantity increased')
    }

    dispatch(asyncupdateuser(copyuser, copyuser.id));
  }
}




  const renderProducts = products.map((product)=>{
  
    return (

    <div  className='w-1/4 h-fit border-2 px-4 py-2 rounded-xl mt-20  ' key={product.id} >
     <img src={product.image} className='w-30' /> 
    <h1>{product.title}</h1>
    <h1 className='text-sm' >{product.description.slice(0,40)}...{""} <Link to={`/product/${product.id}`} className='text-blue-400' >more</Link></h1>
     <button onClick={()=> CartHandler(product)}  className='bg-yellow-500 px-2 py-1 rounded-md'>Add to Cart</button>

    </div> 
    )
      
  })

  return  products.length > 0 ?  ( <InfiniteScroll
      dataLength={products.length}
      next={fetchProducts}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
      endMessage={
        <p style={{ textAlign: 'center' }}>
        <b>Yay! You have seen it all</b>
        </p> }
    >
    <div className='flex flex-wrap gap-1 items-center justify-between '>{renderProducts}</div>
    </InfiniteScroll> ) :  "Loading..." 
}

export default Products