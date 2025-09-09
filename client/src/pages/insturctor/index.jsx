import InstructorCourse from "@/components/instructorview/course"
import InstructorDashboard from "@/components/instructorview/dasboed"
import { Button } from "@/components/ui/button"
import { Tabs } from "@/components/ui/tabs"
import { AuthContext } from "@/context/auth-context"
import { InstructorContext } from "@/context/instructor-context"
import { TabsContent } from "@radix-ui/react-tabs"
import { BarChart, Book, Icon, LogOut } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import {fechInstructorCourseListService} from '../../services/index'
function InstructorDashboardPage(){
const [activetab , setActiveTabs] = useState('dashbord')
const {resetCredential} = useContext(AuthContext)
const{instructorCourseList,SetinstructorCourseList}=useContext(InstructorContext)
async function fetchAllCourses(){
    const Response = await fechInstructorCourseListService()
    console.log(Response);
    if(Response?.success){
        SetinstructorCourseList(Response?.data)
    }
}
useEffect(()=>{
fetchAllCourses()
},[])
    const menuItem = [
        {
            icon : BarChart,

            label : "Dashboard",
            value : "dashbord",
            component :  <InstructorDashboard listofCourses={instructorCourseList}/>

        },
        {
            icon : Book,
            label : 'course',
            value : "course",
            component : <InstructorCourse listofCourses={instructorCourseList}/>

        } ,
        {
            icon : LogOut,
            label : "Logout",
            value : "logout",
            component : null ,

        }  
    ]
    function handleLogout(){
       resetCredential();
       sessionStorage.clear()
    }

    return <div className="flex h-full  min-h-screen bg-gray-100"> 
    <aside className="w-64 bg-white shadow-md hidden md:block">
   <div className="p-4">
   <h2 className="text-2xl font-bold mb-4">Instrucor   veiw </h2>
   <nav>  {
          menuItem.map (menuItem=> 
          <Button
           className='w-full justify-start mb-2'
           key={menuItem.value} 
           variant = {activetab === menuItem.value ? "secondary" : "ghost"}
           onClick={
            menuItem.value === 'logout' 
              ? handleLogout 
              : () => setActiveTabs(menuItem.value)
          }
          >
            <menuItem.icon className="mr-2 h-4 w-4 "/>
            {menuItem.label}
          </Button> 

          )  
   
          }
</nav>
   </div>
    </aside>
    <main className="flex-1 p-8 overflow-y-auto">
     <div className="maxw-7xl mx-auto">
    <h1 className="text-3xl font-bold mb-8"> DashBaord </h1>
    <Tabs value={activetab} onValueChange={setActiveTabs}>
        {
            menuItem.map(menuItem=> <TabsContent value={menuItem.value}>
                {
                    menuItem.component !== null ? menuItem.component : null
                }
            </TabsContent>)
        }

    </Tabs>
     </div>
     
    </main>
     </div>

} 
export default InstructorDashboardPage 