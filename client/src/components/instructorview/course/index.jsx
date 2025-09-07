import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
    Table, 
    TableCaption, 
    TableHeader, 
    TableRow, 
    TableHead, 
    TableBody, 
    TableCell 
} from "@/components/ui/table";
import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config";

import { InstructorContext } from "@/context/instructor-context";
import { Delete, Edit } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

function InstructorCourse({listofCourses}) {
    const navigate= useNavigate()
    const {  SetCurrentEditedCourseID,setCourseLandingFormData,setCourseCurriculumFormData} = useContext(InstructorContext)
    return (
        <Card>
            <CardHeader className='flex justify-between flex-row items-center'>
                <CardTitle className='text-3xl font-extrabold'>All Courses</CardTitle>
                 <Button onClick={()=>{
                  SetCurrentEditedCourseID(null)
                  setCourseLandingFormData(courseLandingInitialFormData)
                  setCourseCurriculumFormData(courseCurriculumInitialFormData)
                  navigate('/instructor/create-new-course')
                  
                 }} className='p-6'>Create New  Course </Button>
            </CardHeader>
            <CardContent>
                <div className='overflow-x-auto'>
                <Table>
  <TableCaption></TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead >Course </TableHead>
      <TableHead>Student </TableHead>
      <TableHead>Revenue</TableHead>
      <TableHead className="text-right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {

      listofCourses && listofCourses.length > 0 ?
      listofCourses.map(course=>

        <TableRow>
      <TableCell className="font-medium">{course?.title}</TableCell>
      <TableCell>{course?.student?.length}</TableCell>
      <TableCell>${course?.pricing}</TableCell>
      <TableCell className="text-right">
        <Button onClick={()=>{
          
          navigate(`/instructor/edit-course/${course?._id}`)
          
          
          // remember this id if any eror happen 
        }} variant='ghost' size='sm' className='mr-2'>
            <Edit className="h-6 w-6 "/>
        </Button>
        <Button variant='ghost' size='sm' className='mr-2'>
            <Delete className="h-6 w-6 "/>
        </Button>
      </TableCell>
    </TableRow>
      ) : null
    }
    
  </TableBody>
</Table>
                </div>
            </CardContent>
        </Card>
    );
}

export default InstructorCourse;