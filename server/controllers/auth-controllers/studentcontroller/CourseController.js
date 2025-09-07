const Course = require('../../../models/course')

const getallstudentviewCourse = async(req,res)=>{
    try {
      const {category =[],level=[],primaryLanguage=[],sortBy='price-lowtohigh'} = req.query;
       let filters = {} ;
       if(category.length){
         filters.category = {$in : category.split(',')}
       }
       if(level.length){
         filters.level = {$in : level.split(',')}
       }
       if(primaryLanguage.length){
         filters.primaryLanguage = {$in : primaryLanguage.split(',')}
       }
       let sortparams = {};
       switch (sortBy) {
        
            
     
            case 'price-lowtohigh':
               sortparams.pricing = 1
            break;
            case 'price-hightolow':
               sortparams.pricing = -1
            break;
            case 'title-atoz':
               sortparams.title = 1
            break;
            case 'title-ztoa':
               sortparams.title = -1
            break;
       
         default:
            sortparams.pricing = 1
            break;
       }

         const coursesList = await Course.find(filters).sort(sortparams);
         
         res.status(200).json({
            success :  true,
            data : coursesList
         })
    } catch (error) {
         console.log(error);
         res.status(500).json({
            success: false ,
            message : 'some error occureed'
         })
    }
}
const getallstudentviewCoursedetails = async(req,res)=>{
    try {
       const {id} = req.params;
       const courseDetails = await  Course.findById(id)
       if(!courseDetails){
        return res.status(404).json({
            success : false ,
            message : 'No Course  details Found ' ,
            data : null 
        })
       }
       res.status(200).json({
        success :  true,
        data : courseDetails

       })
    } catch (error) {
         console.log(error);
         res.status(500).json({
            success: false ,
            message : 'some error occureed'
         })
    }
}
module.exports = {getallstudentviewCourse,getallstudentviewCoursedetails}