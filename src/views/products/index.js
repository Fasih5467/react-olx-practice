import { useEffect, useState } from 'react';
import {  useNavigate } from 'react-router-dom';
import { getData } from '../../config/firebase';
import image from '../image/image.png'
import select_image from '../image/selectimage.png'
import './index.css'
import { collection, getDocs , query, where,db } from '../../config/firebase'


function Show_Products() {

    const [hearticon , setHeartIcon ] = useState(false)
    const [products, setProducts] = useState([]);
    const [postId, setPostId] = useState([]);
    const navigate = useNavigate();

    useEffect(function () {
        getProduct()
    }, [])

    async function getProduct() {

            try {
                const product_items = await getData();
                setProducts(product_items.products);
                setPostId(product_items.postId);

                console.log(products)
                
            } catch (error) {
                alert(error.massage)
            }

            console.log(products)
             

        // fetch('https://dummyjson.com/products')
        //     .then(res => res.json())
        //     .then(data => {
        //         setProducts(data.products)
        //     });
      
    //     let array =[];
    //     const querySnapshot = await getDocs(collection(db, "post"));
    //     querySnapshot.forEach((doc) => {
    //       // doc.data() is never undefined for query doc snapshots
    //       console.log(doc.id, " => ", doc.data().upost);
    //       let post = doc.data().upost;
    //       array.push(post)
    // })

};






    return (
        <>
      
            <div className='container-products'>
    
                {products.map(function (item ,index) {
                    return (
                        <div className="card" onClick={()=>{navigate(`single_product/${postId[index]}`)}}>
                            <div className='images'>
                                <img src={item.url} width='100%' height='100%' />
                                
                            </div>
                            <div className='text'>
                                <h3>Rs : {item.amount} </h3>
                                <p>{item.title} </p>
                                <p>{item.description}<br /><br/>
                                    <span>1 week ago</span></p>
                            </div>
                        </div>
                    )


                })}



            </div>
        </>
    )

}
export default Show_Products;