import Navbar from '../navbar';
import Footer from '../footer';
import Show_Products from '../products';
import { onAuthStateChanged ,auth } from '../../config/firebase';
import {  useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../../store/userSlice';


const DashBoard = () => {

    const dispatch = useDispatch();
    const [userInfo ,setUserInfo ] = useState([])
    useEffect(function () {
        userData();
    }, [])
    
    const navigate = useNavigate()
    function userData(){
        onAuthStateChanged(auth, (user) => {
            if (user) {
              // User is signed in, see docs for a list of available properties
              // https://firebase.google.com/docs/reference/js/auth.user
             
              setUserInfo( user)
              dispatch(addUser(user.email));
              // ...
            } else {
              // User is signed out
              // ...
              navigate('/login')
            }
          });

    }
   
    
     
      
    return (
        <>  
            <div style={{ display: 'flex' }}>
                <div style={{ position: 'fixed' }}>
                    <Navbar />
                </div>
                {/* <button onClick={logOut}>Log out</button> */}
            
                <Show_Products />

                </div>
                <div>
                    <Footer />
                </div>
            </>
            )
}

export default DashBoard;