import { useNavigate } from "react-router-dom";
import "./add_item.css";
import { useEffect, useState } from "react";
import { add_Item } from "../../config/firebase";

const SellItem =()=>{
    
    const [title ,setTitle] = useState()
    const [amount ,setAmount] = useState()
    const [description ,setDescription] = useState()
    const [imagefile ,setImageFile] = useState(null)

    const submit =(e)=>{
        e.preventDefault()
    

        console.log(imagefile)
          
        add_Item({title:title,amount:amount,description:description,imagefile:imagefile})
    }

    const handleFile = (e) =>{
        setImageFile([e.target.files])
    }
   
  

  

   
   
    const navigate = useNavigate()
    return(
        <>
        <button onClick={()=>{navigate(-1)}}>Back</button>
       

        <form  className="form" >
        <h2>ADD ITEM.</h2>
        <input  type="text" onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="input_add_item"/>
        <input  type="text" onChange={(e)=>setAmount(e.target.value)} placeholder="Amount" className="input_add_item" />
        <input  type="text" onChange={(e)=>setDescription(e.target.value)} placeholder="Description" className="input_add_item" /><br /><br />
        Image Upload  <input type="file" multiple onChange={(e)=>handleFile(e)} /><br /><br />
        <button className="btn" type="submit" onClick={submit}>Submit</button>
        </form>
        </>
    )
}


export default SellItem;