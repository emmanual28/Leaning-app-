const express = require('express')
const {addNewCourse,GetAllCourses,GetCourseDetailsById,UpadteCourseByID } = require('../../../controllers/auth-controllers/instructor-controllers/course-controllers')
const Router = express.Router();

Router.post('/add',addNewCourse);
Router.get('/get',GetAllCourses);
Router.get('/get/details/:id',GetCourseDetailsById)
Router.put('/update/:id',UpadteCourseByID)
module.exports = Router;
