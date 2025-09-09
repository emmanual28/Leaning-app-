const express = require('express');
const {getallstudentviewCourse,getallstudentviewCoursedetails,checkcoursePurchaseInfo} = require('../../../controllers/auth-controllers/studentcontroller/CourseController')
const Router = express.Router()



Router.get('/get',getallstudentviewCourse);
Router.get('/get/details/:id' ,getallstudentviewCoursedetails)
Router.get('/check-purchase/:id/:studentId' ,checkcoursePurchaseInfo)
module.exports = Router;