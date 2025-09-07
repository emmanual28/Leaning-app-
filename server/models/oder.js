const mongoose = require('mongoose')
const oderschema = new mongoose.Schema({
    userId : String,
    userName: String,
    userEmail : String,
    oderStatus : String,
    paymentMethod : String,
    paymentStatus : String,
    oderDate : Date,
    paymentId : String,
    payerId : String,
    instructorId : String ,
    instructoName : String , 
    courseImage : String,
    courseTitle : String,
    courseId : String,
    CoursePricing  :String,

})
module.exports = mongoose.model('oder',oderschema)