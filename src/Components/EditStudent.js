import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';

export default function EditStudent() {
    const [data, setData] = useState({
        sname: "",
        suc: "",
        num:"",
        email: ""
      });

      let params = useParams('id');
      let edit_studentid = params.id; // get id from url


      let api = 'http://localhost:5000/api/get_student_data/'+edit_studentid
    useEffect(() => {
        axios.get(api).then((response) => {
            console.log(response.data.student_data)
            setData(response.data.student_data);            
        });
      },[]);

     


  
 

    
     
      //updating the form after click update button
  const handleSubmit = (event) => {
    event.preventDefault();
    const api = 'http://localhost:5000/api/edit_student/'+edit_studentid
        axios.put(api,data).then((response) => {
            console.log(response.data)
            if(response.status==200){
              alert("Updated successfully.")
              window.location.href='/list';
            }          
        });
       };
    

    
     
    
  return (
    <>
    <div className='col-md-10'>
      <div className='row'>
        <br/>
        <form onSubmit={handleSubmit}>
         
         <label>name</label> <input type='text' required name='name' value={data.name}
            onChange={(e) =>
              setData({...data, name: e.target.value })
            }/>
            <label>SUC NO:</label> <input type='text' name='suc' value={data.roll}
             onChange={(e) =>
              setData({...data, num: e.target.value })
            }/>
         <label>Phone Number:</label> <input type='text' name='num' value={data.roll}
             onChange={(e) =>
              setData({...data, num: e.target.value })
            }/>
         <label>email</label> <input type='text' name='email' value={data.email}
             onChange={(e) =>
              setData({...data, email: e.target.value })
            }/>
<input type='submit' name='update' value='update'/>
        </form>

    </div>
   </div> 
    </>
  )
}
