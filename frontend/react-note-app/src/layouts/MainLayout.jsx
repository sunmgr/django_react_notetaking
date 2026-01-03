import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { ToastContainer} from 'react-toastify';

const MainLayout = ({searchText,handelSearchText}) => {
  return (
    <>
    <NavBar searchText={searchText} handelSearchText={handelSearchText}/>
    <ToastContainer />
    <Outlet/>
    </>
  )
}

export default MainLayout