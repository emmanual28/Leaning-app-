import CourseCurriculum from "@/components/instructorview/add-new-course/course-curriculum";
import CourseLading from "@/components/instructorview/add-new-course/course-landing";
import CourseSetting from "@/components/instructorview/add-new-course/course-setting";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import { addnewCourseService ,fechInstructorCourseDetailsService, updatecoursebyidservice} from "@/services";
import { TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
function AddNewCoursePage(){
const {courseLandingFormData,courseCurriculumFormData,setCourseLandingFormData,setCourseCurriculumFormData,currentEditedCourseID , SetCurrentEditedCourseID} = useContext(InstructorContext)
const {auth} = useContext(AuthContext)
const Navigate = useNavigate()
const params = useParams()
console.log(params);

function isEmpty(value){
  if(Array.isArray(value)){
    return value.length === 0
  }
  return value === ''|| value === null || value === undefined
}
  function ValidateFormData(){
    for(const key in courseLandingFormData ){
      if(isEmpty(courseLandingFormData[key])){
        return false
      }
 
    }
    let hasFreePreview =false;
    for(const item of courseCurriculumFormData){
      if(isEmpty(item.title) || isEmpty(item.videoUrl) || isEmpty(item.public_id)){
        return false
      }
        if(item.freePreview){
          hasFreePreview = true // found atelast one free preview 
        }
    }
    return hasFreePreview
  }
  async  function handlecreateCourse(){
    const coursefinalFormData = {


      instructorId : auth?.user?._id || auth?.user?.id,
    instructoName : auth?.user?.userName,
    date : new Date(),
   
       ...courseLandingFormData,
     student : [{
       
     }
     ],
     curriculum : courseCurriculumFormData,
     isPublised : true,
    }
    const response =
    currentEditedCourseID !== null ? await updatecoursebyidservice(currentEditedCourseID, coursefinalFormData) : 
    await addnewCourseService(coursefinalFormData)
    if(response.success){
      
      setCourseCurriculumFormData(courseCurriculumInitialFormData)
      setCourseLandingFormData(courseLandingInitialFormData)
      Navigate(-1)
      SetCurrentEditedCourseID(null)
      alert('Course created successfully!')
    } else {
      alert('Failed to create course')
    
    }
    console.log(coursefinalFormData,'coursefinalFormData');
    
  }
  async function fetchCurrentCourseDetails(){
    const response = await fechInstructorCourseDetailsService(currentEditedCourseID)
    console.log(response,'response');
    if(response?.success){
      const setCourseFormData = Object.keys(courseLandingInitialFormData) .reduce((acc,key)=>{
        acc[key] =response?.data[key] || courseCurriculumInitialFormData[key]
        return acc
      },{})
      console.log(setCourseFormData, response?.data,'setCourseFormData');
      setCourseLandingFormData(setCourseFormData)
      setCourseCurriculumFormData(response?.data?.curriculum)
    }
  }

   useEffect(()=>{
    
    if(currentEditedCourseID !== null) fetchCurrentCourseDetails(currentEditedCourseID)
    
   },[currentEditedCourseID])
  useEffect(()=>{
if(params?.icourseId) SetCurrentEditedCourseID(params?.icourseId)
  },[params?.icourseId])
    return (
        <div className='container mx-auto p-6'>
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 sm:mb-0 text-gray-800">
            Create a New Course
          </h1>
          <Button disabled={!ValidateFormData} onClick={handlecreateCourse} className='bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm tracking-wide px-6 py-2 rounded shadow-md'>
            Submit
          </Button>
        </div>
      
        {/* Card */}
        <Card className='shadow-lg rounded-lg'>
          <CardContent>
            <div className='p-4'>
              <Tabs defaultValue='curriculum' className='space-y-4'>
                <TabsList className='bg-gray-100 rounded-md p-1 flex space-x-1'>
                  <TabsTrigger value="curriculum" className='flex-1 text-center py-2 rounded-md hover:bg-blue-50'>
                    Curriculum
                  </TabsTrigger>
                  <TabsTrigger value="Course Landing Page" className='flex-1 text-center py-2 rounded-md hover:bg-blue-50'>
                    Course Landing Page
                  </TabsTrigger>
                  <TabsTrigger value="Settings" className='flex-1 text-center py-2 rounded-md hover:bg-blue-50'>
                     Settings
                  </TabsTrigger>
                </TabsList>
            <TabsContent value="curriculum">
              <CourseCurriculum/>
            </TabsContent>

            <TabsContent value="Course Landing Page" >
             <CourseLading/>
            </TabsContent>
            <TabsContent   value="Settings" >
             <CourseSetting/>
            </TabsContent>
                
              </Tabs>
            </div>
          </CardContent>
        </Card>
      </div>
    );

} 
export default AddNewCoursePage