import { useSelector } from "react-redux";
import Navbar from "../navbar";
import Footer from "../footer";
import { useEffect, useState } from "react";
import "./cart.css"




const CartItem = () => {
    const [cartitem , setCartItem] = useState([])
    const cartitems = useSelector(state => state.cart.item);
   
    useEffect(function(){
        setCartItem(cartitems);
    })
    console.log(cartitems)


    return (
        <>

        



            <div style={{ display: 'flex' }}>
                <div style={{ position: 'fixed' }}>
                    <Navbar />
                </div>

                <div className="show-item-container">
                    {cartitem&& cartitem.map(function (item ){
                        return(
                            <div style={{width:'auto',height:'80px',padding:'10px'}}>
                        <img src={item.url} height="100%" width="100px"/>
                        <span>title:{item.title}</span>
                        <span>title:{item.title}</span>
                        <span>title:{item.title}</span>
                        <span>title:{item.title}</span> <span>title:{item.title}</span>
                        <hr />
                        </div>
                        )
                    })}
                </div>
            </div>
            <div>
                <Footer />
            </div>

        </>
    )
}

export default CartItem;