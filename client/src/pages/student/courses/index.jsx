import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { filterOptions, sortOptions } from "@/config"
import { studentcontext } from "@/context/student-context"
import { checkCoursePurchaseInfo, fechStudentCourseViewCourseListService } from "@/services"
import { ArrowUpDownIcon } from "lucide-react"
import { useContext, useEffect, useState } from "react"
import Banner from  '../../../assets/banner-img.png'
import { createSearchParams, useNavigate, useSearchParams } from "react-router-dom"
import { Skeleton } from "@/components/ui/skeleton"
import { AuthContext } from "@/context/auth-context"
function StudentviewCoursePage(){
    const [sort,setsort] = useState('price-lowtohigh')
    const [filter,setFilter] = useState({})
    const [searchparams,setsearchparams] = useSearchParams()
    const {studentviewCoursesList,setStudentviewCoursesList,loading,setLoadingState}  = useContext(studentcontext)
    const navigate = useNavigate()
   const {auth} = useContext(AuthContext)
     function handleFilterOnchange(getSectionID ,getcurrentOption){
        let cpyFilter = {...filter};
        const indexOfCurrentSection = Object.keys(cpyFilter).indexOf(getSectionID)
        console.log(indexOfCurrentSection,getSectionID,'login ');
        if(indexOfCurrentSection === -1) {
            cpyFilter = {
                ...cpyFilter,
                [getSectionID] : [getcurrentOption.id]
            }
            console.log(cpyFilter);
            
        } else {
            const indexOfcurrentOption = cpyFilter[getSectionID].indexOf(getcurrentOption.id);
            if(indexOfcurrentOption === -1) cpyFilter[getSectionID].push(getcurrentOption.id)
                else cpyFilter[getSectionID].splice(indexOfcurrentOption,1)
        } 
        setFilter(cpyFilter)
        sessionStorage.setItem('filters',JSON.stringify(cpyFilter))
     }
    async function fetchallStudentviewcourse(filter,sort){
        const query = new URLSearchParams({
            ...filter,
            sortBy : sort

        })
        const response = await  fechStudentCourseViewCourseListService(query)
        if(response.success) {
            setStudentviewCoursesList(response?.data);
            setLoadingState(false)
        }

        console.log(response);
        
       }
       function createSearchParamshelper(filterParams){
               const queryParams = [];
         for(const [key,value]  of Object.entries(filterParams)){
            if(Array.isArray(value)   && value.length > 0 )  {
                const paramValue = value.join(',')
                queryParams.push(`${key}=${encodeURIComponent(paramValue)}`)
            } 

         }
       
         return queryParams.join('&')
       }
      async   function handleCourseNavigate(getcurentCourseId){
        const response = await checkCoursePurchaseInfo(getcurentCourseId,auth?.user?._id || auth?.user?.id)
        console.log(response,'handleCourseNavigate');

        if(response?.success) {
          if(response?.data) {
            // Course is purchased, go to course progress
            navigate(`/course-progress/${getcurentCourseId}`)
          } else {
            // Course not purchased, go to course details
            navigate(`/course/details/${getcurentCourseId}`)
          }
        }
      }
       useEffect(()=>{
            const buildQueryStringForFilter = createSearchParamshelper(filter)
            setsearchparams(new URLSearchParams(buildQueryStringForFilter))
         },[filter])
       useEffect(()=>{
        if(filter !== null && sort !== null)
          fetchallStudentviewcourse(filter, sort)
       },[filter,sort])
       console.log(filter);
       useEffect(()=>{
        setsort('price-lowtohigh')
        setFilter(JSON.parse(sessionStorage.getItem('filters'))||[])
       },[])
       useEffect(()=>{
           return()=>{
            sessionStorage.removeItem('filters')
           }
       },[])
 return (
  <div className='continer mx-auto p-4'> 
      <h1 className="text-3xl font-bold mb-4 "> All  Courses </h1>
         <div className="flex flex-col md:flex-row gap-4">
           <aside className="w-full md:w-64 space-y-4 ">
              <div className="p-4  space-y-4 ">
               {
                Object.keys(filterOptions).map(keyItem => (
                    <div className="p-4 space-y-4 ">
                        <h3 className="font-bold mb-3">{keyItem.toUpperCase()}</h3>
                        <div className="grid gap-2 mt-2">
                            {
                                filterOptions[keyItem].map(option=> (
                                    <Label className='flex font-medium items-center gap-3 '>
                                       <Checkbox
                                       checked={
                                        filter && 
                                        Object.keys(filter).length > 0 && 
                                        filter[keyItem] &&
                                        filter[keyItem].indexOf(option.id) > -1
                                       }
                                       onCheckedChange={()=>handleFilterOnchange(keyItem,option)}
                                       
                                       />
                                       {
                                        option.label
                                       }

                                    </Label>
                                ))
                            }
                        </div>
                    </div>
                ))
               }
              </div>
          </aside>
           <main className="flex-1">
            <div className="flex justify-end items-center mb-4 gap-5">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                       <Button variant='outline' size='sm' className='flex items-center gap-2 p-5'>
                        <ArrowUpDownIcon className="h-4 w-4 "/>
                        <span className="text-[16] font-medium">Sort By </span>
                       </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align='end' className='w-[180px]'>
                        <DropdownMenuGroup value={sort} onValueChange={(value)=> setsort(value)}>
                         {
                            sortOptions.map(sortItem => <DropdownMenuRadioItem value={sortItem.id} key={sortItem.id}>
                                {sortItem.label}
                            </DropdownMenuRadioItem>)
                         }
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
                <span className="text-sm text-black font-bold">{studentviewCoursesList.length} Results </span>
            </div>
            <div className="space-y-4">
               
              {
                studentviewCoursesList && studentviewCoursesList.length > 0 ? 
                studentviewCoursesList.map(courseItem=>(
                    <Card
                    //  onClick={()=>navigate(`/course/details/${courseItem?._id || courseItem?.id}`)}
                    onClick={() => handleCourseNavigate (courseItem?._id || courseItem?.id)}
                      key={courseItem?._id || courseItem?.id }>
                        <CardContent className='flex gap-4 p-4'>
                            <div className="w-48 h-32 flex-shrink-0">
                               <img
                                src={courseItem?.image || Banner}
                               className='w-full h-full object-cover'
                               />
                            </div>
                             <div className="flex-1">
                                <CardTitle className='text-xl mb-2'>
                                    {
                                        courseItem?.title
                                    }
                                </CardTitle>
                                <p className="text-sm text-gray-600 mb-1 uppercase" > <span className="font-bold"> Created By  : )  </span>{
                                      courseItem?.instructoName 
                                    
                                 }</p>
                                 <p className="text-[10px] text-gray-400 mb-2 mt-3  ">
                                      {
                                       `${courseItem?.curriculum?.length}
                                         ${courseItem?.curriculum?.length <=1 ? 'Lecture' : 'lectures'}
                                       Lectures -${courseItem?.level.toUpperCase()}  Level `
                                      }
                                 </p>
                                 <p className="font-bold text-lg">${courseItem?.pricing}</p>
                             </div>
                        </CardContent>
                    </Card>
                )) : <h1>No course Found </h1>
              }
            </div>
           </main>
        </div>
     </div>
 )
}
export default StudentviewCoursePage