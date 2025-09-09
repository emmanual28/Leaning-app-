const express = require('express') 
const { MArkCurrentLectureAsViewed,GetCurrentCourseProgress,ResetCourseProgress} = require('../../../controllers/auth-controllers/studentcontroller/course-progress-Controller')
const router = express.Router()

router.get('/get/:userId/:courseId',GetCurrentCourseProgress)
router.post('/mark-lecture-viewed/:userId/:courseId/:lectureId',MArkCurrentLectureAsViewed)


module.exports = router;
 