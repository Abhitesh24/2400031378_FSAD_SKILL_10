
import React, {useState} from "react";

function StudentManager(){

const [students,setStudents] = useState([
{id:1,name:"Rahul",course:"CSE"},
{id:2,name:"Anu",course:"ECE"},
{id:3,name:"Ravi",course:"IT"},
{id:4,name:"Priya",course:"AIML"},
{id:5,name:"Kiran",course:"DS"}
])

const [newStudent,setNewStudent] = useState({id:"",name:"",course:""})

const handleChange=(e)=>{
setNewStudent({...newStudent,[e.target.name]:e.target.value})
}

const addStudent=()=>{
if(!newStudent.id||!newStudent.name||!newStudent.course) return
setStudents([...students,newStudent])
setNewStudent({id:"",name:"",course:""})
}

const del=(id)=>{
setStudents(students.filter(s=>s.id!=id))
}

return(
<div>

<input name="id" placeholder="id" value={newStudent.id} onChange={handleChange}/>
<input name="name" placeholder="name" value={newStudent.name} onChange={handleChange}/>
<input name="course" placeholder="course" value={newStudent.course} onChange={handleChange}/>
<button onClick={addStudent}>Add Student</button>

<hr/>

{students.length===0 ? (
<p>No students available</p>
):(
<table border="1" cellPadding="8">
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Course</th>
<th>Action</th>
</tr>
</thead>

<tbody>
{students.map(s=>(
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.course}</td>
<td>
<button onClick={()=>del(s.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
)}

</div>
)
}

export default StudentManager;
