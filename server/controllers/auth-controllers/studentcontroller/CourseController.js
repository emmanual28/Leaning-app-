// const course = require('../../../models/course');
// const Course = require('../../../models/course')
// const  StudentCourse = require('../../../models/Studentcourse')

// const getallstudentviewCourse = async(req,res)=>{
//     try {
//       const {category =[],level=[],primaryLanguage=[],sortBy='price-lowtohigh'} = req.query;
//        let filters = {} ;
//        if(category.length){
//          filters.category = {$in : category.split(',')}
//        }
//        if(level.length){
//          filters.level = {$in : level.split(',')}
//        }
//        if(primaryLanguage.length){
//          filters.primaryLanguage = {$in : primaryLanguage.split(',')}
//        }
//        let sortparams = {};
//        switch (sortBy) {
        
            
     
//             case 'price-lowtohigh':
//                sortparams.pricing = 1
//             break;
//             case 'price-hightolow':
//                sortparams.pricing = -1
//             break;
//             case 'title-atoz':
//                sortparams.title = 1
//             break;
//             case 'title-ztoa':
//                sortparams.title = -1
//             break;
       
//          default:
//             sortparams.pricing = 1
//             break;
//        }

//          const coursesList = await Course.find(filters).sort(sortparams);
         
//          res.status(200).json({
//             success :  true,
//             data : coursesList
//          })
//     } catch (error) {
//          console.log(error);
//          res.status(500).json({
//             success: false ,
//             message : 'some error occureed'
//          })
//     }
// }
// const getallstudentviewCoursedetails = async(req,res)=>{
//     try {
//        const {id , studentId } = req.params;
//        const courseDetails = await  Course.findById(id)
//        if(!courseDetails){
//         return res.status(404).json({
//             success : false ,
//             message : 'No Course  details Found ' ,
//             data : null 
//         })
//        }
//        // check if the current student purchased this coursr or not 
//        const studentCourse =  await StudentCourse.findOne({
//         userId : studentId
        
//        });
//        console.log(studentCourse , 'studentCourse');
//          const ifStudentAlreadyBoughtcurrentCourse = studentCourse.courses.findIndex(item=> item.courseId === id) > -1

         
       
//        res.status(200).json({
//         success :  true,
//         data : courseDetails,
//          coursePurchaseId :   ifStudentAlreadyBoughtcurrentCourse  ? id : null 

//        })
//     } catch (error) {
//          console.log(error);
//          res.status(500).json({
//             success: false ,
//             message : 'some error occureed'
//          })
//     }
//     const checkcoursePurchaseInfo = async(req,res)=>{
//       try {
//          const {id , studentId } = req.params;
//          const studentCourse =  await StudentCourse.findOne({
//             userId : studentId
            
//            });
//            const ifStudentAlreadyBoughtcurrentCourse = studentCourse.courses.findIndex(item=> item.courseId === id) > -1
              
//        res.status(200).json({
//          success :  true,
//          data : courseDetails,
//           coursePurchaseId :   ifStudentAlreadyBoughtcurrentCourse  ? id : null 
 
//         })
//       } catch (error) {
         
//          console.log(error);
//          res.status(500).json({
//             success: false ,
//             message : 'some error occureed'
//          })
//       }
// }
// module.exports = {getallstudentviewCourse,getallstudentviewCoursedetails}
const Course = require('../../../models/course');
const StudentCourse = require('../../../models/Studentcourse');

const getallstudentviewCourse = async (req, res) => {
  try {
    const {
      category = [],
      level = [],
      primaryLanguage = [],
      sortBy = 'price-lowtohigh',
    } = req.query;

    let filters = {};
    if (category.length) {
      filters.category = { $in: category.split(',') };
    }
    if (level.length) {
      filters.level = { $in: level.split(',') };
    }
    if (primaryLanguage.length) {
      filters.primaryLanguage = { $in: primaryLanguage.split(',') };
    }

    let sortparams = {};
    switch (sortBy) {
      case 'price-lowtohigh':
        sortparams.pricing = 1;
        break;
      case 'price-hightolow':
        sortparams.pricing = -1;
        break;
      case 'title-atoz':
        sortparams.title = 1;
        break;
      case 'title-ztoa':
        sortparams.title = -1;
        break;
      default:
        sortparams.pricing = 1;
        break;
    }

    const coursesList = await Course.find(filters).sort(sortparams);

    res.status(200).json({
      success: true,
      data: coursesList,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'some error occureed',
    });
  }
};

const getallstudentviewCoursedetails = async (req, res) => {
  try {
    const { id } = req.params;
    const courseDetails = await Course.findById(id);

    if (!courseDetails) {
      return res.status(404).json({
        success: false,
        message: 'No Course  details Found ',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      data: courseDetails,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'some error occureed',
    });
  }
};

const checkcoursePurchaseInfo = async (req, res) => {
  try {
    const { id, studentId } = req.params;
    const studentCourse = await StudentCourse.findOne({
      userId: studentId,
    });

    if (!studentCourse) {
      return res.status(200).json({
        success: true,
        data: false,
      });
    }

    const ifStudentAlreadyBoughtcurrentCourse =
      studentCourse.courses.findIndex((item) => item.courseId === id) > -1;

    res.status(200).json({
      success: true,
      data: ifStudentAlreadyBoughtcurrentCourse,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: 'some error occureed',
    });
  }
};

module.exports = {
  getallstudentviewCourse,
  getallstudentviewCoursedetails,
  checkcoursePurchaseInfo,
};
