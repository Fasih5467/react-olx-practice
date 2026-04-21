import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { signIn } from "../../config/firebase";


const Login = () => {

  const [email, SetEmail] = useState()
  const [password, setPassword] = useState()

  async function login(e) {
        e.preventDefault();
      const userIn = await signIn({ email: email, password: password })
      try {
        alert('successfull')
        navigate('/')
      }
      catch (error) {
        alert(e.massage)
      }
  }

  const handleChangeEmail = (event) => {
    SetEmail(event.target.value)
  }
  const handleChangePassword = (event) => {
    setPassword(event.target.value)
  }


  const navigate = useNavigate();
  return (
    <>
      <div className="container">
        <h1>LOGIN</h1>
        <form>

          <input type="text" className='input-log' onChange={handleChangeEmail} placeholder="Type your username" /><br /><br />
          <input type="password" className='input-log' onChange={handleChangePassword} placeholder="Type your password" /><br /><br />
          <span onClick={() => { navigate("/forgot") }}  style={{textAlign:'right'}} >Forgot password?</span><br />
          <button onClick={login} className='btn-log'>LOG IN</button><br /><br />
          <p>Don't you have an account.
          <span onClick={() => { navigate("/signup") }}  >Click here.</span>
          </p>
        </form>
      </div>
    </>
  )
}

export default Login;