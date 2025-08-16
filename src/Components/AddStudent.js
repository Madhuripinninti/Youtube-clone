import React, { useState } from 'react'
import axios from 'axios';

export default function AddStudent() {
    const [data,setData]=useState({sname:"",suc:"",num:"",email:""});
    
    //INPUT CHANGE
    const handleInputChange=(event)=>{
        const{name,value}=event.target;
        setData((prevProps)=>({
          ...prevProps,[name]:value
        }));
        console.log(data)
    }

      // HANDLESUBMIT 
      const handleSubmit=(event)=>
      {
        event.preventDefault();
        console.log(data)
        axios.post('http://localhost:5000/api/adddata',data)
        .then((response)=>{
          console.log(response.data)
          if(response.status==200)
          {
            alert('Data Inserted Successfully!');
            setData({
              name:" ",
              roll:" ",
              email:" "
            })
          }
          else{
            alert('Failed To Insert Data')
          }
        });

      }

  return (
    <>
    <div className='col-md-10' style={{background:'rgb(200, 996, 70)'}}>
    <center><br/><br/>
      <div className='forms'>
        
        <form onSubmit={handleSubmit}>
        <br/><br/><center><b><u>STUDENT REGISTRATION FORM</u></b></center>
        <br/><br/><label> Name of the Student:   </label><input type='text' name='sname' value={data.sname} placeholder=' Enter your name' onChange={handleInputChange}/><br/><br/>
        <label>SUC Number:   </label><input type='number' name='suc' value={data.suc} placeholder='Enter your suc number' onChange={handleInputChange}/> <br/><br/>
        <label>Phone Number:   </label><input type='number' name='num' value={data.num} placeholder='Enter your phone number'onChange={handleInputChange}/> <br/><br/>
        <label>Email:  </label><input type='email' name='email'value={data.email} placeholder='Enter your email' onChange={handleInputChange}/><br/><br/>
        <input style={{backgroundColor:'black',color:'whitesmoke'}} type='submit'/>
        </form>       
        </div>
        </center>
    </div>
    </>
    
  )
}
