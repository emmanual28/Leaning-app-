import { createContext, useState } from "react";
import { courseCurriculumInitialFormData, courseLandingInitialFormData } from "@/config";

export const InstructorContext = createContext(null);

export default function InstructorProvider({ children }) {
    const [courseLandingFormData, setCourseLandingFormData] = useState(courseLandingInitialFormData);
    const [courseCurriculumFormData ,setCourseCurriculumFormData] = useState(courseCurriculumInitialFormData) ;
   const [mediaUploadProgress, setMediaUplaodProgress]   = useState(false) ;
   const [mediaUploadProgressPercentage, setmediaUploadProgressPercentage] =  useState(0)
   const [instructorCourseList,SetinstructorCourseList] = useState([])
   const [currentEditedCourseID , SetCurrentEditedCourseID] = useState(null)
    return ( 
        <InstructorContext.Provider value={{ courseLandingFormData, setCourseLandingFormData ,courseCurriculumFormData ,setCourseCurriculumFormData ,mediaUploadProgress, setMediaUplaodProgress,mediaUploadProgressPercentage, setmediaUploadProgressPercentage,instructorCourseList,SetinstructorCourseList,currentEditedCourseID,SetCurrentEditedCourseID}}>
            {children}
        </InstructorContext.Provider>
    );
}