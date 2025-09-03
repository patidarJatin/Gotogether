import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../components/Home'
import Signup from '../components/login_sign/Signup'
import Login from '../components/login_sign/Login'
import ForgetPassword from '../components/login_sign/ForgetPassword'
import OtpVerify from '../components/login_sign/OtpVerify'
import UpdatePassword from '../components/login_sign/UpdatePassword'
import Profile from '../components/Profile'
import Rides from '../components/Rides'

const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/rides' element={<Rides/>}/>
        <Route path='/users/register' element={<Signup/>}/>
        <Route path='/users/login' element={<Login/>}/>
        <Route path='/forgetPassword' element={<ForgetPassword/>}/>
        <Route path='/otpverify' element={<OtpVerify/>}/>
        <Route path='/resetpassword' element={<UpdatePassword/>}/>
        <Route path='/profile' element={<Profile/>}/>

      </Routes>
    </div>
  )
}

export default Routing
