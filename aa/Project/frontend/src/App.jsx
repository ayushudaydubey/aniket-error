
import MainRoutes from './routes/MainRoutes';
import Navbar from './components/Navbar';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { asynccurrentuser } from './store/actions/userActions';
import { asyncloadproduct } from './store/actions/productActions';


const App = () => {
  const dispatch = useDispatch();
  useEffect(()=>{
    dispatch(asynccurrentuser())
    dispatch(asyncloadproduct())
  },[])
  
  return (
    <div className=' w-screen h-screen p-10 ' >
      <Navbar/>
      <MainRoutes/>
    </div>
  )
}

export default App