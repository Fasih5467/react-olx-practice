import { useNavigate } from "react-router-dom";
import "./navbar.css";
import logo from "./images/logo.png";
import addCartIcon from '../detail_product/add-to-cart-icon.png';
import logoolx from "./images/logoolx1.png";
import { signOut, auth } from "../../config/firebase";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../../store/userSlice";


const Navbar = () => {
    const navigate = useNavigate();
    const reducerUser = useSelector(state => state.user);
    const dispatch = useDispatch();
    console.log(reducerUser.user)
    const logOut = () => {
        signOut(auth).then(() => {
            // Sign-out successful.
            navigate("./login")
        }).catch((error) => {
            // An error happened.
        });

        dispatch(removeUser());
    }




    return (
        <>
            <div className="header">

                <div className="top">
                    <img src={logo} width="40px" height="25px" />
                    <a href="#"><div className="icon1"></div>MOTORS</a>
                    <a href="#"><div className="icon2"></div>PROPERTIES</a>
                </div>
                <br />
                <div className="head">
                    <img src={logoolx} width="60px" height="45px" />
                    <form action="#" >
                        <input className="input1" list="browsers" name="browser" placeholder="Search city, area or locality" />
                        <datalist id="browsers">
                            <option value="Pakistan" />
                            <option value="UAE" />
                            <option value="USA" />
                            <option value="Bangladesh" />
                            <option value="India" />
                        </datalist>
                        <div className="lginput">
                            <input className='input2' type="search" placeholder="Find Cars, Mobile Phones and more" />
                            <input type="submit" className="searchicon" />
                        </div>
                        
                        <button className="button2" onClick={() => { navigate('/additem') }}>+ SELL</button>
                        <button className="button1" onClick={logOut}>LogOut</button>
                        <button className="button1" onClick={() => { navigate('/cartitem') }}><img style={{ width: '30px', height: '30px' }} src={addCartIcon} /></button>
                        
                    </form>
                </div>
            </div>
        </>
    )
};

export default Navbar;