import axios from '../../api/axiosconfig'
import { loadproduct } from '../reducers/productSlice';

export const asyncloadproduct = () => async(dispatch,getState) =>{
   try{
      const {data} = await axios.get('/products');
      dispatch(loadproduct(data)) 
   } catch(err){
    console.log(err)
   }
}
export const asynccreateproduct = (product) => async(dispatch,getState) =>{
   try{
      await axios.post('/products', product)
       dispatch(asyncloadproduct())
     
   } catch(err){
    console.log(err)
   }
}

export const asyncupdateproduct = (product,id) => async(dispatch,getState) =>{
   try{
      await axios.patch('/products/'+ id , product)
       dispatch(asyncloadproduct())
     
   } catch(err){
    console.log(err)
   }
}
export const asyncdeleteproduct = (id) => async(dispatch,getState) =>{
   try{
      await axios.delete("/products/" + id )
       dispatch(asyncloadproduct())
     
   } catch(err){
    console.log(err)
   }
}