import { GraduationCap, TvMinimalPlay } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { useContext } from "react";
import { AuthContext } from "@/context/auth-context";
   
function studentViewCommonHeader () {
  const navigate = useNavigate()
  const { resetCredential } = useContext(AuthContext)

  const handleLogout = () => {
    resetCredential();
    sessionStorage.clear();
  }

  return (
    <header className="flex item-center justify-between p-4 border-b relative"> 
      <div className="flex items-center space-x-4">
        <Link to='/home' className="items-center">
          <GraduationCap className="h-8 mr-4 w-8 hover:text-black"/>
          <span className='font-extrabold md:text-xl text-[14px]'>Lms Learn </span>
        </Link>
        <div className='flex items-center space-x-1'>
          <Button variant='ghost' onClick={()=>navigate('/courses')} className='text-[14px] md:text-[16px] font-medium'>
            Explore Courses 
          </Button>
        </div>
      </div>

      <div className='flex items-center space-x-4'>
        <div className='flex gap-4 items-center'>
          <div onClick={()=>navigate('/student-courses')} className='flex cursor-pointeritems-center gap-3'>
            <span className='font-extrabold md:text-xl text-[14px]'>My Courses </span>
            <TvMinimalPlay className='w-8 h-8 cursor-pointer'/>
          </div>
          <Button onClick={handleLogout}>sign Out</Button>
        </div>
      </div>
    </header>
  )
}

export default studentViewCommonHeader
