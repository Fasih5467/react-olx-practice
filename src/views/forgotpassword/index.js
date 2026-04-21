import "../login/login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { forgot } from "../../config/firebase";


const Forgot = () => {

  const [email, SetEmail] = useState()



  const handleChangeEmail = (event) => {
    SetEmail(event.target.value)
  }
  const forgotpassword = async ()=>{
    await forgot(email)
    alert("successfuly")
      }
  
  


  const navigate = useNavigate();
  return (
    <>
      <div className="container">
        <h1>Forgot your password</h1>
        <p>Please enter the email address you'd like your password reset information send to </p>
        <form>

          <input type="email" className='input-log' onChange={handleChangeEmail} placeholder="Enter your email" /><br /><br />
      
          <button onClick={forgotpassword} className='btn-log'>REQUEST RESET LINK</button><br /><br />
          <p>Back to login? 
          <span onClick={() => { navigate("/login") }}  >Click here.</span>
          </p>
        </form>
      </div>
    </>
  )
}

export default Forgot;

// export default function Forgot (){
//     return(
//         <h1>Forgot password</h1>
//     )

// }