require('dotenv').config();
const express = require('express');
const cors = require('cors') /// 1, creae the needed one 
const mongoose = require('mongoose') 
const authRoutes = require('./routes/auth-Routes/index')
const MediaRoute = require('./routes/auth-Routes/instrutor-route/mediaRoutes')
const InstructorCourseRoutes = require('./routes/auth-Routes/instrutor-route/course-routes')
const StudentCourseRoute = require('./routes/auth-Routes/student-Routes/course-routes')
const StudentCourseoderRoute = require('./routes/auth-Routes/student-Routes/oder-Routes')
const StudentCourseBoughtoderRoute  = require('./routes/auth-Routes/student-Routes/student-course-bought-route')
const StudentCourseProgressRoute  = require('./routes/auth-Routes/student-Routes/courseprogressRoute')
const app=express();
const PORT = process.env.PORT || 5000
const MONGO_URL = process.env.MONGODB_URL ///  2collect the needed url and cors like ll 
app.use(cors({
    origin : process.env.CLIENT_URL,
    methods : ['GET','POST','DELETE','PUT'],
    allowedHeaders : ['Content-Type','Authorization']
})
);
// user middile ware 


app.use(express.json());
 

// data bse connection 

const connectDB =async  () =>{
   try {
    await mongoose.connect(MONGO_URL)
   } catch (error) {
    console.error('mongose connnection failed', error);
    process.exit()
   }
}
connectDB()

// here are need to set up the route configration 
 
app.use('/auth',authRoutes)
app.use('/media',MediaRoute)
app.use('/instructor/course',InstructorCourseRoutes)
app.use('/student/course',StudentCourseRoute)
app.use('/student/oder',StudentCourseoderRoute)
app.use('/student/courses-bought',StudentCourseBoughtoderRoute)
app.use('/student/course-progress',StudentCourseProgressRoute)

// global error handler 
app.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).json({
        sucess : false,
        message :  'some thing went worong '
    })
    
})

app.listen(PORT,()=>{
    console.log(`server is connected to the port ${PORT}`);
    
})


