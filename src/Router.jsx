import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login"
import Signup from "./components/auth/Signup"
import Forgotpassword from "./components/auth/Forgotpassword"
import Layout from './components/layout/layout';
import AddstudentComp from './components/auth/add-student';
import  AddTrainer  from './components/auth/add-Trainer';
import ProtectedRouter from "./protectedRouter";
const Router = () => {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}/>
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<Forgotpassword />} />
          <Route path="/layout" element={<Layout/>} />
          <Route path="/add-student" element={
              
              <AddstudentComp/>
  
             } />
         <Route path="/add-Trainer" element={
          
          <AddTrainer/>
         
          } />
         
      </Routes>
    </BrowserRouter>
  );
}
  


export default Router
