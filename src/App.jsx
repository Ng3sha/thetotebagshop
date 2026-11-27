import { Routes, Route } from 'react-router';
import './App.css'
import { AuthProvider } from "./context/Authcontext";

import Shop from './pages/Shop';
import Cart from './pages/Cart'
import Login from './pages/Login';
import Register from './pages/Register';



function App() {

  return (
    <AuthProvider>
      <div className='App'>
        <div className='content'>
          <Routes>
            <Route path="/" element={<Shop />}> </Route>
            <Route path="/shop" element={<Cart />}></Route>
            <Route path='/Login' element={<Login />}></Route>
            <Route path='/Register' element={<Register />}></Route>
          </Routes>
        </div>
      </div>
    </AuthProvider>
  )
}

export default App
