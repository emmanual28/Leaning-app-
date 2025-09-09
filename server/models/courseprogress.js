const  mongoose = require('mongoose')
const lectureProgressSchema = new mongoose.Schema({
    lectureId : String,
    viewed : Boolean,
    dateviewed : Date,
})
const courseProgressSchema = new mongoose.Schema({
    userId : String,
    courseId : String,
    Completed : Boolean,
    completionDate : Date,
    lectureProgress : [ lectureProgressSchema]
})
module.exports = mongoose.model('courseProgress',courseProgressSchema,'lectureProgress',lectureProgressSchema)