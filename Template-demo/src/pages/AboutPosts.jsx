import {useEffect} from 'react'
import { useParams } from 'react-router-dom'
const AboutPosts = () => {
    const {id} = useParams()
     useEffect(()=>{
        console.log('haha id is',id)
    },[])
  return (
    <div>AboutPosts :{id}</div>
  )
}

export default AboutPosts