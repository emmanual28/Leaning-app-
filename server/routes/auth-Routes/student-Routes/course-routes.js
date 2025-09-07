const express = require('express');
const {getallstudentviewCourse,getallstudentviewCoursedetails} = require('../../../controllers/auth-controllers/studentcontroller/CourseController')
const Router = express.Router()



Router.get('/get',getallstudentviewCourse);
Router.get('/get/details/:id' ,getallstudentviewCoursedetails)
module.exports = Router;