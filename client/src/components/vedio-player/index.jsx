// import React, { useRef, useState } from 'react'
// // import ReactPlayer from 'react-player'
// // import { Slider } from '../ui/slider'
// // import { Button } from '../ui/button'
// // import { Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react'
// function VideoPlayer({width = '100%' , height = '100%' , url}){
//     // const [playing,setplaying] = useState(false)
//     // const [volume,setvolume] =useState(0.5)
//     // const [muted,setMuted] =useState(false)
//     // const [played,setplayed] = useState(0)
//     // const [seeking,setseeking] = useState(false)
//     // const [isfulllscreen,setisfulllscreen] = useState(false)
//     // const [showcontrols,setshowcontrols] = useState(true)
//     // const PlayerRef = useRef(null)
//     // const playerContainerRef  = useRef(null)
//     // const controlTimeout = useRef(null)
//     //  function HandlePlayandpause(){
//     //     setplaying(!playing)
//     //  }
//     //  function handleProgress(){

//     //  }
//     //  function handleRewind(){

//     //  }
//     //  function handleForward(){

//     //  }
//     //  function handleTogglemute(){

//     //  }
//     //  function handleseekChange(){

//     //  }
//     //  function handleSeekMouseup(){

//     //  }

//     return(
//         <div 
//         // ref={playerContainerRef}
//         //  className={`relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ease-in-out 
//         //     ${isfulllscreen ? 'w-screen h-screen' : ""}
            
//         //     `}
//         //     style={{width ,height}}
//         >
//       <video
//       src={url}
//       width={width}
//       height={height}
//       controls // shows play/pause buttons
//       autoPlay={false} // optional: start paused
//       loop={false}     // optional
//       muted={false}    // optional
//     // ref={PlayerRef}
//     className= 'absolute top-0 left-0 '
   
//     // src={url}
//     // playing = {playing}
//     // volume ={volume}
//     // onProgress={handleProgress}
//     >
//       Your browser does not support the video tag.
//     </video>
//     {/* {
//         showcontrols &&  <div className={`absolute bottom-0 left-0 bg-gray-800 bg-opacity-75 transition-opacity duration-300 ${showcontrols ? 'opacity-100' : opacity-'0'}`}>
//             <Slider
//             value={[played * 100]}
//             max={100}
//             step={0.1}
//             onValueChange={(value) => handleseekChange([value[0]/100])}
//             onValueCommit={handleSeekMouseup}
//             className='w-full mb-4'
//             />
//             <div className='flex items-center justify-between'>
//             <div className='flex items-center space-x-2'>
//              <Button variant='ghost' size='icon' onClick={HandlePlayandpause}
//               className='text-white hover:text-primary hover:bg-gray-700'
             
//              >
//                 {
//                     playing ? <Pause className='h-6 w-6'/> : <Play className='h-6 w-6'/>
//                 }

//              </Button>

//              <Button onClick={handleRewind} variant='ghost' size='icon'
//              className='text-white hover:text-primary hover:bg-gray-700'
//              >
//             <RotateCcw className='h-6 w-6'/>
//              </Button>
//              <Button onClick={handleForward} variant='ghost' size='icon'
//              className='text-white hover:text-primary hover:bg-gray-700'
//              >
//             <RotateCw className='h-6 w-6'/>
//              </Button>
//              <Button onClick={handleTogglemute} variant='ghost' size='icon'
//              className='text-white hover:text-primary hover:bg-gray-700'
//              >
//             <RotateCw className='h-6 w-6'/>
//             {
//                 muted ? 
//                 <VolumeX className='h-6 w-6'/> : <Volume2 className='h-6 w-6'/>
//              }
//              </Button>

//             </div>
//             </div>

//         </div>
//     } */}

//         </div>
//     )
// }
// export default VideoPlayer;


import React, { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";

function  VideoPlayer({ width = "100%", height = "100%", url, onProgressUpdate, progressData, onLectureComplete }) {
  const videoRef = useRef(null);

  // states
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  // Play / Pause
  function handlePlayPause() {
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  }

  // Rewind 10s
  function handleRewind() {
    videoRef.current.currentTime -= 10;
  }

  // Forward 10s
  function handleForward() {
    videoRef.current.currentTime += 10;
  }

  // Mute / Unmute
  function handleToggleMute() {
    videoRef.current.muted = !muted;
    setMuted(!muted);
  }
  // Handle video progress tracking
  function handleTimeUpdate() {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      const progressPercent = (current / total) * 100;

      setCurrentTime(current);
      setDuration(total);
      setProgress(progressPercent);

      // Update progress data with current progress
      if (onProgressUpdate && progressData) {
        onProgressUpdate({
          ...progressData,
          progressValue: progressPercent / 100
        });
      }
    }
  }

  // Handle when video ends
  function handleVideoEnd() {
    setPlaying(false);

    // Mark lecture as complete and move to next
    if (onLectureComplete) {
      onLectureComplete();
    }
  }

  // Handle when video metadata loads
  function handleLoadedMetadata() {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  }

  useEffect(() => {
    // Reset video when URL changes
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      setProgress(0);
      setPlaying(false);
    }
  }, [url])

  return (
    <div
      className="relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl"
      style={{ width, height }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={url}
        width={width}
        height={height}
        className="w-full h-full"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleVideoEnd}
        onLoadedMetadata={handleLoadedMetadata}
      >
        Your browser does not support the video tag.
      </video>

      {/* Progress Bar */}
      <div className="absolute bottom-12 left-0 right-0 px-4">
        <div className="w-full bg-gray-600 rounded-full h-1">
          <div
            className="bg-blue-600 h-1 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-white mt-1">
          <span>{Math.floor(currentTime / 60)}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}</span>
          <span>{Math.floor(duration / 60)}:{Math.floor(duration % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gray-800 bg-opacity-75 flex items-center justify-between px-4 py-2">
        <div className="flex items-center space-x-2">
          {/* Play / Pause */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePlayPause}
            className="text-white hover:text-primary hover:bg-gray-700"
          >
            {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
          </Button>

          {/* Rewind */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRewind}
            className="text-white hover:text-primary hover:bg-gray-700"
          >
            <RotateCcw className="h-6 w-6" />
          </Button>

          {/* Forward */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleForward}
            className="text-white hover:text-primary hover:bg-gray-700"
          >
            <RotateCw className="h-6 w-6" />
          </Button>

          {/* Mute / Unmute */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggleMute}
            className="text-white hover:text-primary hover:bg-gray-700"
          >
            {muted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
