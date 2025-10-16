import React from 'react'
import SignUp from '../components/SignUp'
import "./SignUpPage.css"
import {createUserWithEmailAndPassword,auth} from "../config/firebase"
function SignUpPage() {
    const registerUser = (values)=>{
        console.log(values)
        createUserWithEmailAndPassword(auth, values.email, values.password)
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
            <h1 className='heading'>SignUp</h1>
        <SignUp registerUser={registerUser}/>
    </div>
  )
}

export default SignUpPage