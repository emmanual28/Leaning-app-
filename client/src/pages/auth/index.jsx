import CommonForm from "@/components/common-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { signinFormControls, signUpFormControls } from "@/config"
import { AuthContext } from "@/context/auth-context"
import { GraduationCap } from "lucide-react"
import { useContext, useState } from "react"
import { Link } from "react-router-dom"

function Authpage() {

     const [activeTab,setActiveTab] = useState('signin')
     const {
        signInFormdata,setSignInFormdata,
     signupFormdata,setSignupFormdata,handleRegisterUser,handleLogin
     } = useContext(AuthContext)
     function handleTabchange(value){
        setActiveTab(value)
     }
     function checkIfsignInFormIsvalid(){
        return  signInFormdata && signInFormdata.userEmail !== '' && signInFormdata.password !== ''
     }
     console.log(signInFormdata);
     console.log(signupFormdata);
    return   <div className="flex flex-col min-h-screen">
     <header className="px-4 lg:px-6 h-14 flex items-center border-b">
     <Link to={'/'} className="flex items-center justify-center">
  <GraduationCap className="h-8 w-8 mr-4"/>
  <span className="font-extrabold text-xl ">GC club</span>
    </Link>
     </header>
     <div className="flex items-center justify-center min-h-screen bg-background">
      <Tabs
      value={activeTab}
      defaultValue='signin'
      onValueChange = {handleTabchange}
      className='w-full max-w-md'
      >

      <TabsList className='grid w-full grid-cols-2 '>
        <TabsTrigger value='signin'>sign in </TabsTrigger>
        <TabsTrigger value='signup'>sign up </TabsTrigger>
      </TabsList>
     
        <TabsContent value='signin'>{

      <Card className='p-6 space-y-4 '>
        <CardHeader>
            <CardTitle>Sign in to your account </CardTitle>
            <CardDescription>
                Enter Your Email and Password to acesss your account 
            </CardDescription>
        </CardHeader>
        <CardContent className='space-y-2'>
            <CommonForm 
              formcontrol={signinFormControls} 
              buttontext={'Sign In '}
              formDate={signInFormdata}
              setFormData={setSignInFormdata}
              isButtonDisabled={!checkIfsignInFormIsvalid()}
               handleSubmit={handleLogin}
            />
        </CardContent>

      </Card>
 
         }

</TabsContent>
      <TabsContent value='signup'> 
      
      <Card className='p-6 space-y-4 '>
        <CardHeader>
            <CardTitle>Create a New Account  </CardTitle>
            <CardDescription>
                Enter Your Details To get Start 
            </CardDescription>
        </CardHeader>
        <CardContent className='space-y-2'>
            <CommonForm 
              formcontrol={signUpFormControls} 
              buttontext={'Sign up '}
              formDate={signupFormdata}
              setFormData={setSignupFormdata}
              handleSubmit={handleRegisterUser}
            
            />
        </CardContent>

      </Card>
        
        
         </TabsContent>



      </Tabs>
     </div>

    </div>
}
 export default Authpage 