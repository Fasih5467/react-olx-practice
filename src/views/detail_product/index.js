import { useState, useEffect } from "react";
import Navbar from "../navbar";
import Footer from "../footer"
import { useParams, useNavigate } from "react-router-dom";
import './index.css';
import image from '../image/image.png';
import select_image from '../image/selectimage.png';
import { getSingleData, onAuthStateChanged, auth, add_Item } from '../../config/firebase';
import chatIcon from './chat-icon.png';
import addCartIcon from './add-to-cart-icon.png';
import { useSelector, useDispatch } from "react-redux";
import { updataItem } from "../../store/cartSlice";

import MapBox from "../map";

function Single_Product() {
    const { adId } = useParams();
    const [hearticon, setHeartIcon] = useState(false)
    const [singleproduct, setSingleProduct] = useState([]);
 


    const dispatch = useDispatch();

    const navigate = useNavigate();


 

    

    useEffect(function () {
        getItemData();
        onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, see docs for a list of available properties
                // https://firebase.google.com/docs/reference/js/auth.user


                // ...
            } else {
                // User is signed out
                // ...
                navigate('/login')
            }
        });
    }, [])

    async function getItemData() {
        
        const singleData = await getSingleData(adId)
        try{
            setSingleProduct(singleData);
          
        } catch (error) {
            console.log(error.massage)
        }

    };

    

   
    let Item = useSelector(state => state.cart.item);
    
    function addValue() {
       
        
    let AddItem = [...Item];

      console.log(AddItem)
      console.log(singleproduct)

        AddItem.push(singleproduct);

        console.log(AddItem)

        dispatch(updataItem(AddItem));

        alert("add to cart!")
    }



    return (
        <>
            <div style={{ display: 'flex' }}>
                <div style={{ position: 'fixed' }}>
                    <Navbar />
                </div>
            
                 <button className='btn-detail' onClick={() => { navigate('/') }}>Home</button>
                <div className='container-single-product'>
                    <div style={{ width: '1200px' }}>
 
                        <div className='single-image'>
                            <img src={singleproduct.url} width='100%' height='100%' />
                        </div>

                        <div className="right-box">
                            <h1>PROFILE</h1>
                            <button className="btn-chat"><img className="icons" src={chatIcon} />Chat</button>
                            <button className="btn-chat" onClick={addValue}     ><img className="icons" src={addCartIcon} />Add To Cart</button>
                        </div> 


                    </div> 
                    
                

      <div className='single-text'>
                        <h1 style={{ fontSize: '30px' }}>Rs : {singleproduct.amount}
                            <span>
                                <img src={hearticon ? select_image : image} onClick={() => { setHeartIcon(!hearticon) }} style={{ marginLeft: '95%' }} width={'30px'} height={'30px'} />
                            </span>
                        </h1>
                        <h3>{singleproduct.title}</h3>

                    </div> 


                      <div className='single-text'>
                        <h1>Detail</h1>
                        <span>Brand
                            <h4 style={{ display: "inline-block", marginLeft: "150px" }}>{singleproduct.title}</h4>
                        </span>
                        <span style={{ marginLeft: "100px" }}>Price
                            <h4 style={{ display: "inline-block", marginLeft: "150px" }}>{singleproduct.amount}</h4>
                        </span>
                        <br />
                        <span>Condition
                            <h4 style={{ display: "inline-block", marginLeft: "150px" }}>New</h4>
                        </span>

                    </div>


                </div> 
             </div> 
            {/* <div style={{width:'100%',height:'300px'}}>
                       <MapBox /> 
            </div> */}
           
            <div>
                <Footer />
            </div>

        </>
    )
}

export default Single_Product;