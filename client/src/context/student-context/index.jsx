import { createContext, useState } from "react";

export const studentcontext = createContext(null)


export default function studentProvider({children}){
    const [studentviewCoursesList,setStudentviewCoursesList] = useState([])
    const [loading,setLoadingState] = useState(true)
    const [StudentviewCourseDetails,setStudentviewCourseDetails]=useState(null)
    const [currentcourseDetails,setcurrentcourseDetails] = useState(null)
    return  <studentcontext.Provider value={{studentviewCoursesList,setStudentviewCoursesList,loading,setLoadingState,currentcourseDetails,setcurrentcourseDetails,StudentviewCourseDetails,setStudentviewCourseDetails}}>
        
        {children}
        </studentcontext.Provider>
}