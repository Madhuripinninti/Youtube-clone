import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function StudentInfo() {
    const[students, setStudents]=useState([{}])

    useEffect(()=>{
    
       axios.get('http://localhost:5000/api/studentInfo')
       .then(res => setStudents(res.data.students))
    },[])
 
 
 
 
 
 // Delete function
    const handleDelete=(_id)=>{
        
       // console.log(_id)
 
    axios.delete('http://localhost:5000/api/deletestudent/'+_id)
    .then((response)=>
    {
      if(response.status==200)
      {
       alert("data deleted");
 
       window.location.href='/studentinfo'
    
      }
      
    })}
 
    // Delete functionend
 
 
   return (
    <div className='col-md-10' style={{backgroundColor:'aqua'}}>
   <center> <h6><b><br/>Students Data<br></br></b></h6></center>
 
    <table border={1} className='table table-bordered'>
      <tr style={{background:'whitesmoke'}}>
      <th>S.No</th>
      <th>Name</th>
      <th>SUC No:</th>
       <th>Phn No:</th>
       <th>Email</th>
       <th colSpan={2}>Action</th>
 
      </tr>
     
      
      {
             students.map((e,i)=>
             {
               return(
               <>
                 <tr>
                   <td>{i+1}</td>
                   <td>{e.sname}</td>
                   <td>{e.suc}</td>
                   <td>{e.num}</td>
                   <td>{e.email}</td>
                   <td><Link to={`/editstudent/${e._id}`}>Edit</Link></td>
                   <td><button onClick={()=>handleDelete(e._id)} className='btn btn-danger'>Delete</button></td>
                 </tr>
 
               </>)
             })
          
      }
    </table>
 
   </div>
  )
}
