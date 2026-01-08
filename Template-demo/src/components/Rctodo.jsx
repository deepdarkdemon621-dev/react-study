import { useState } from 'react';
import { useTodosDispatch } from './RcList';

const Rctodo = ({todo}) => {
    //接收
    const dispatch = useTodosDispatch()

    // 切换编辑
    const [isEdit,setIsEdit] = useState(false)

    // 删除方法
    function handleDelete(id){
        if(window.confirm('Are u srue to delete this one?')){
            dispatch({
                type:'delete',
                id
            })
        }
    }
    // 选中方法
    function handleChange(id){
        dispatch({
            type:'changebox',
            id
        })
    }
    // 更新方法
    function handleUpdate(text){
        dispatch({
            type:'update',
            todo:{
                ...todo,
                text
            }
        })
       
    }
  return (
    <div className='flex gap-4 items-center'>
        <input type="checkbox" checked={todo.done} onChange={()=>handleChange(todo.id)} name="" id=""/>
        {isEdit?(
            <>
                <input onChange={e=>handleUpdate(e.target.value)} type="text" name="" id="" value={todo.text}  className='w-64 p-2 border rounded-md shadow-md'/>
                <button onClick={()=>setIsEdit(false)} className='py-2 px-4 bg-green-200 rounded-md shadow-md hover:bg-green-800 cursor-pointer hover:text-white'>update</button>
            </>
        ):(
            <>
                <p className='w-64 text-center shadow-md p-2 rounded-md text-slate-800 text=2xl'>{todo.text}</p>
                <button onClick={()=>setIsEdit(true)} className='py-2 px-4 bg-orange-200 rounded-md shadow-md hover:bg-orange-800 cursor-pointer hover:text-white'>edit</button>
            </>
        )}
            
        <button onClick={()=>handleDelete(todo.id)} className='py-2 px-4 bg-rose-200 rounded-md shadow-md hover:bg-rose-800 cursor-pointer hover:text-white'>delete</button>
    </div>
  )
}

export default Rctodo