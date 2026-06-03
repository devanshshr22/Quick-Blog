import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Blog from './Pages/Blog'
import Layout from './Pages/admin/Layout'
import Dashboard from './Pages/admin/Dashboard'
import AddBlog from './Pages/admin/AddBlog'
import ListBlog from './Pages/admin/ListBlog'
import Comments from './Pages/admin/Comments'
import Login from './Components/admin/Login'
import 'quill/dist/quill.snow.css'
import {Toaster} from 'react-hot-toast'
import { useAppContext } from '../context/AppContext'


const App = () => {

  const {isTokenValid}= useAppContext();

  return (
    <div>
      <Toaster/>
      <Routes>
        <Route path='/' element ={<Home/>}/>
        <Route path ='/blog/:id' element ={<Blog/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route  path="/admin" element={isTokenValid() ? <Layout /> : <Navigate to="/login" />}>
        <Route index element={<Dashboard />} />
        <Route path="addBlog" element={<AddBlog />} />
        <Route path="listBlog" element={<ListBlog />} />
        <Route path="comments" element={<Comments />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
