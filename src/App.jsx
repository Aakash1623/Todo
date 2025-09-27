import React, { useState } from 'react'

const App = () => {
  const [Todo,setTodo]=useState([])
  const [Todolist,setTodolist]=useState([])
  // const [Delete,setDelete]=useState([])
let addTodo=()=>{
  if(Todolist.includes(Todo))
    return;
  setTodolist([...Todolist,Todo])
  setTodo("")
}
let deletetodo=(index)=>{
  const updatedtodo=Todolist.filter((ele,i)=>{
     return i!==index;
    })
    setTodolist(updatedtodo)
}


  let arr=["HTML","css","raect","javascript"];
  return (
    <div className="outer">
      <h3>TODO LIST</h3>
      <div className="search">
        <input type="text" id='text' placeholder='Enter todo' value={Todo}  onChange={(e)=>setTodo(e.target.value)}/>
        <button id='btn' onClick={addTodo}>ADD</button>
        </div>

        <div className="box">

          {
            Todolist.map((ele,index)=>{
              return(
                <div className='ele'>{index+1}. {ele} <button  onClick={()=>deletetodo(index)} >Delete</button></div>
              )
            })
          }
        </div>
    </div>
  )
}

export default App