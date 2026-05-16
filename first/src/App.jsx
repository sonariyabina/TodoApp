import { useState } from 'react'
import './App.css'

function App() {

  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if(task.trim() === ""){
      return
    }

  setTasks([...tasks, task])
  setTask("")
  }
  const deleteTask = (index) =>{
    const newTasks = tasks.filter((item,i) => i !== index)
    setTasks(newTasks)
  }
  return(
    <div className="container">
      <h1>Todo App</h1>

      <div className="input-box">
        <input type="text"
        placeholder='Enter Task'
        value={task}
        onChange={(e) =>
          setTask(e.target.value)}
         />

         <button onClick={addTask}>
          Add
         </button>
      </div>

      <ul>
        {
          tasks.map((item,index) => (
            <li key={index}>
              {item}

              <button onClick={() => deleteTask(index)}>
                Delete
                </button>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
export default App