

export const AddTask = ({taskList, setTask,task, setSingleTask}) => {

 const addTask=(e)=>{
  e.preventDefault();
  if(task.id){
    const date=new Date()
    const updated=taskList.map(todo=>{
    const returnItem=todo.id===task.id?{id: date.getMilliseconds(),name : e.target.task.value,date : date.getDate()}:todo;
    return returnItem})
    setTask(updated)
    setSingleTask({})
    e.target.task.value=""
}else{
    const formTask=e.target.task.value
  e.target.task.value=""

  const date= new Date();

  const task1={id: date.getMilliseconds(),
              name : formTask,
              date : date.getDate()
            }
  setTask([...taskList, task1])
  setSingleTask({})
  }
  

 };
  return (
     <section className="addTask">
      <form onSubmit={addTask}>
        <input type="text" name="task" value={task.name||""} placeholder="add task" autoComplete="off" onChange={(e)=>{setSingleTask({...task,name: e.target.value})}}></input>
        <button type="submit">Add</button>
      </form>
    </section>
  )
  
}
