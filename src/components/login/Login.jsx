import React,{useState, useContext} from 'react'
import userContext from '../../Context/userContext';

const Login = () => {
    const [userName, setUserName]=useState('');
    const [password, setPassword]=useState('')
    const {setUser}=useContext(userContext);
    const handleSubmit=(e)=>{
        e.preventDefault();
        setUser({userName,password})
    }
  return (
    <div>
        <h2>Login</h2>
        <input
        value={userName}
        onChange={(e)=>setUserName(e.target.value)}
         type="text" name="username" id="username" placeholder='enter you name' />
        <input
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
         type="text" name="username" id="username" placeholder='enter you name' />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login