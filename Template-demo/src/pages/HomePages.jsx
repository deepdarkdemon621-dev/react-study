import { useState, useEffect } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '/vite.svg'
import '../css/style.css'
import { Outlet, Link } from "react-router-dom";

import Defalutform from '../components/form'
import MyChart from '../components/echarts'
import FramerBasics from '../components/motion'
import ReactEcosystemDemo from '../components/anytings'
import TodoList from '../components/TodoList'
import RcList from '../components/RcList'


import Tictactoe from '../components/tictactoe'
// 请求测试  axios
import { getWeather } from '../api/weather';


function Homepages() {
  const [count, setCount] = useState(0);
  const [persons, setPerson] = useState([]);
  useEffect(() => {
    console.log('hello homepage has mounted!!!')
  }, [])
  const addOne = () => {
    setCount(count + 1)
  }
  function sendMessage() {
    console.log("im form father")
  }
  useEffect(() => {
    // asyn写法
    async function fetchData() {
      const res = await getWeather();
      console.log(res);
      setPerson(res)
    }

    fetchData();

    // axios 链式请求
    // getWeather().then(res => {
    //   console.log('res is', res)

    //   setPerson(res)
    // })
    // 滚动事件
    function handleScroll(e) {
      console.log(window.scrollX, window.scrollY);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <>
      <div className="w-full bg-slate-50 flex justify-center flex-col items-center gap-12">
        <h1 className="w-full text-3xl font-bold underline bg-blue-200 text-center">
          Hello world!
        </h1>

        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <div className="w-full h-96  bg-blue-200 p-4 shadow-md flex justify-center items-center">
          <TodoList />
        </div>
        <div className="w-full py-8 bg-pink-200 p-4 shadow-md flex justify-center items-center">
          <RcList />
        </div>
        <div className="w-full py-8 bg-red-200 p-4 shadow-md flex flex-col justify-center items-center">
          <Outlet />
        </div>
        <Tictactoe />
      </div>
      {/* axios收发列表 */}
      <div className="w-full p-8">
        <div className="mx-auto container w-full bg-slate-100 flex flex-col items-center justify-center">
          {persons.map(person => (<div key={person.id}><p>{person.name}</p></div>))}
        </div>
      </div>
      {/* main */}
      <div className="w-full">
        <div className="container flex flex-col gap-4 justify-center items-center mx-auto bg-green-200 h-screen p-8">
          <Defalutform onAdd={addOne} />
          <h1>count:{count}</h1>
          <MyChart />
        </div>
        <FramerBasics />
        <ReactEcosystemDemo></ReactEcosystemDemo>
      </div>



    </>
  )
}

export default Homepages