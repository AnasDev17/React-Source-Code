import React from 'react'
import{auth,signOut } from "../config/firebase"
function ProfilePage() {
   function userLogout(){   
        signOut(auth).then(() => {
            console.log("Sign-out successful.")
          }).catch((error) => {
            console.log(error);
          });
   }
  return (
    <div>
        <h1 className='pro'>Profile</h1>
        <button onClick={userLogout}>LogOut</button>
    </div>
  )
}

export default ProfilePage