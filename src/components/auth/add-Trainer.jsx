import React from 'react'
import Layout from '../layout/layout'
import AddTrainer from "../add-Trainer"
import Trainer from '../trainer'
const  AddTrainerpage = () => {
  return (
    <div>
   <Layout> 
<div className="flex justify-end items-center p-2 "> <AddTrainer/> </div>

<div className="P-2 " > <Trainer/> </div>
   </Layout>
   </div>
  )
}

export default AddTrainerpage
