import {useState} from 'react'
import { useTodosDispatch } from './RcList'


const Rcaddtodo = () => {
  const [newTodo,setNewTodo] = useState('')
  const dispatch = useTodosDispatch()
  // 添加提交方法
  function handleAdd(){
    if(newTodo.trim() !==''){
      
      if(window.confirm('Are u sure to add?')){
        dispatch({type:'add',id:Date.now(),newTodo})
        setNewTodo('')
      }
    }else{
      alert('input is cant be none!')
    }
  }
  //添加批量删除方法
  function handleAllDlete(){
    if(window.confirm('Are u sure to delete all of checked?')){
      dispatch({
        type:'all-delete'
      })
    }
  }
  return (
    <div className='flex gap-4'>
      <input type="text" placeholder='Add todo' value={newTodo} onChange={e=>setNewTodo(e.target.value)} className='p-2 border-2 rounded-md '/>
      <div className='flex gap-4 items-center'>
        <button onClick={handleAdd} className='py-2 px-4 bg-blue-200 rounded-md shadow-md hover:bg-blue-800 cursor-pointer hover:text-white'>add</button>
        <button onClick={handleAllDlete} className='py-2 px-4 bg-red-200 rounded-md shadow-md hover:bg-red-800 cursor-pointer hover:text-white'>all delete</button>
      </div>
    </div>
  )
}

export default Rcaddtodo