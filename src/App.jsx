import { useState } from 'react'
import './App.css'
import UserContextProvider from './Context/UserContextProvider'
import Login from './components/login/Login'
import Profile from './components/profile/Profile'

function App() {
  

  return (
    <>
    <UserContextProvider>
     <h1>Context API LEarning</h1>
     <Login />
     <Profile />
     </UserContextProvider>

    </>
  )
}

export default App
