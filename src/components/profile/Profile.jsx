import React,{useContext} from 'react'
import userContext from '../../Context/userContext'

const Profile = () => {
    const {user}=useContext(userContext)
  if(!user) return <h1>please login first</h1>
  return <div>wlcome {user.userName}</div>
}

export default Profile