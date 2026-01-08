import React from 'react'
import {useState} from 'react'


const TaskList = ({todos,hanldeCheckTodo,handleDeleteTodo,handleChangeTodo}) => {
    // 上传删除
    function handleSubmitDelete(todoId){
        handleDeleteTodo(todoId)
        alert('delete successful')
    }
    
  return (
    <ul className='text-xl space-y-2'>
        {todos.map(todo =>
            <li key={todo.id} className='bg-slate-100 rounded-md shadow-md p-2 flex gap-2'>
                <Task todo={todo} hanldeCheckTodo={hanldeCheckTodo} handleSubmitDelete={handleSubmitDelete} handleChangeTodo={handleChangeTodo}/>
            </li>
        )}
    </ul>
  )
}

export default TaskList

const Task = ({todo,hanldeCheckTodo,handleSubmitDelete,handleChangeTodo})=>{
    //编辑按钮切换
    const [isEditing,setIsEditing] = useState(false)
    // 输入更新
    function onSubmitChangeTodo(updateTodo){
        console.log(updateTodo)
        handleChangeTodo(updateTodo)
    }
    if(isEditing){
        return (
            <>
                <input onChange={e=>hanldeCheckTodo({...todo,done:e.target.checked})} type="checkbox" id={todo.id} name={todo.title} value={todo.done} checked={todo.done}></input>
                  <input className='border rounded-md p-2'
        value={todo.title}
        onChange={(e)=>onSubmitChangeTodo({...todo,title:e.target.value})}
        />
                <button onClick={() =>setIsEditing(!isEditing)} className='bg-green-200 hover:bg-green-800 px-4 py-2 rounded-md shadow-md cursor-pointer text-slate-600 hover:text-white'>update</button>
                <button onClick={()=>handleSubmitDelete(todo.id)} className='bg-yellow-200 hover:bg-yellow-800 px-4 py-2 rounded-md shadow-md cursor-pointer text-slate-600 hover:text-white'>delete</button>
            </>
        )
    }else{
        return(

            <>
                <input onChange={e=>hanldeCheckTodo({...todo,done:e.target.checked})} type="checkbox" id={todo.id} name={todo.title} value={todo.done} checked={todo.done}></input>
                <p className='py-2 px-4'>{todo.title}</p>
                <button  onClick={()=>setIsEditing(!isEditing)} className='bg-green-200 hover:bg-green-800 px-4 py-2 rounded-md shadow-md cursor-pointer text-slate-600 hover:text-white'>edit</button>
                <button onClick={()=>handleSubmitDelete(todo.id)} className='bg-yellow-200 hover:bg-yellow-800 px-4 py-2 rounded-md shadow-md cursor-pointer text-slate-600 hover:text-white'>delete</button>
            </>
        )
    }
}
