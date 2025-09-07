import { courseCategories } from '@/config';
import banner from  '../../../assets/banner-img.png'
import { Button } from '@/components/ui/button';
import { useContext, useEffect } from 'react';
import { studentcontext } from '@/context/student-context';
import { fechStudentCourseViewCourseListService } from '@/services';

function StudentHomepage() {
   const {studentviewCoursesList,setStudentviewCoursesList}  = useContext(studentcontext)
   async function fetchallStudentviewcourse(){
    const response = await  fechStudentCourseViewCourseListService()
    if(response.success) setStudentviewCoursesList(response?.data)
    console.log(response);
    
   }
   useEffect(()=>{
      fetchallStudentviewcourse()
   },[])
    return (
       <div className="min-h-screen bg-white ">
        <section className='flex flex-col lg:flex-row items-center justify-between py-8 px-4 lg:px-8 '>
         <div className="lg:w-1/2 lg:pr-12 ">
         <h1 className="text-4xl font-bold mb-4 ">Learning That  Get you  </h1>
           <p className="text-xl">Skill For Your Present And Your Fucture . Get Started With US </p>
        
         </div>
          <div className='lg:w-full mb-8 lg:mb-0'>
            <img src={banner}  
             width={600}
             height={400}
             className='w-full h-auto rounded-lg shadow-lg'

             />
          </div>
        </section>
          <section className='py-8 px-4 lg:px-8 bg-gray-100'>
            <h2 className='text-2xl font-bold mb-6'>Course Categroy </h2>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
                {
                    courseCategories.map(categoryItem=> 
                      <Button className='justify-start' variant='outline' key={categoryItem.id}>{categoryItem.label}</Button>

                    )
                }
            </div>
          </section>
          <section className='py-12 px-4 lg:px-8'>
          <h2 className='text-2xl font-bold mb-6'>Featured Course  </h2>
          <div className='grid grid-col-1  sm:grid-col-2 lg:grid-cols-4 gap-6'>
          {
            studentviewCoursesList && studentviewCoursesList.length > 0 ?
            studentviewCoursesList.map(courseItem=> <div className='border rounded-lg overflow-hidden shadow cursor-pointer'>
               <img
                 src={banner}
                 width={300}
                 height={150}
                 className='w-full h-40 object-cover'
               
               />
               <div className='p-4'>
                <h3 className='font-bold mb-2'>{courseItem?.title}</h3>
                <p className='text-sm text-gray-700 mb-2'>{courseItem?.instructoName?.toUpperCase()}</p>
                <p className='font-bold text-[16px]'>${courseItem?.pricing}</p>

               </div>
            </div>) : ( <h1>No Course Found </h1>
       )   }
          </div>
          </section>
       </div>
    )
} 
export default StudentHomepage ;
