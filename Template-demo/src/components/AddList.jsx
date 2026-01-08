import React from 'react'
import {useState} from 'react'

const AddList = ({hanldeAddTodo,handleDeleteChenkedTodo}) => {
    const [newTitle,setNewTitle] = useState('');
    // 添加提交
    function handleSubmit(){
        if(newTitle.trim() === ''){
            alert('Please input something!')
        }else{
            hanldeAddTodo(newTitle);
            setNewTitle('')
        }
    }
    //删除提交
    // function handleSubmitDelete()
    // {

    // }
  return (
    <>
         <input className='border rounded-md p-2'
        placeholder="Add todo"
        value={newTitle}
        onChange={e => setNewTitle(e.target.value)}
      />
      <button onClick={handleSubmit} className='p-2 bg-amber-200 mx-8 text-slate-800 hover:bg-amber-800 hover:text-white hover:shadow-md cursor-pointer text-xl px-4 rounded-md'>add</button>
      <button onClick={handleDeleteChenkedTodo} className='p-2 bg-red-200 mx-8 text-slate-800 hover:bg-red-800 hover:text-white hover:shadow-md cursor-pointer text-xl px-4 rounded-md'>all delete</button>
    </>
  )
}

export default AddList