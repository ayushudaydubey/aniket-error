import axios from '../../api/axiosconfig'
import {loaduser, removeuser} from '../reducers/userSlice'



export const asynccurrentuser = () => async (dispatch, getState) =>{
   try{
    
     const user = JSON.parse(localStorage.getItem('users'));
    
     if (user)  dispatch(loaduser(user));
     else console.log('user not logged in')
   } catch(err){
    console.log(err)
   }
}
export const asynclogoutuser = () => async (dispatch, getState) =>{
   try{
     
      localStorage.removeItem('users')
      dispatch(removeuser())
   } catch(err){
    console.log(err)
   }
}
export const asyncloginuser = (user) => async (dispatch, getState) =>{
   try{
     const {data} = await axios.get(`/users?email=${user.email}&password=${user.password}`)
      localStorage.setItem('users',JSON.stringify(data[0]))
      dispatch(loaduser(data[0]))
   } catch(err){
    console.log(err)
   }
}

export const asyncregisteruser = (user) => async(dispatch, getState) =>{
    try{
      const res = await axios.post('/users', user)
    } catch(err){
        console.log(err)
    }
}


export const asyncupdateuser = (user,id) => async(dispatch,getState)=>{
   try{
      let {data} = await axios.patch('/users/' +id , user)
        localStorage.setItem('users',JSON.stringify(data))
        dispatch(loaduser(data))  
   }catch(err){
      console.log(err)
   }
}
export const asyncdeleteuser = (id) => async(dispatch,getState)=>{
   try{
       await axios.delete('/users/' +id)
       dispatch(asynclogoutuser())
   }catch(err){
      console.log(err)
   }
}