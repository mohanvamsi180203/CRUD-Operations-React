import React, {useState,useEffect} from 'react'
import axios from 'axios'



const ViewStudent = () => {

  const[users,setUsers] = useState([])

  function fetchData(){
    axios.get("http://localhost:5000/users").then(x=>setUsers(x.data)).catch(err=>{
      console.log(err)
    })
  }


  useEffect(()=>{
    fetchData()
  },[])
  return (
   <>
  <center><h1>Students Records</h1></center>
  {users.map((x)=>{
    return <div>
      <h3>Name : {x.name}</h3>
      <h3>Email : {x.email}</h3>
      <h3>Departmant : {x.department}</h3>
      <h3>Course : {x.course}</h3>
      <button>Edit</button>
      <button>Delete
      </button>
    </div>
  })}
   </>
  )
}

export default ViewStudent
