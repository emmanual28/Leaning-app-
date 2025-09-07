const Course = require('../../../models/course');
const addNewCourse = async(req,res)=>{
  try {
    const courseData = req.body;
    const NewlyCreatedCourse = new Course(courseData);
    const SaveCourse = await NewlyCreatedCourse.save();
    if(SaveCourse){
        res.status(200).json({
            success :  true ,
            message :  ' New Course Saved SucccesFully  ',
            data : SaveCourse
        })
    }


   
  } catch (error) {
     console.log(error);
    res.status(500).json({
        success :  False ,
        message :  'some error Accured '
    })
  }
}

const GetAllCourses = async(req,res)=>{
    try {
      const CourseList = await Course.find({})
      res.status(200).json({
        success : true,
        data : CourseList
      })
    } catch (error) {
       console.log(error);
      res.status(500).json({
          success :  False ,
          message :  'some error Accured '
      })
    }
  }

  const GetCourseDetailsById = async(req,res)=>{
    try {
      const {id} =req.params;
      const courseDetails = await Course.findById(id)
      if(!courseDetails){
        return res.status(404).json({
            success :  false,
            message : "The course is not Available by ID "
        })

      }
      res.status(200).json({
        success : true,
        data :courseDetails
      })
    } catch (error) {
       console.log(error);
      res.status(500).json({
          success :  False ,
          message :  'some error Accured '
      })
    }
  }
  const UpadteCourseByID = async(req,res)=>{
    try {
        const {id} =req.params;
        const UpdatedCourseData = req.body;
        const updatedCourse = await Course.findByIdAndUpdate(id,UpdatedCourseData,{new : true})
        if(!updatedCourse){
            return res.status(404).json({
                success :  false,
                message : "The course is not Available by ID "
            })
        } 
        res.status(200).json({
            success : true,
            message : "Course Update Succesfully",
            data : updatedCourse
            
        })
    } catch (error) {
       console.log(error);
      res.status(500).json({
          success :  False ,
          message :  'some error Accured '
      })
    }
  }
  module.exports = {
    addNewCourse,
    GetAllCourses,
    UpadteCourseByID,
    GetCourseDetailsById
  }