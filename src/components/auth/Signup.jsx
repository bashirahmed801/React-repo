import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth,db } from "../../firebase";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { toast } from "sonner";
import {sendEmailVerification  } from "firebase/auth";
function Signup() {
  const [loading , setLoading] = useState()
   const initialValues = {
    name:"",
      email: "",
      password: "",
      confirmPassword:"",
    };
    const signupSchema = Yup.object().shape({
            name: Yup.string().required("name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().required("Password is required")
      .min(6  , "Password Cannot be less than 6 characters"),
        confirmPassword: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref("password"), null], "Passwords must match"),
    });
  
    const navigate = useNavigate()

const formik = useFormik({
    initialValues: initialValues,
    validationSchema: signupSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const createUser = await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        if (createUser) {
 sendEmailVerification(auth.currentUser) 
          await addDoc(collection(db, "users"), {
            name: values.name,
            email: values.email,
            timestamp: Date.now(),
          });
          toast( "User has been created. Please Verified your Email through Spam Section in your Gmail Account")
          formik.resetForm();
          navigate ("/login")
        }
      } catch (error) {
       toast.error(error.message);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create an account </CardTitle>
          <CardDescription>
            Enter your details below to create your account 
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                name="name"
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  required
                  vlaue={formik.values.name}
                  onChange={formik.handleChange}
                />
              </div>
              {formik.errors.name&&formik.touched.name&&(
                <span className="fonttx">{formik.errors.name}</span>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                name="email"
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  required />

                {formik.errors.email&&formik.touched.email&&(
                  <span className="fonttx">{formik.errors.email}</span>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input name="password"id="password" type="password"   value={
                  formik.values.password
                } onChange={formik.handleChange}
                required/>
                {formik.errors.password&&formik.touched.password&&(
                  <span className="fonttx">{formik.errors.password}</span>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input 
                id="confirmPassword"
                  name="confirmPassword"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  type="password"
                />
                 {formik.errors.confirmPassword &&
                  formik.touched.confirmPassword && (
                    <span className="text-red-500 text-[12px]">
                      {formik.errors.confirmPassword}
                    </span>
                  )}
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button
           disabled={loading}
           type="submit"
            className="w-full"
          onClick={()=>{
            formik.submitForm()
          }
            
          }
          >
          {loading ? "Creating Account..." : "Create Account"}
           
          </Button>
          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link to="/login" className="underline cursor-pointer">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Signup; 