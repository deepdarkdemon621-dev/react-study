import {useEffect} from 'react'
import { useLocation ,useSearchParams ,useNavigate } from 'react-router-dom'

const AboutProfile = () => {
    //   手动跳转
 const navigate = useNavigate();
 function goProfile(){
    navigate('/about/profile?name=aimer&age=18',{
  state: { from: 'home', role: 'admin' }
});
 }

   const [searchParams] = useSearchParams();
   const name = searchParams.get('name');
  const age = searchParams.get('age');
  const { state } = useLocation();
  console.log(state);
  return (
    <>
    <div onClick={goProfile} className="size-16 bg-blue-200"></div>
    <div>AboutProfile {name},{age}</div>
    </>
  )
}

export default AboutProfile