
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { AuthContext } from "@/context/auth-context"
import { studentcontext } from "@/context/student-context"
import { fechStudentBoughtCoursesService } from "@/services"
import { useContext, useEffect } from "react"
import Banner from '../../../assets/banner-img.png'
import { Button } from "@/components/ui/button"
import { Watch } from "lucide-react"
import { useNavigate } from "react-router-dom"
function studentCoursesPage(){
    const {auth} = useContext(AuthContext)
    const {studentBoughtCourses,setstudentBoughtCourses} = useContext(studentcontext)
    const navigate=  useNavigate()
    async function fetchstudentBoughtCourse() {
        const response = await fechStudentBoughtCoursesService(auth?.user?._id || auth?.user?.id)
         if(response?.success)
         {
            setstudentBoughtCourses(response?.data)
         }       

console.log(response);
        

    }
    useEffect(()=>{
        fetchstudentBoughtCourse()
    },[])
    return (
       <div className="p-4">
        <h1 className="text-3xl fond-bold mb-8">MY courses </h1>
         <div className="grid grid-col-1 md:grid-cols-3 lg:grid-col-4 gap-5">
              {
                studentBoughtCourses && studentBoughtCourses.length > 0 
                ? studentBoughtCourses.map(courseItem => (
               <Card key={courseItem?.id} className="flex flex-col">
               <CardContent className="p-4 flex-grow">
               <img
              src={courseItem?.courseImage || Banner}
              alt={courseItem?.title}
              className="h-52 w-full object-cover rounded-md mb-4"
            />
            <h3 className="font-bold mb-1">{courseItem.title}</h3>
            <p className="text-sm text-gray-700 mb-2">
            {courseItem?.instructoName?.toUpperCase()}
             </p>
             </CardContent>
             <CardFooter>
                <Button onClick={()=>navigate(`/course-progress/${courseItem?.courseId}`)} className='flex-1'>
                 <Watch className="mr-2 h-4 w-4 "/>
                 Start Watching
                </Button>
             </CardFooter>
           </Card>
        ))
      : <h1 className="text-3xl font-bold">No Courses Found</h1>
}

         </div>
       </div>
    )
}
export default studentCoursesPage