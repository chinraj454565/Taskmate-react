import {Header} from "./components/Header"
import {AddTask} from "./components/AddTask"
import {ShowTask} from "./components/ShowTask"
import {useState, useEffect} from "react"

import './App.css';

function App() {
  const [taskList, setTask]= useState(JSON.parse(localStorage.getItem("taskList"))||[])
  const [task, setSingleTask]=useState({})

useEffect(()=>{
 localStorage.setItem("taskList",JSON.stringify(taskList))
},[taskList])
  
  return (
    <div className="App">
     
     <Header  />
     <AddTask taskList={taskList} 
     setTask={setTask} 
     task={task}
     setSingleTask={setSingleTask}
     />
     <ShowTask taskList={taskList} 
     setTask={setTask} 
     task={task}
     setSingleTask={setSingleTask} />
     
    </div>
  );
}

export default App;
