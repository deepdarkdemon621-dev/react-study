import React from 'react'
import { useState } from 'react';
import AddList from './AddList'
import TaskList from './TaskList'

const initialTodos = [
    { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: true },
  { id: 2, title: 'Brew tea', done: false },];

const TodoList = () => {
    const [todos,setTodos] = useState(initialTodos)
    // 第一准则，所有数据处理都在主组件进行，子组件只负责传值！！！！
    // 勾选框
    function hanldeCheckTodo(updateTodo){
        setTodos(todos.map(todo=>todo.id === updateTodo.id?updateTodo:todo))
    }
    // 添加
    function hanldeAddTodo(addTitle){
        setTodos(todos=>[...todos,{id:Date.now(),title:addTitle,done:false}])
    }
    // 删除
    function handleDeleteTodo(todoId){
        setTodos(todos => todos.filter(todo =>todo.id !== todoId))
    }
    // 批量删除
    function handleDeleteChenkedTodo(){
        setTodos(todos => todos.filter(todo =>todo.done === false))
    }
    //更新
    function handleChangeTodo(updateTodo){
        setTodos(todos => todos.map(todo=>{
            if (todo.id === updateTodo.id){
                return updateTodo
            }else{
                return todo
            }
        }))
    }
  return (
    <div>
        <AddList hanldeAddTodo={hanldeAddTodo} handleDeleteChenkedTodo={handleDeleteChenkedTodo}/>
        <TaskList todos={todos} hanldeCheckTodo={hanldeCheckTodo} handleDeleteTodo={handleDeleteTodo} handleChangeTodo={handleChangeTodo}/>
    </div>
  )
}

export default TodoList