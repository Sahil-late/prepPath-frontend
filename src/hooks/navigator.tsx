import {Link} from 'react-router-dom'
export default ({children,path}:{children:any,path:string})=> <Link to={path}>{children}</Link>