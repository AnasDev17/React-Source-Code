import React, { useState } from 'react'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Product from '../pages/Product'
import SignUp from '../pages/SignUpPage'
import Login from '../pages/Loginpage'
import { Route, Routes } from 'react-router-dom'
import {auth,onAuthStateChanged } from "../config/firebase"
import ProfilePage from '../pages/ProfilePage'

function Router() {
  const [IsUser, setIsUser] = useState(false)
  onAuthStateChanged(auth, (user) => {
    if (user) {
      const uid = user.uid;
      console.log( uid + " Logined");
      setIsUser(true)
    } else {
      console.log("Not Logined")
      setIsUser(false)
    }});
  return (
    <>
<Routes>
      <Route path='/' element={<h1 className='ab'>This Home Page</h1>} />
      <Route path='/about' element={<About />} />
      <Route path='/product' element={<Product />} />
      <Route path='/contact' element={<Contact/>} />
  <Route path='/signup' element={IsUser ? <ProfilePage/> : <SignUp/>} />
      <Route path='/login' element={IsUser ? <ProfilePage/> :<Login/>} />
     </Routes>
    </>
)
}

export default Router