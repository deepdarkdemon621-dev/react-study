import { Outlet, Link} from "react-router-dom";

const About = () => {

   
  return (
    <div>
      <h2>用户中心</h2>
      <nav>
        <Link to="profile">个人信息</Link> |{" "}
        <Link to="posts/123">帖子</Link>
      </nav>

      <Outlet />
    </div>
  )
}

export default About