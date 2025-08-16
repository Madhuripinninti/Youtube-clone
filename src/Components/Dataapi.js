import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function Dataapi() {
    const[products,setProducts]=useState([{}])
    useEffect(()=>{
        axios.get('https://dummyjson.com/products')
        .then(res=>setProducts(res.data.products))
    },[])
    //console.log(products)
  return (
    <>
    <div className="col-md-10">
        {
            products.map((e,i)=>{
                return(
                <>
                {/* <div className="row"> */}
                 <div className="col-md-3 float-start" style={{margin:'50px 0px 0px 100px'}}>
                    <div className="container-fluid">
                        <div style={{border:"1px solid #ccc",padding:"10px",height:'500px',backgroundColor:'aqua',color:'black'}}>
                    
                     <center><img src={e.thumbnail} style={{height:'200px',width:'300px',marginTop:'10px'}}></img></center>
                     
                     <p style={{marginTop:'30px'}}>{e.title}</p>
                     <p>{e.description}</p>
                 </div>
                </div>
                {/* </div> */}
                </div>
                </>
                )
            })
        }
    </div>
    </>
  
  )
}
