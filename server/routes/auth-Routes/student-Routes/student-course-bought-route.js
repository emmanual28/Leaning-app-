const express = require('express')
const {getCoursesByStudentId} = require('../../../controllers/auth-controllers/studentcontroller/student-courses-controller')
const router = express.Router()

router.get('/get/:studentid',getCoursesByStudentId)
module.exports = router;