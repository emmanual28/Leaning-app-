// mark current lecture as viewed 

const Course =  require('../../../models/course'); 
const StudentCourse = require('../../../models/Studentcourse');
const courseprogress = require('../../../models/courseprogress');


 const MArkCurrentLectureAsViewed = async(req,res)=>{
    try {
        const {userId, courseId, lectureId} = req.params;

        // Check if user has purchased the course
        const studentPurchasedCourses = await StudentCourse.findOne({userId});
        const isCoursePurchased = studentPurchasedCourses?.courses?.findIndex(item => item.courseId === courseId) > -1;

        if(!isCoursePurchased){
            return res.status(401).json({
                success: false,
                message: 'You need to purchase this course to access it'
            });
        }

        // Find or create course progress
        let courseProgress = await courseprogress.findOne({userId, courseId});

        if(!courseProgress){
            // Create new course progress
            courseProgress = new courseprogress({
                userId,
                courseId,
                Completed: false,
                lectureProgress: []
            });
        }

        // Check if lecture is already marked as viewed
        const existingProgress = courseProgress.lectureProgress.find(item => item.lectureId === lectureId);

        if(!existingProgress){
            // Add new lecture progress
            courseProgress.lectureProgress.push({
                lectureId,
                viewed: true,
                dateviewed: new Date()
            });
        } else {
            // Update existing progress
            existingProgress.viewed = true;
            existingProgress.dateviewed = new Date();
        }

        // Check if all lectures are completed
        const course = await Course.findById(courseId);
        const totalLectures = course.curriculum.length;
        const completedLectures = courseProgress.lectureProgress.filter(item => item.viewed).length;

        if(completedLectures === totalLectures){
            courseProgress.Completed = true;
            courseProgress.completionDate = new Date();
        }

        await courseProgress.save();

        res.status(200).json({
            success: true,
            message: 'Lecture marked as viewed',
            data: {
                lectureProgress: courseProgress.lectureProgress,
                completed: courseProgress.Completed
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'some error occured '
        })
    }
 }









// get the current progress 



const GetCurrentCourseProgress = async(req,res)=>{
    try {
        const {userId, courseId} = req.params;
        const studentPurchasedCourses =  await StudentCourse.findOne({userId})
        const isCurrentCoursePurachedByCurrentUserOrNot = 
        studentPurchasedCourses?.courses?.findIndex(item=> item.courseId === courseId) > -1

        if(!isCurrentCoursePurachedByCurrentUserOrNot){
            return res.status(401).json({
                success : false,
                IsPurchased : false,
                message : 'You Need To Purachse the Course Acces it '
            })
        } 

        const CurrentUSerProgress = await courseprogress.findOne({userId , courseId }).populate('courseId');

        // Always get the full course details
        const course = await Course.findById(courseId);
        if(!course){
            return res.status(404).json({
                success : false,
                message : 'Course Not Found '
            })
        }

        if(!CurrentUSerProgress || CurrentUSerProgress.lectureProgress.length === 0 ){
            return res.status(200).json({
                success : true,
                Message : 'No Progress Found start Watching ',
                data : {
                    courseDetails : course,
                    progress : [] ,
                    ispurchased : true
                }
            })
        }

        // Recalculate completion status based on actual progress
        const totalLectures = course.curriculum.length;
        const completedLectures = CurrentUSerProgress.lectureProgress.filter(item => item.viewed).length;
        const isActuallyCompleted = totalLectures > 0 && completedLectures === totalLectures;

        console.log('=== COMPLETION CHECK ===');
        console.log('Total Lectures:', totalLectures);
        console.log('Completed Lectures:', completedLectures);
        console.log('Stored Completed Status:', CurrentUSerProgress.Completed);
        console.log('Actually Completed:', isActuallyCompleted);

        res.status(200).json({
            success : true,
            Message : 'Progress Found ',
            data : {
                courseDetails : course,
                progress : CurrentUSerProgress.lectureProgress,
                completed : isActuallyCompleted,
                Completeddate : isActuallyCompleted ? CurrentUSerProgress.completionDate : null,
                ispurchased : true
            }
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'some error occured '
        })
    }
}


// reset the course progress



const ResetCourseProgress = async(req,res)=>{


    try {
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'some error occured '
        })
    }
 }

 module.exports = {
    MArkCurrentLectureAsViewed,
    GetCurrentCourseProgress,
    ResetCourseProgress
}






 
