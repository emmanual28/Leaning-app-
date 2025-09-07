import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { courseCurriculumInitialFormData } from "@/config";
import {medioBulkUploadService, mediodelete, medioUpload}   from '../../../services/index'
import { InstructorContext } from "@/context/instructor-context";
import { useContext, useRef } from "react";
import MediaProgressBar from "@/components/media_progress-bar";
import VideoPlayer from "@/components/vedio-player";
import { Upload } from "lucide-react";

function CourseCurriculum(){
    const {courseCurriculumFormData ,setCourseCurriculumFormData ,mediaUploadProgress, setMediaUplaodProgress,mediaUploadProgressPercentage, setmediaUploadProgressPercentage} = useContext(InstructorContext)
     const bulkUploadInputRef = useRef(null)
 
    function handleNewLecture(){
        setCourseCurriculumFormData([
            ...courseCurriculumFormData,
            {
            ...courseCurriculumInitialFormData[0],
            
            }
        ])
        
    }
    function handleCourseTitleChange(event,currentIndex){
      let cpycourseCurriculumFormData = [...courseCurriculumFormData];
    console.log(cpycourseCurriculumFormData, 'cpycourseCurriculumFormData');
    cpycourseCurriculumFormData[currentIndex] = {
        ...cpycourseCurriculumFormData[currentIndex],
        title : event.target.value
    }
   setCourseCurriculumFormData(cpycourseCurriculumFormData)
    } 

    function handleFreePreviewChange(currentvalue,currentIndex){
         console.log(currentvalue,currentIndex);
         let cpycourseCurriculumFormData = [...courseCurriculumFormData];
          console.log(cpycourseCurriculumFormData, 'cpycourseCurriculumFormData');
          cpycourseCurriculumFormData[currentIndex] = {
           ...cpycourseCurriculumFormData[currentIndex],
            freePreview :currentvalue
    }
   setCourseCurriculumFormData(cpycourseCurriculumFormData)
    }
  async    function handleSingleLectureUpload(event , currentIndex) {
        console.log(event.target.files);
        const selectedFile = event.target.files[0];
        if(selectedFile) {
            const VedioFormData = new FormData();
            VedioFormData.append('file',selectedFile) 
             try {
                setMediaUplaodProgress(true);
                const respoanse =  await medioUpload(VedioFormData,setmediaUploadProgressPercentage)
                if(respoanse.success){
                    let cpycourseCurriculumFormData = [...courseCurriculumFormData]

                     cpycourseCurriculumFormData[currentIndex]={
                    ...cpycourseCurriculumFormData[currentIndex],
                        videoUrl : respoanse?.data?.url,
                          public_id : respoanse.data.public_id,
               
          
                   
                  };
                   
                  setCourseCurriculumFormData([...cpycourseCurriculumFormData]);

                   setMediaUplaodProgress(false);

                
                }
     
                  console.log(respoanse);
              
        
                
              
                
             
                
             } catch (error) {
                console.log(error);
                
             }
             
        }
                  console.log(courseCurriculumFormData); 
     }

    async function handelReplaceVedio(currentIndex)  {
        let cpycourseCurriculumFormData = [...courseCurriculumFormData]
        const getcurrentvedioPublicId =cpycourseCurriculumFormData[currentIndex].public_id;
        const DeleteCurrentMediaResponse = await mediodelete(getcurrentvedioPublicId);
        console.log(DeleteCurrentMediaResponse,'delte login to check that it ');
        if(DeleteCurrentMediaResponse?.succes){
            cpycourseCurriculumFormData[currentIndex] = {
                ...cpycourseCurriculumFormData[currentIndex],
                videoUrl : "" ,
                public_id : "" ,

            }
        }
        setCourseCurriculumFormData(cpycourseCurriculumFormData)
        
    }
    console.log(courseCurriculumFormData);
    
    
    function iscourseValidate(){
        return courseCurriculumFormData.every(item=>{
            return item && typeof item === 'object' &&
            item.title && item.title.trim() !== "" &&
            item.videoUrl && item.videoUrl.trim() !== ""
            
        })
    }
 function handleopenBulkUpload(){
    bulkUploadInputRef.current?.click()
 }  

function areAllCourseCurriculamFormObjectDataEmpty(arr){
    return arr.every((obj)=>{
        return Object.entries(obj).every(([key,value])=>{
            if(typeof value === 'boolean'){
                return true 
            }
            return value === ''
        })
    })

}

 async function handlemediaBulkUpload(event) {
    const selectedFile = Array.from(event.target.files)
    const bulkFormData = new FormData()
    selectedFile.forEach(fileItem=> bulkFormData.append('files',fileItem))
  try {
    setMediaUplaodProgress(true);
    const response = await medioBulkUploadService(bulkFormData,setmediaUploadProgressPercentage)
     console.log(response,'bulk');
     let cpycoursecurriculamFormData = areAllCourseCurriculamFormObjectDataEmpty(courseCurriculumFormData)
     ? [] : [...courseCurriculumFormData]
     cpycoursecurriculamFormData =[
        ...cpycoursecurriculamFormData,
        ...response?.data.map((item,index)=>({
            videoUrl : item?.url,
            public_id : item?.public_id
            ,
            title : `Lecture ${cpycoursecurriculamFormData.length + (index+1)}`,

            freePreview  : false
        }))
     ]
     setCourseCurriculumFormData(cpycoursecurriculamFormData)
     setMediaUplaodProgress(false)
  } catch (error) {
    console.log(error);
    
    
  }
    
 } 
 async function handleDeleteLecture(currentIndex) {
    let cpycoursecurriculamFormData =[...courseCurriculumFormData]
    console.log(cpycoursecurriculamFormData[currentIndex]);
    const getCurrentSelectedVediopublicId = cpycoursecurriculamFormData[currentIndex].public_id;
    const response = await  mediodelete(getCurrentSelectedVediopublicId);
    if(response?.success){
        cpycoursecurriculamFormData = cpycoursecurriculamFormData.filter((_,index)=> index !== currentIndex);
        setCourseCurriculumFormData(cpycoursecurriculamFormData)
    }
    
 }
    
    return (
    <Card>
        <CardHeader className='flex flex-row justify-between'>
            <CardTitle>Create Course Curriculam </CardTitle>
         <div>
           <Input
           type="file"
           ref={bulkUploadInputRef}
           accept = 'video/*'
           multiple
           className='hidden'
           id="bulk-media-upload"
           onChange={handlemediaBulkUpload}

           /> 
           <Button as='label' htmlFor='bulk-media-upload' variant='outline'  className='cursor-pointer' onClick={handleopenBulkUpload}>
            <Upload className='w-4 h-5 mr-2 '/>
            Bulk Upload 
           </Button>
        </div>   
        </CardHeader>
          <CardContent>
         <Button onClick={handleNewLecture} disabled={!iscourseValidate() || mediaUploadProgress}>Add lecture </Button>
         {
           mediaUploadProgress ? 
           <MediaProgressBar
           isMediaUploading={mediaUploadProgress}
           Progress={mediaUploadProgressPercentage}
           /> : null
         }
         <div className="mt-4 space-y-4">
        {
             courseCurriculumFormData.map((curriculumItem,index)=>(
                <div className="border p-5 rounded-md ">
                    <div className="flex gap-5 items-center">
                        <h3 className='font-semibold'>Lecture {index+1}</h3>
                        <input
                          name={`title ${index+1}`}
                          placeholder="Enter Lecture Title "
                          className='max-w-96'
                           onChange={(event)=> handleCourseTitleChange(event,index)}
                           value={courseCurriculumFormData[index]?.title}
                        />
                        <div className="flex items-center space-x-2 ">
                       <Switch
                         onCheckedChange={(value) =>handleFreePreviewChange(value,index)  }
                         checked = {courseCurriculumFormData[index]?.freePreview}
                         id = {`freePreview ${index+1}`}
                       
                       /> 
                       <Label htmlFor={`freePreview ${index+1}`}>Free preview </Label>

                        </div>

                    </div>
                    <div className='mt-6'>
                        {
                            courseCurriculumFormData[index]?.videoUrl ? (
                             <div className="flex gap-3">
                           <VideoPlayer
                                 url={courseCurriculumFormData[index]?.videoUrl}
                                 width="450px"
                                 height="200px"
                           />
                            <Button onClick={()=>handelReplaceVedio(index)}> Replace Vedio </Button>
                            <Button onClick={()=>handleDeleteLecture(index)} className='bg-red-900'>Delete Lecture </Button>
                         </div> ) : (
                         
                         <Input type='file'  accept="video/*" className='mb-4' onChange={(event)=> handleSingleLectureUpload(event,index)} />
                      
                        )}
                             
                        </div>
                        
                      
                    
                </div>
             ))
        }
        
         </div>



        

        </CardContent>
    </Card>
    );

}
export default CourseCurriculum
  // this is the demo vedios 