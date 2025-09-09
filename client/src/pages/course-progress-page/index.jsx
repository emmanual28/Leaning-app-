import { Button } from "@/components/ui/button"
import { DialogDescription, DialogHeader, DialogTitle ,Dialog,DialogContent} from "@/components/ui/dialog"
import { AuthContext } from "@/context/auth-context"
import { studentcontext } from "@/context/student-context"
import { GetCurrentCourseProgressService, markLectureAsViewedService } from "@/services"
import { ChevronLeft, ChevronRight, Check, Play } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import ReactConfetti from "react-confetti"
import { useNavigate, useParams } from "react-router-dom"
import Vedioplayer from "@/components/vedio-player"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

function StudentViewCourseProgressPage(){
 const navigate = useNavigate()
 const {auth} = useContext(AuthContext)
 const {studentcurrentCourseProgress,setstudentcurrentCourseProgress} = useContext(studentcontext)
 const [currentLecture ,setCurrentLecture] = useState(null)
 const  [showCoruseComplteDiolog,setshowCoruseComplteDiolog] = useState(false)
 const [lockedSate ,setlockedSate] = useState(false)
 const [showconfetti ,setshowconfetti] = useState(false)
 const [issidebarOpen ,setissidebarOpen] = useState(true)
 const {id} = useParams()
  async function fetchCurrentcourseProgress(){
    console.log('=== DEBUGGING COURSE PROGRESS ===');
    console.log('User ID:', auth?.user?._id || auth?.user?.id);
    console.log('Course ID:', id);

    const response =  await GetCurrentCourseProgressService(auth?.user?._id || auth?.user?.id , id)
    console.log('Full API Response:', response);
    console.log('Response Success:', response?.success);
    console.log('Response Data:', response?.data);

    if(response?.success){
        console.log('Is Purchased:', response?.data?.ispurchased);

        if(!response?.data?.ispurchased){
            console.log('Course not purchased - setting locked state');
            setlockedSate(true)
        } else {
            // console.log('Course Details:', response?.data?.courseDetails);
            // console.log('Curriculum:', response?.data?.courseDetails?.curriculum);
            // console.log('Curriculum Length:', response?.data?.courseDetails?.curriculum?.length);

            setstudentcurrentCourseProgress({
                 courseDetails : response?.data?.courseDetails,
                 progress : response?.data?.progress,
            })

            console.log('Course Completed Status:', response?.data?.completed);

            if(response?.data?.completed){
                console.log('Course marked as completed - showing completion dialog');
                setCurrentLecture(response?.data?.courseDetails?.curriculum[0])
                setshowCoruseComplteDiolog(true)
                setshowconfetti(true)
                // Don't return early - let user still access the course content
                // return
            }

            // Always set the first lecture as default
            if(response?.data?.courseDetails?.curriculum?.length > 0){
                const firstLecture = response?.data?.courseDetails?.curriculum[0];
               
                setCurrentLecture(firstLecture)
            } else {
                
            }
          }
    } else {
        console.log('API call failed:', response);
    }
  }

  // Function to handle when a lecture is completed
  async function handleLectureComplete() {
    if (!studentcurrentCourseProgress?.courseDetails?.curriculum || !currentLecture) return;

    // Mark current lecture as viewed
    try {
      const response = await markLectureAsViewedService(
        auth?.user?._id || auth?.user?.id,
        studentcurrentCourseProgress?.courseDetails?._id,
        currentLecture._id
      );

      if (response?.success) {
        // Update the progress in state
        setstudentcurrentCourseProgress(prev => ({
          ...prev,
          progress: response.data.lectureProgress
        }));

        // Check if course is completed
        if (response.data.completed) {
          setshowCoruseComplteDiolog(true);
          setshowconfetti(true);
          return;
        }

        // Move to next lecture if available
        const currentIndex = studentcurrentCourseProgress.courseDetails.curriculum.findIndex(
          lecture => lecture._id === currentLecture?._id
        );

        if (currentIndex < studentcurrentCourseProgress.courseDetails.curriculum.length - 1) {
          const nextLecture = studentcurrentCourseProgress.courseDetails.curriculum[currentIndex + 1];
          setCurrentLecture(nextLecture);
        }
      }
    } catch (error) {
      console.error('Error marking lecture as viewed:', error);
    }
  }

  useEffect(()=>{
    fetchCurrentcourseProgress()
  },[id])
 return  <div className="flex flex-col h-screen bg-[#1c1d1f] text-white">
    {
        showconfetti && <ReactConfetti/>
    }
           <div className="flex items-center justify-between p-4 bg-[#1c1d1f] border-b border-gray-700">
              <div className="flex items-center space-x-4">
                <Button onClick={()=>navigate('/student-courses')} className='text-black' variant='ghost' size="sm" >
                    <ChevronLeft className="h-4 w-4 mr-2"/>
                     Back to My Courses Page
                </Button>
                <h1 className="text-lg font-bold hidden md:block">
                  {studentcurrentCourseProgress?.courseDetails?.title}
                </h1>
              </div>
              <Button onClick={() => setissidebarOpen(!issidebarOpen)}>
                {
                    issidebarOpen?
                    <ChevronRight className="h-5 w-5"/> : <ChevronLeft className="h-5 w-5"/>
                }
              </Button>
           </div>
           <div className="flex flex-1 overflow-hidden">
              <div className={`flex-1 ${issidebarOpen ? 'mr-[400px]' : ''} transition-all duration-300`}>
                {currentLecture?.videoUrl ? (
                  <Vedioplayer
                     width="100%"
                     height="500px"
                     url={currentLecture?.videoUrl}
                     onLectureComplete={handleLectureComplete}
                     progressData={currentLecture}
                   />
                ) : (
                  <div className="flex items-center justify-center h-full bg-gray-800 m-4 rounded">
                    <div className="text-center p-8">
                      <p className="text-xl mb-4">No video available for this lecture</p>
                      <div className="text-sm text-gray-400 space-y-2">
                        <p><strong>Current Lecture:</strong> {currentLecture?.title || "None selected"}</p>
                        <p><strong>Lecture ID:</strong> {currentLecture?._id || "No ID"}</p>
                        <p><strong>Video URL:</strong> {currentLecture?.videoUrl || "No URL provided"}</p>
                        <p><strong>Course ID:</strong> {studentcurrentCourseProgress?.courseDetails?._id || "No course ID"}</p>
                      </div>
                    </div>
                  </div>
                )}
                <div className="p-6 bg-[#1c1d1f]">
                    <h2 className="text-2xl font-bold mb-2">{currentLecture?.title}</h2>
                </div>
              </div>
           </div>
             <div className={`fixed top-[64px] right-0 bottom-0 w-[400px] bg-[#1c1d1f] border-l border-gray-700 transition-all duration-300 ${issidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <Tabs defaultValue="course-content" className="h-full flex flex-col">
                    <TabsList className='grid w-full grid-cols-1 p-0 h-14'>
                        <TabsTrigger value="course-content" className="data-[state=active]:bg-white text-white rounded-none h-full">
                            Course Content
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="course-content">
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-4">Course Content</h3>
                            {studentcurrentCourseProgress?.courseDetails?.curriculum?.map((lecture, index) => {
                                const isViewed = studentcurrentCourseProgress?.progress?.find(
                                    progressItem => progressItem.lectureId === lecture._id
                                )?.viewed;

                                return (
                                    <div
                                        key={index}
                                        className={`p-3 mb-2 rounded cursor-pointer transition-colors flex items-center space-x-3 ${
                                            currentLecture?._id === lecture._id
                                                ? 'bg-blue-600'
                                                : 'bg-gray-800 hover:bg-gray-700'
                                        }`}
                                        onClick={() => setCurrentLecture(lecture)}
                                    >
                                        {isViewed ? (
                                            <Check className="h-4 w-4 text-green-500" />
                                        ) : (
                                            <Play className="h-4 w-4 text-gray-400" />
                                        )}
                                        <div>
                                            <h4 className="font-semibold">{lecture.title}</h4>
                                            <p className="text-sm text-gray-400">Lecture {index + 1}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </TabsContent>
                    <TabsContent value="overview" className='flex-1 overflow-hidden'> 
                       <ScrollArea className='h-full'>
                        <div className="p-4">
                            <h3 className="text-lg font-bold mb-4">About This Course </h3>
                            <p>{studentcurrentCourseProgress?.courseDetails?.description}</p>
                        </div>
                       </ScrollArea>


                  </TabsContent>
                        
                </Tabs>
             </div>
            <Dialog open={lockedSate}>
                <DialogContent className="sm:w-[425px]">
                    <DialogHeader>
                    <DialogTitle>
                        Your Can View THIS PAGE 
                    </DialogTitle>
                    <DialogDescription>
                        You Need To Purchase This Course To View This Page 
                    </DialogDescription>
                    </DialogHeader>

                </DialogContent>
            </Dialog>
            <Dialog open={showCoruseComplteDiolog}>
                <DialogContent className="sm:w-[425px]">
                    <DialogHeader>
                    <DialogTitle>
                        Congratulation You Have Completed This Course
                    </DialogTitle>
                    <DialogDescription className='flex flex-col gap-3'>
                        You Have Completed This Course
                        <div className="flex gap-3 mt-4">
                            <Button onClick={() => setshowCoruseComplteDiolog(false)}>
                                Continue Watching
                            </Button>
                            <Button onClick={() => navigate('/student-courses')} variant="outline">
                                My Courses
                            </Button>
                        </div>
                    </DialogDescription>
                    </DialogHeader>

                </DialogContent>

            </Dialog>
         </div>
}

export default StudentViewCourseProgressPage