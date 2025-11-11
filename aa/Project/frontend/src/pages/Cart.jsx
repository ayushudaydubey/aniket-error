import { useDispatch,useSelector } from "react-redux"
import { asyncupdateuser } from "../store/actions/userActions"
import { useEffect , useState } from "react"

const Cart = () => {

 const dispatch = useDispatch()

 const products = useSelector((state)=>state.productReducer.products)
 // const users = useSelector((state)=>state.userReducer.users)
  const [users,setusers] = useState(JSON.parse(localStorage.getItem('users')))


 const IncreaseQuantityHandler = (index,c) =>{
    const updatedUser = {
        ...users,
        cart: users.cart.map((item,i)=>
            //  console.log(item)
             
               index == i
            ? {...item,quantity:item.quantity+1} : item
        )
               
    }
    setusers(updatedUser)
   localStorage.setItem('users',JSON.stringify(updatedUser))

    dispatch(asyncupdateuser(updatedUser,updatedUser.id))   
   
  
 }

//  const DecreaseQuantityHandler = (index,c) =>{
//      const updatedUser = {
//         ...users,
//         cart: users?.cart.map((item,i)=>{
           
            
//             index === i && item.quantity > 0 ?  {...item,quantity:item.quantity-1} : item
//         })
//      }
//   console.log(updatedUser)
//      setusers(updatedUser)

//     //  localStorage.setItem('users',JSON.stringify(updatedUser))
//     //  dispatch(asyncupdateuser(updatedUser,updatedUser.id))
//  }


//  const DecreaseQuantityHandler = (index,product) =>{
//     const copyuser = structuredClone(users.data)
//     if(copyuser.cart[index].quantity > 0){
//         copyuser.cart[index] ={
//          ...copyuser.cart[index],
//          quantity: copyuser.cart[index].quantity - 1
//         }
//     } else{
//         copyuser.cart[index] = []
//     }

//     dispatch(asyncupdateuser(copyuser,copyuser.id))
//  }
 
 let cartItem =  users?.cart?.map((c,index)=>{

    return (
        <li className="flex items-center justify-between px-20 mt-10 bg-gray-700 text-white p-2 rounded-xl"  key={c?.product?.id}>
            <img className="w-[10vw]" src={c?.product?.image} alt="" />
            <span className="text-2xl" >{c?.product?.title} </span>
            <span className="text-3xl text-green-600">{c?.product?.price}</span>

            <p className="flex items-center gap-x-3">
                <button onClick={()=>DecreaseQuantityHandler(index,c)} className="text-3xl">-</button>
                <span className="text-2xl bg-gray-800 text-white px-2 rounded-2xl">{c?.quantity}</span>
                <button  onClick={()=>IncreaseQuantityHandler(index,c)} className="text-2xl">+</button>
            </p>
        </li>
    )
  })

  return (
    <div>{cartItem}</div>
  )
}

export default Cart