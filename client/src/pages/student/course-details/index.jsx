import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import VideoPlayer from "@/components/vedio-player"
import { AuthContext } from "@/context/auth-context"
import { studentcontext } from "@/context/student-context"
import { checkCoursePurchaseInfo, createPaymentService, fechStudentCourseViewCourseDetailsService } from "@/services"
import Banner from  '../../../assets/banner-img.png'
import { CheckCircle, Globe, Lock, PlayCircle } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom"
import StudentViewCourseProgressPage from "@/pages/course-progress-page"

function StudentviewCourseDetailsPAge() {

    const {currentcourseDetails,setcurrentcourseDetails,StudentviewCourseDetails,setStudentviewCourseDetails,loading,setLoadingState} = useContext(studentcontext)
    const {auth} = useContext(AuthContext)
     const [displayCurrentvideoFreePreview, setdisplayCurrentvideoFreePreview]  = useState(null)
     const [ShowFreePreviewDialog, setShowFreePreviewDialog]  = useState(false)
     const [approvalurl,setapprovalurl] =useState('')
     const navigate = useNavigate()
    const {id} = useParams()
      const Location = useLocation()
async function fechStudentCourseViewCourseDetails(){
  const checkcoursePurchaseInfo = await checkCoursePurchaseInfo(currentcourseDetails,auth?.user?._id || auth?.user?.id)
if(checkcoursePurchaseInfo?.success){
  if(checkcoursePurchaseInfo?.data){
    navigate(`/course-progress/${currentcourseDetails}`)
    return 
  } 
}
  
    const response = await fechStudentCourseViewCourseDetailsService(currentcourseDetails)
    
    if(response?.success){
      setStudentviewCourseDetails(response?.data)
      setLoadingState(false)
     
    } else {
        setStudentviewCourseDetails(null)
      setLoadingState(false)

    }
    
} 
function  handleSetFreePreview(getcurrentVideoInfo){
    console.log(getcurrentVideoInfo);
    setdisplayCurrentvideoFreePreview(getcurrentVideoInfo?.videoUrl
        )
    
}
async function handlecreatepayment(){
   const paymentPayload = {
    userId :  auth?.user?._id || auth?.user?.id,
    userName : auth?.user?.userName,
    userEmail :  auth?.user?.userEmail,
    oderStatus : 'pending',
     paymentMethod : 'paypal',
     paymentStatus : '' ,
     oderDate : new Date(),
    paymentId : '',
    payerId: '',
    instructorId  :StudentviewCourseDetails?.instructorId,
    instructoName : StudentviewCourseDetails?.instructoName,
    // courseImage : StudentviewCourseDetail?.image,
  
    courseTitle : StudentviewCourseDetails?.title,
    courseId : StudentviewCourseDetails?.id ||  StudentviewCourseDetails?._id , 
    CoursePricing  : StudentviewCourseDetails?.pricing
    
   }
   console.log(paymentPayload);
   const response = await createPaymentService(paymentPayload);
   if(response.success) {
    sessionStorage.setItem('currentOderId' ,JSON.stringify(response?.data?.oderId))
    setapprovalurl(response?.data?.approvelUrl)
   }
}
    useEffect(()=>{
if(displayCurrentvideoFreePreview !== null ) setShowFreePreviewDialog(true) 
    },[displayCurrentvideoFreePreview])   
    useEffect(()=>{
    if(currentcourseDetails !== null) fechStudentCourseViewCourseDetails()
     },[currentcourseDetails])


    useEffect(()=>{
     if(id) setcurrentcourseDetails(id)
    },[id])

      useEffect(()=>{
         if(!Location.pathname.includes('course/details')){
        setStudentviewCourseDetails(null),setcurrentcourseDetails(null),setcoursePurchaseId(null)
         }
      },[Location.pathname])
if(loading) return <Skeleton/>


if(approvalurl  !== ''){
  window.location.href= approvalurl;
}
  
const getIndexOfFreePreviewUrl = StudentviewCourseDetails !== null ? 
StudentviewCourseDetails?.curriculum.findIndex(item=>item.freePreview) 
: -1 
console.log(getIndexOfFreePreviewUrl,StudentviewCourseDetails?.curriculum[getIndexOfFreePreviewUrl],'Emmanual');


    return <div className='container mx-auto p-4'>
            <div className="bg-gray-900 text-white p-8 rounded-t-lg">
              <h1 className="text-3xl fond-bold mb-4 uppercase">{StudentviewCourseDetails?.title}</h1>
              <p className="text-xl uppercase">{StudentviewCourseDetails?.subtitle}</p>
               <div className="flex items-center space-x-4 mt-2 text-sm uppercase ">
                <span>Created By {StudentviewCourseDetails?.instructoName}</span>
                <span>Created On {StudentviewCourseDetails?.date.split('T')[0]}</span>
                <span className="flex items-center uppercase">
                    <Globe className="mr-1 h-4 w-4  "/>
                    {StudentviewCourseDetails?.primaryLanguage}
                </span>
                <span>
                   {StudentviewCourseDetails?.student.length}{' '}
                     {StudentviewCourseDetails?.student.length <= 1 ? 'student' : 'students'}
               </span>
               </div>
               </div>
               <div className="flex flex-col md:flex-row gap-8 mt-8 ">
                  <main className="flex-grow">
                     <Card className='mb-8'>
                      <CardHeader>
                        <CardTitle>what you will Lear </CardTitle>
                      </CardHeader>
                      <CardContent>
                      <ul className="grid grid-col-2 md:grid-col-2 gap-2">
                            {
                                StudentviewCourseDetails?.objectives.split(',').map((objectives,index)=>
                                <li key={index} className="flex items-start ">
                                    <CheckCircle className="mr-2 h-5  w-5 text-green-500 "/>
                                    <span>{objectives}</span>
                                </li>
                                )
                            }
                        </ul>
                      </CardContent>
                     </Card>
                     <Card className='mb-8'>
                      <CardHeader>
                        <CardTitle>Course Curriculum  </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {
                        StudentviewCourseDetails?.curriculum?.map((curriculumItem,index)=>(
                            <li className={`${curriculumItem?.freePreview ? 'cursor-pointer' : 'cursor-not-allowed'} flex items-center mb-4 `}
                             onClick={curriculumItem?.freePreview ?  ()=>handleSetFreePreview(curriculumItem) : null}>
                                {
                                    curriculumItem?.
                                    freePreview ? 
                                    <PlayCircle className="mr-2 h-4 w-4 "/> : <Lock className="mr-2 h-4 w-4 "/>
                                }
                                <span>{curriculumItem.title}</span>
                            </li>
                        ))
                        }
                      </CardContent>
                      </Card>
                  </main>
                  <aside className="w-full md:[500px] ">
                   <Card className='sticky top-4 '>
                     <CardContent className='p-6'>
                         <div className="aspect-video mb-4 rounded-lg flex items-center justify-center">
                            <VideoPlayer
                            url={
                               getIndexOfFreePreviewUrl !== -1 ? 
                               StudentviewCourseDetails?.curriculum[getIndexOfFreePreviewUrl].videoUrl : ''
                            
                                }
                             width="450px"
                             height="200px"
                            
                            />

                     
                         </div>
                         <div className="mb-4 ">
                            <span className="text-3xl font-bold ">${StudentviewCourseDetails?.pricing}</span>

                         </div>
                         <Button onClick={handlecreatepayment} className='w-full'>
                            Buy now 
                         </Button>
                     </CardContent>
                   </Card>
                  </aside>
               </div>
               <Dialog open={ShowFreePreviewDialog} onOpenChange={()=>{
                setShowFreePreviewDialog(false)
                setdisplayCurrentvideoFreePreview(null);

               }} >
      
      <DialogContent >
        <DialogHeader>
          <DialogTitle>Course Preview </DialogTitle>
         
        </DialogHeader>
        <div className="aspect-video mb-4 rounded-lg flex items-center justify-center">
                            <VideoPlayer
                            url={
                              displayCurrentvideoFreePreview
                                }
                             width="450px"
                             height="200px"
                            
                            />
                         </div>

                         <div className="flex flex-col gap-2">
  {StudentviewCourseDetails?.curriculum
    ?.filter(item => item.freePreview)
    .map((filteredItem, index) => (
      <p onClick={()=>handleSetFreePreview(filteredItem)} key={index} className="cursor-pointer text-[16px] font-medium">
        {filteredItem.title}
      </p>
    ))}
</div>
               
        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
             
    </div>
}
export default StudentviewCourseDetailsPAge

