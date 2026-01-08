import {useReducer,createContext,useContext} from 'react'
import Rctodos from './Rctodos'
import Rcaddtodo from './Rcaddtodo'

const RcList = () => {
    // 使用reducer挂载dispatch
    const [todos,dispatch] = useReducer(todosReducer,initialTodos);

  return (
   <TodosContext value={todos}>
      <TodosDispatchContext value={dispatch}>

        <div className='text-xl shadow-md rounded-md bg-slate-50 p-4 space-y-4 '>
            <h1 className='text-4xl text-slate-800 '>hello I can use reducer and context to conplete the todoList!!</h1>
            <Rcaddtodo/>
            <Rctodos/>
        </div>
      </TodosDispatchContext>
    </TodosContext>
  )
}
export default RcList

// reducer和action
function todosReducer(todos,action){
    switch (action.type) {
        case 'add':{
            
            return [...todos,{id:action.id,text:action.newTodo,done:false}]
        }
        case 'delete':{
            return todos.filter(todo=>todo.id !== action.id)
        }
        case 'all-delete':{
            return todos.filter(todo=>todo.done === false)
        }
        case 'edit':{
            return
        }
        case 'update':{
            return todos.map(todo=>{
                if(todo.id === action.todo.id){
                    return{
                        ...todo,
                        text:action.todo.text
                    }
                }else{
                    
                    return todo
                }
            })
        }
        case 'changebox':{
            return todos.map(todo=>{
                if(todo.id === action.id){
                   return {
                    ...todo,
                    done:!todo.done
                   }
                }
                return todo
            })
        }
    
        default:{
            throw Error('Unknown action: ' + action.type);
        }
    }
}
// 预定 context
export const TodosContext = createContext(null)
export const TodosDispatchContext = createContext(null)

export function useTodos() {
  return useContext(TodosContext);
}

export function useTodosDispatch() {
  return useContext(TodosDispatchContext);
}

// 初始化数据
const initialTodos = [
     { id: 0, text: 'Philosopher’s Path', done: true },
    { id: 1, text: 'Visit the temple', done: false },
    { id: 2, text: 'Drink matcha', done: false }
]

