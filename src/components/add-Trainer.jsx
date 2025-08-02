import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormik } from "formik"
import { useState } from "react"
import * as Yup from "yup";
import {toast } from "sonner"
import { useNavigate } from "react-router-dom"
import { addDoc, collection } from "firebase/firestore"
import { db } from "../firebase"
import { Phone } from "lucide-react"

export function AddTrainer() {
   const [loading, setLoading] = useState(false);
  const initialValues = {
    name: "",
    email: "",
    phone: "",
  };
  const addTrainerSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .min(10, "Invalid Phone Number")
      .required("Phone Number is Required"),
  });
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: addTrainerSchema,
    onSubmit:async(values)=>{
      setLoading(true)
try {
  const collectionRef = collection (db ,"add-Trainer")
  const data={
name: values.name,
email: values.email,
Phone: values.phone
  }
  const docRef = await addDoc(collectionRef , data)
  if (docRef) {
    formik.resetForm()
    toast("student record has been added")
  } 
} catch (error) {
  toast(error.message)
}finally{
  setLoading(false)
}
    }
  })

  

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">Add Trainer</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1"
               name="name" 
               value={formik.values.name}
               defaultValue="enter your full name" 
               onChange = {formik.handleChange}/>
               {formik.errors.name&&formik.touched.name&&(
                <span className="fonttx">{formik.errors.name}</span>
               )}
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Email</Label>
              <Input id="email-1" 
              name="email"
              value={formik.values.email}
               defaultValue="abc@gamil.com" 
               onChange={formik.handleChange}/>
               {formik.errors.email&&formik.touched.email&&(
                <span className="fonttx">{formik.errors.email}</span>
               )}
            </div>
             <div className="grid gap-3">
              <Label htmlFor="username-1">Phone Number</Label>
              <Input id="phone-1" 
              name="phone" 
              value={formik.values.phone}
              defaultValue="0300******"
              onChange={formik.handleChange} />
              {formik.errors.phone&&formik.touched.phone&&(
                <span className="fonttx">{formik.errors.phone}</span>
              )}
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={()=>{formik.submitForm()}} type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
export default AddTrainer