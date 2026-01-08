import { Routes, Route,Navigate } from "react-router-dom";

import Homepages from "../pages/HomePages";
import About from '../pages/About'
import AboutProfile from "../pages/AboutProfile"
import AboutPosts from "../pages/AboutPosts"
import Game from '../components/Square'
import NotFoundPage from "../pages/NotFoundPage";


export default function AppRouter() {

  return (
    <>
    <Routes>
        {/* 默认主页+游戏页面 */}
           <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Homepages />}>
                <Route path="game" element={<Game />} />
            </Route>
            {/* about页面 */}
            <Route path="/about" element={<About />}>
                <Route index element={<AboutProfile />} />
                <Route path="profile" element={<AboutProfile />} />
                <Route path="posts/:id" element={<AboutPosts />} />

            </Route>
                {/* 错误404 */}
            <Route path="*" element={<NotFoundPage/>} />
    </Routes>


    </>
  )
}
