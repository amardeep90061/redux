import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import AddForm from './AddForm';
import { deleteTodo,markAsDone } from '../features/todo/todoSlice';

const todo = () => {
    const todos=useSelector((state)=>state.todos);
    console.log(todos);
    const dispatch=useDispatch();

    const clickHandler=(id)=>{
        console.log("delete",id);
        dispatch(deleteTodo(id));
    }  
    const markDone=(id)=>{
        dispatch(markAsDone(id));
    }

  return (
    <div>  
        <AddForm/>
      <h3>Todo List</h3>
      <ul>
        {
            todos.map((todo)=>{
               return <li key={todo.id} style={{ textDecoration: todo.isDone ? 'line-through' : 'none' }}>{todo.task} 
               <button onClick={()=>clickHandler(todo.id)}>Delete</button> 
               <button onClick={()=>markDone(todo.id)}>Mark Done</button></li>
            })
        }
      </ul>
    </div>
  )
}

export default todo
