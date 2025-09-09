const mongoose =require('mongoose')
const LectureSchema = new mongoose.Schema({
    title : String,
    videoUrl : String,
    public_id : String,
    freePreview : Boolean
})
const CourseSchema = new mongoose.Schema({
    instructorId : String,
    instructoName : String,
    date : Date,
    title : String,
    level :  String,
    primaryLanguage : String,
    category : String,
    subtitle : String,
    description : String,
    image : String,
    welcomeMessage :  String,
    pricing: Number,
    objectives : String,
     student : [{
        studentId : String,
        studentName: String,
        studentEmail : String,
        paidAmount : String
     }
     ],
     curriculum : [LectureSchema],
     isPublised : Boolean,
})
module.exports = mongoose.model('Course',CourseSchema )