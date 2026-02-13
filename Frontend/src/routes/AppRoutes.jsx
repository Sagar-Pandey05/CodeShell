import React from 'react'
import {Route, Routes} from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'

import Home from '../pages/Home'
import Courses from '../pages/Courses'
import CourseDetails from '../pages/CourseDetails'
import Contact from '../pages/Contact'
import About from '../pages/About'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'
import OtpVerification from '../pages/OTPVerification'
import ResetPassword from '../pages/ResetPassword'
import ChangePasswordOtpVerification from '../pages/ChangePasswordOtpVerification'


const AppRoutes = () => {
  return (
    <Routes>

      <Route element={<MainLayout />}>
         <Route path='/' element={<Home />} />
         <Route path='/courses' element={<Courses />} />
         <Route path='/courses/:id' element={<CourseDetails />} />
         <Route path="/about" element={<About />} />
         <Route path='contact' element={<Contact />} />
      </Route>
      
      <Route element={<AuthLayout />}>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/verify-otp' element={<OtpVerification />} />
        <Route path='/otpverification' element={<ChangePasswordOtpVerification />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/dashboard' element={<h1>404 Not Found</h1>} />
      </Route>
    </Routes>
  )
}

export default AppRoutes