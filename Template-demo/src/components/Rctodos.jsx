
import Rctodo from './Rctodo'
import { useTodos } from './RcList'

const Rctodos = () => {
    const todos = useTodos()
  return (
    <ul className=' space-y-4'>
        {
            todos.map(todo=>(
                <li key={todo.id}>
                    <Rctodo todo={todo}/>
                </li>
            ))
        }
   
    </ul>
  )
}

export default Rctodos