import "./index.css"
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';


function App(){
      var [users,setusers] = useState([
        {
            username:"vishnu",
            password:"1234" 
        },
    ])


  return(
    <>
    <BrowserRouter>
    

      <Routes>
        <Route path='/' element={<Login users={users} setusers={setusers} />}></Route>
        <Route path='/signup' element={<Signup users={users} setusers={setusers} />}></Route>
        <Route path='/landing'element={<Landing/>}></Route>
      </Routes>

    </BrowserRouter>

  </>
  )
}

export default App

