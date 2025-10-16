import React from 'react'
import Login from '../components/Login'
import "./SignUpPage.css"
import { auth,signInWithEmailAndPassword } from '../config/firebase'

function Loginpage() {
  const  loginUser =(values)=>{
    signInWithEmailAndPassword(auth, values.email, values.password)
    .then((userCredential) => {
      const user = userCredential.user;
      console.log(user);
    })
    .catch((error) => {
  console.log(error);
    });
  }
    return (
        <div className='main'>
        <h1 className='heading'>Login</h1>
        <Login loginUser={loginUser}/>

    </div>
  )
}

export default Loginpage