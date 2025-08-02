import React from 'react'
import Layout from '../layout/layout'
import Addstudent from '../add-student'
import StudentList from '../studentlist'

const AddstudentComp = () => {
  return (
    <div>
    <Layout>   
   <div  className="flex justify-end items-center p-2"> <Addstudent/> </div>

  <div className="p-2">  <StudentList/></div>
 </Layout>
 </div>
  )
}

export default AddstudentComp
