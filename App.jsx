import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaRegEdit } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import { v4 as uuidv4 } from "uuid";
import './App.css'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const [showFinished, setshowFinished] = useState(true)

  const saveToLC = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
    
  }
  
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
     if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])
  

  const handleAdd = ()=>{
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLC()
  }

  const handleEdit = (e, id)=>{
    let t = todos.filter(i=>i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id !== id;
      
    });
    setTodos(newTodos)
    saveToLC()
  }

  const handleDelete = (e, id)=>{
    
    let newTodos = todos.filter(item=>{
      return item.id !== id;
      
    });
    setTodos(newTodos)
    
  }
  const handleChange = (e)=>{
    setTodo(e.target.value)
    saveToLC()
  }
  
  const handleCheckbox = (e) => {
  let id = e.target.name;
  let newTodos = todos.map(item => {
    if (item.id === id) {
      // Return a new object with the toggled value
      return { ...item, isCompleted: !item.isCompleted };
    }
    return item;
  });
  setTodos(newTodos);
}
  


  return (
    <>
    <Navbar/>
      <div className="md:mx-auto md:container my-5 rounded-xl bg-violet-100 p-5 min-h-[70vh] w-[35%">
        <div className="addTodo">
          <div className="gap-5">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input type="text" onChange={handleChange} value={todo} className='bg-white text-shadow-mauve-950 w-full rounded-full px-5 py-1' />
          <button onClick={handleAdd} disabled={todo.length<=2} className='bg-violet-800  hover:bg-violet-600 p-4 py- text-slate-800 rounded-full mx-2 disabled:opacity-50 disabled:text-gray-500 py-2 text-sm w-full m-3' >Add</button>
          </div>
        </div>
        <input type="checkbox" checked={showFinished} onChange={(e) => setshowFinished(e.target.checked)} />Show Finished
        <h2 className='text-lg font-bold'>Your Todo</h2>
        <div className="todos">
          {(todos.length === 0 )&& <div className='text-center text-gray-500'>No todos yet. Add some!</div>}
          {todos.map(item=>{

          
          
          return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-1/2 justify-between my-3">
            <div className='flex items-center gap-3'>
            <input  name={item.id}  onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} className='cursor-pointer' />
            <div className={item.isCompleted?"line-through":""}>{item.todo} </div>
            </div>
            <div className="button flex h-max">
              <button onClick={(e)=>{handleEdit(e, item.id)}} className='bg-white hover:bg-violet-600 p-1 py- text-slate-800 rounded-md mx-1 hover:cursor-pointer hover:text-white hover:scale-110 hover:shadow-lg
             active:scale-95'><FaRegEdit /></button>
              <button onClick={(e)=>{handleDelete(e, item.id)}} className='bg-white hover:bg-violet-600 p-1 py- text-slate-800 rounded-md mx-1 hover:cursor-pointer hover:text-white hover:scale-110 hover:shadow-lg
             active:scale-95'><MdOutlineDelete /></button>
            </div>
          </div>
        })}
        </div>
      </div>
    </>
  )
}

export default App
