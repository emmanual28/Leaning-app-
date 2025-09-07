const User = require('../../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const registerUser =  async(req,res) =>{
const{userName,userEmail,password,role} = req.body;
    

   const exixtingUser = await User.findOne({$or : [{userName},{userEmail}]})

   if(exixtingUser){
    return res.status(400).json({
        success :  false ,
        message : "User name or User Email already exit "
    })
   }

   const hasedPassword = await bcrypt.hash(password , 10) ;

   const newUser  = new User({userName,userEmail,password : hasedPassword ,role})
   await newUser.save()
 


   return res.status(201).json({
     success :  true ,
        message : " user register succees fully  "
   }) 
}
const loginuser = async(req,res)=>{
   const  {userEmail,password} = req.body;
     
   const checkUser = await User.findOne({userEmail})

   if(!checkUser || !(await bcrypt.compare(password , checkUser.password))){
      return res.status(400).json({
         success :  false ,
            message : " invalid credential "
       }) 
   }
   const accesstocken = jwt.sign({
      _id : checkUser._id,
      userName : checkUser.userName,
      userEmail : checkUser.userEmail,
      role : checkUser.role
   },process.env.JWT_SECRET,{ expiresIn: '7d' })
   res.status(200).json({
      success: true,
      message: "Login successful",
      data : {
         accesstocken ,
         user : {
            id : checkUser._id,
      userName : checkUser.userName,
      userEmail : checkUser.userEmail,
      role : checkUser.role
         }
      }
   });


        
} 
 module.exports = {registerUser , loginuser }