// react function components = rfce


import react , {useState, useContext} from 'react'
import UserContext from '../context/UserContext'

function Login() {

    const [username , setusername] = useState("")
    const [password, setpassword] = useState("")
    
    const {setUser} = useContext(UserContext)


    const handleSubmit = (e) =>{
        e.preventDefault()
        setUser({username, password})

    }

  return (
    <div>
        <h2>Login</h2>
        <input
         type="text" 
         placeholder='username'
         value={username}
         onChange={(e) => setusername(e.target.value)}
        />
        {"  "}
        <input 
        type='password'
        placeholder='password'
        value={password}
        onChange={(e) =>{setpassword(e.target.value)}}
        />

        <button onClick={handleSubmit}> submit</button>


    </div>
  )
}

export default Login 