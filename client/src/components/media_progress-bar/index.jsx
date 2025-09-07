import { useEffect, useState } from "react"
import {motion, progress} from 'framer-motion'
function MediaProgressBar({isMediaUploading,Progress}){
     const [showProgress ,setshowProgress] = useState(false);
     const [animatedProgress,setanimatedProgress] =   useState(0)
    useEffect(()=>{
        if(isMediaUploading){
            setshowProgress(true)
            setanimatedProgress(progress)
        } else {
            const timer =setTimeout(()=>{
                setshowProgress(false)
            },1000)
            return ()=>clearTimeout(timer)
        }
    },[isMediaUploading,progress])
    if(!showProgress) return null
    return (
     <div className='w-full bg-gray-200 rounded-full h-3 mt-4 mb relative overflow-hidden '>
      <motion.div className="bg-black h-3 rounded-full"
      initial={{width:0}}
      animate={{
        width : `${animatedProgress}%`,
        transition : {duration : 0.5, ease : 'easeInOut'}
      }}
      >
          {
            progress >= 100 && isMediaUploading && 
            (
                <motion.div
            className='absolute top-0 left-0 right-0 bottom-0 bg-red-500 opacity-45'
            animate = {{
                X : ['0%','100%','0%']
            }}
            transition={{
                duration : 2,
                repeat :Infinity,
                ease : "linear"
            }}
                />

            )
          }
      </motion.div>
     </div>
    )
} 
export default MediaProgressBar