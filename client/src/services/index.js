import axiosInstance from "@/api/axioxinstance";

 export  async function registerservice(formData) {
    const {data} = await axiosInstance.post('/auth/register',{
        ...formData,
        role : 'user'
    })
    return data;
}
export  async function Loginservice(formData) {
    const {data} = await axiosInstance.post('/auth/login',formData)
    return data;
}
export  async function checkAuthservice() {
    const {data} = await axiosInstance.get('/auth/check-auth')
    return data;
}
export  async function medioUpload(formData ,onprogressCallBack) {
    const {data} = await axiosInstance.post('/media/upload' , formData,{
        onUploadProgress : (ProgressEvent=>{
            const perecentageCompleted =Math.round((ProgressEvent.loaded * 100)/ProgressEvent.total)
            onprogressCallBack(perecentageCompleted)
        })
    })

    return data;
}
export  async function mediodelete(id) {
    const {data} = await axiosInstance.delete(`/media/delete/${id}` , )
    
    return data;
}
export  async function fechInstructorCourseListService(){
    const {data} = await axiosInstance.get(`/instructor/course/get` , )
    
    return data;
}
export  async function  addnewCourseService(formData){
    const {data} = await axiosInstance.post(`/instructor/course/add` ,  formData)
    
    return data;
}
export  async function  fechInstructorCourseDetailsService(id){
    const {data} = await axiosInstance.get(`/instructor/course/get/details/${id}`)
    
    return data;
}
export  async function  updatecoursebyidservice (id ,formData){
    const {data} = await axiosInstance.put(`/instructor/course/update/${id}`,  formData)
    
    return data;
}
export  async function medioBulkUploadService(formData ,onprogressCallBack) {
    const {data} = await axiosInstance.post('/media/bulk-upload' , formData,{
        onUploadProgress : (ProgressEvent=>{
            const perecentageCompleted =Math.round((ProgressEvent.loaded * 100)/ProgressEvent.total)
            onprogressCallBack(perecentageCompleted)
        })
    })

    return data;
}
export  async function  fechStudentCourseViewCourseListService(query){
    const {data} = await axiosInstance.get(`/student/course/get?${query}`)
    
    return data;
}
export  async function  fechStudentCourseViewCourseDetailsService(courseId){
    const {data} = await axiosInstance.get(`/student/course/get/details/${courseId}`)
    
    return data;
}
export  async function  checkCoursePurchaseInfo(courseId,studentId){
    const {data} = await axiosInstance.get(`/student/course/check-purchase/${courseId}/${studentId}`)

    return data;
}
export  async function  createPaymentService(formData){
    const {data} = await axiosInstance.post(`/student/oder/create` ,  formData)
    
    return data;
}
export  async function  Captureandfinalizepaymentservice(paymentId,PayerID,oderId){
   const {data} = await axiosInstance.post(`/student/oder/capture` , { paymentId, PayerID, oderId })
    
    return data;
}

export  async function  fechStudentBoughtCoursesService(studentid){
    const {data} = await axiosInstance.get(`/student/courses-bought/get/${studentid}`)
    
    return data;
}
export  async function  GetCurrentCourseProgressService(userId,courseId){
    try {
        console.log('Making API call to:', `/student/course-progress/get/${userId}/${courseId}`);
        const {data} = await axiosInstance.get(`/student/course-progress/get/${userId}/${courseId}`)
        console.log('API Response received:', data);
        return data;
    } catch (error) {
        console.error('API Error in GetCurrentCourseProgressService:', error);
        console.error('Error response:', error.response?.data);
        return { success: false, error: error.message };
    }
}

export  async function  markLectureAsViewedService(userId,courseId,lectureId){
    const {data} = await axiosInstance.post(`/student/course-progress/mark-lecture-viewed/${userId}/${courseId}/${lectureId}`)

    return data;
}
