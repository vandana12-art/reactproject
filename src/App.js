import logo from './logo.svg';
import './App.css';
import {useState} from "react"


const userdata=[
{ id: 1, name: "Rahul", status: "active" }, 
{ id: 2, name: "Anita", status: "inactive" }, 
{ id: 3, name: "Vikram", status: "active" }, 
{ id: 4, name: "Sneha", status: "inactive" }, 
{ id: 5, name: "Aman", status: "active" }, 

]

function App() {
  const[search,setsearch]=useState("")
  const[status, setstatus]=useState("all")


  const users=userdata.filter((user)=>{

    const matchusername=user.name.toLowerCase().includes(search.toLowerCase())
     

    const matchstatus= status==="all" || user.status===status

    return matchusername && matchstatus

  })

  return (

    <div>
      <h1>userlist</h1>
 
      <input type="text" placeholder='enter name' value={search} onChange={(e)=>setsearch(e.target.value)}/>
       

      <select value={status} onChange={(e)=>setstatus(e.target.value)}>
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>

      
      


      </select>

      <ul>
       {users.length> 0 ? (
        users.map((user)=>(
          <li>
            {user.name}-{user.status}
          </li>
        ))
      ):(<p>no user found</p>
       )}

      </ul>
    </div>
   
  );
}

export default App;
