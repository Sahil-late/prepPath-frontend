import { useEffect ,useState } from "react";
import fetchData from '../util/fetchData'

const roadmaps = () => {
    const [data,setData] = useState<Array<{roadmaps:Array<{icon:string,title:string,topics:string[],description:string}>,msg:string}>|null>([])
    useEffect(()=>{
        async function fetchRoadmaps():Promise<void>{
            let res = await fetchData(`service/roadmaps`)
            const roadmapsData:Array<{roadmaps:Array<{icon:string,title:string,topics:string[],description:string}>,msg:string}>|null = await res.json()
            setData(roadmapsData)
        }
        fetchRoadmaps()
    },[])

    
  return data
}

export default roadmaps