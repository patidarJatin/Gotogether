import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../components/pages/Home'
import Signup from '../components/login_sign/Signup'
import Login from '../components/login_sign/Login'
import ForgetPassword from '../components/login_sign/ForgetPassword'
import OtpVerify from '../components/login_sign/OtpVerify'
import UpdatePassword from '../components/login_sign/UpdatePassword'
import Profile from '../components/pages/Profile'
import Rides from '../components/pages/Rides'
import UserProtectWrapper from '../components/login_sign/UserProtectWrapper'
import UserLogout from '../components/login_sign/UserLogout'
import CaptainLogin from '../components/login_sign/CaptainLogin'
import CaptainSignin from '../components/login_sign/CaptainSignin'
import About from '../components/pages/About'

const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/rides' element={<UserProtectWrapper><Rides/></UserProtectWrapper>}/>
        <Route path='/About' element={<About/>}/>

        <Route path='/users/register' element={<Signup/>}/>
        <Route path='/users/login' element={<Login/>}/>
        <Route path='/users/logout' element={<UserProtectWrapper><UserLogout/></UserProtectWrapper>}/>
        <Route path='/users/forgetPassword' element={<ForgetPassword/>}/>
        <Route path='/users/otpverify' element={<OtpVerify/>}/>
        <Route path='/users/resetpassword' element={<UpdatePassword/>}/>
        <Route path='/users/profile' element={<Profile/>}/>

        <Route path='/captains/login' element={<CaptainLogin/>}/>
        <Route path='/captains/signin' element={<CaptainSignin/>}/>

      </Routes>
    </div>
  )
}

export default Routing
