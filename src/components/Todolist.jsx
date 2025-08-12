import React from 'react'
import './todo.css'
import { useState} from 'react'
import { useEffect } from 'react';
import axios from 'axios'



const API_URL = "http://localhost:5000/api/todos"; // Backend URL

const Todolist = () => {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');
 

  
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!taskInput.trim()) return;
   
      await axios.post(API_URL, { text: taskInput });
    
    setTaskInput('');
    fetchTasks();
  };





  



  return (
    
   
   <div>
      <div className="main">
  <h2 className="abv">To-Do List</h2>


  <div className="input-group">
    
      <input type="text" value={taskInput} onChange={(e)=>setTaskInput(e.target.value)} className="form-control" placeholder="Enter task"/>
      <button type='submit' className="btn" onClick={addTask}>Add</button>
    
  </div>
  {/* <ul class="list-group" id="taskList"></ul> */}
  <ul className="list-group">
  {tasks.map((task) => (
    <li key={task._id} className="list-group-item">
      <div className='task-left'>
      <div className='circle'></div>
      <span>{task.text}</span>
      </div>
    

                    
            
    

         
         <div className='task-buttons'>
         
         <button className="done-btn">Done </button>
         <button className="edit-btn">Edit </button>
         <button className="delete-btn">Delete </button>

          </div> 
          </li>
        ))}
      </ul>
      </div>

     

    
              
</div>



    
  );
};

export default Todolist
