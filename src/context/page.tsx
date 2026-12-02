import React,{useState} from 'react'
import Provider from '../../contextApi'

const Page = ({children}:{children:React.ReactNode}) => {
  const [values,setValues] = useState<string[]>([])
  return (
    <>
   <Provider value={{values,setValues}}>
          {children}
   </Provider>
    </>
  )
}

export default Page