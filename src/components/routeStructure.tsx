import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from '../pages/login'
import SignUp from '../pages/signup'
import Dashboard from '../pages/dashboard'
import Path from '../pages/path'
import Test from '../pages/test'


const routeStructure = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/test' element={<Test />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/dashboard/:path' element={<Path />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default routeStructure
