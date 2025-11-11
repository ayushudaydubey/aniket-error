import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>

      <BrowserRouter>
    <App />
    < ToastContainer/>
    </BrowserRouter>
  </Provider>
 
  
)


// Redux steps-

// 1- Firstly, we create Store.jsx
// 2- Then, we wrap the main with Provider.
// 3- then, we create slice 
// 4- after that, we add the slice to the store
// 5- then, we create userAction.jsx and get data in it from database through api call
// 6- then with the help of reducer in slice, we pass the data to store
// 7- finally, we use useSelector in component to get the data from store.