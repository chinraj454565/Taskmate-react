

export const ShowTask = ({taskList, setTask, task, setSingleTask}) => {

  const handleEdit=(id)=>{
    const taskElement=taskList.find(todo=>todo.id===id)
    setSingleTask(taskElement)
  };
  const handleDelete=(id)=>{
    const taskElement=taskList.filter(todo=>todo.id !==id)
    setTask(taskElement)
  };
  
  return (
   <section className="showTask">
    <div className="head">
      <div>
        <span className="title">Todo</span>
        <span className="count">{taskList.length}</span>
      </div>
      <button className="clearAll" onClick={()=>setTask([])}>ClearAll</button>
    </div>
    <ul>
      {Array.isArray(taskList)&&taskList.map(todo=>{
          return(
          <li key={todo.id}>
           <p>
           <span className="name">{todo.name}</span>
           <span className="time">{todo.date}</span>
          </p>
        <div>
        <li className="bi bi-pencil-square" onClick={()=>handleEdit(todo.id)}></li>
        <li className="bi bi-trash" onClick={()=>handleDelete(todo.id)}></li>
        </div>

      </li>
        )})}
       
    </ul>
   </section>
  )
}
