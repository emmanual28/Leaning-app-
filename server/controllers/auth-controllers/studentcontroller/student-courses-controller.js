const StudentCourese = require('../../../models/Studentcourse')
const getCoursesByStudentId =async(req,res)=>{
    try {
         const {studentid}  = req.params;
         const studentBoughtCourses = await StudentCourese.findOne({userId : studentid})
         if(!studentBoughtCourses){
            return res.status(404).json({
                success : false,
                message : 'No Courses Found '
            })
         }
         res.status(200).json({
            success : true,
            data : studentBoughtCourses.courses
         })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success : false,
            message : 'some error occured '
        })
        
    }
}
module.exports = {getCoursesByStudentId}