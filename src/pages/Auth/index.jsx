import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import NoPagesFound from '@/components/NoPagesFound'

const Auth = () => {
  return (
    <Routes>
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route path='*' element={<NoPagesFound/>}/>
    </Routes>
  )
}

export default Auth