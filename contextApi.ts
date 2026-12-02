import {createContext} from 'react'
type context = {values:string[],setValues: React.Dispatch<React.SetStateAction<string[]>>}
export default createContext<context|null>(null)
