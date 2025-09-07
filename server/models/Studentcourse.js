const mongoose = require('mongoose')
const StudentCourseSchema = new mongoose.Schema({
    userId : String,
    courses : [
        {
           courseId :  String,
           title : String , 
           instructorId : String ,
           instructoName : String , 
           dateOfPurchase : Date,
           courseImage : String,
           paidAmount : String
        }
    ]
})
module.exports = mongoose.model('studentCourses',StudentCourseSchema)