import { useState } from "react";
import "./signup.css"
import { useNavigate } from "react-router-dom";
import { signUp } from "../../config/firebase";

const Signup = () => {
  const navigate = useNavigate();
  const [email, SetEmail] = useState()

  const [password, setPassword] = useState()

  async function register(e) {
    e.preventDefault();
    const signup = await signUp({ email: email, password: password })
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





  return (
    <>
      <div className="container-signup">
        <h1>SIGN UP</h1>
        <form>
          <input type="text" className='input-sign' placeholder="Type your username" /><br /><br />
          <input type="text" className='input-sign' onChange={handleChangeEmail} placeholder="Type your email" /><br /><br />
          <input type="password" className='input-sign' onChange={handleChangePassword} placeholder="Create Password" /><br /><br />
          <input type="password" className='input-sign' placeholder="Check Password" /><br /><br />
          <button onClick={register} className="btn-sign">SIGN UP</button><br /><br />
          <p>Already have an account?
          <span onClick={() => { navigate("/login") }}  >Click here.</span>
          </p>
        </form>
      </div>
    </>
  )
}

export default Signup;