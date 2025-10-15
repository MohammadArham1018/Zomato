import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import UserRegister from './auth/UserRegister'
import UserLogin from './auth/UserLogin'
import PartnerRegister from './auth/PartnerRegister'
import PartnerLogin from './auth/PartnerLogin'
import Home from './general/Home'
import CreateFood from './food-partner/CreateFood'  
import Profile from './food-partner/Profile'
import Saved from './general/Saved'

const AppRoutes = () => {
  return (
    <Router>
        <Routes>
            <Route path='/user/register' element={<UserRegister/>} />
            <Route path='/user/login' element={<UserLogin/>} />
            <Route path='/food-partner/register' element={<PartnerRegister/>} />
            <Route path='/food-partner/login' element={<PartnerLogin/>} />
            <Route path='/' element={<Home/>} />
            <Route path='/create-food' element={<CreateFood/>} />
            <Route path='/saved' element={<Saved/>} />
            <Route path='/food-partner/:id' element={<Profile/>} />
            
        </Routes>
    </Router>
  )
}

export default AppRoutes