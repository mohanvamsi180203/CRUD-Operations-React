import React, { use } from 'react'
import  {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddStudent = () => {

//npm i -g json-server (dummy json server)
    const[name,setName] = useState("")
const[email,setEmail] = useState("")
const[department,setDepartment] = useState("")
const[course,setCourse] = useState("")

let navigate = useNavigate()

function handleForm(e){
        e.preventDefault()
        let user ={name,email,department,course}
        axios.post("http://localhost:5000/users",user).then(()=>{
        
            setName("")
            setName("")
            setDepartment("")
            setCourse("")

            navigate("/viewstudent")
        }).catch(err=>{
            console.log(err)
        })


}
return (
<>
<center><h1>Add Student</h1></center>
<center>
    
    <form action="" onSubmit={handleForm}>
    
        <input type="text" placeholder='Enter Name' required value={name} onChange={(e) =>{setName(e.target.value)}} />
        <br />
        <input type="text" placeholder='Email' required  value={email} onChange={(e)=>{setEmail(e.target.value)}} /> <br />
        <input type="text"placeholder='Department' required  value={department} onChange={(e)=>{setDepartment(e.target.value)}} /> <br />
        <input type="text" placeholder='Course' required  value={course} onChange={(e)=>{setCourse(e.target.value)}} /> <br />
        <button>Add Student</button>
    </form>
    </center>
</>
)
}

export default AddStudent
