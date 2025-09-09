const express = require('express')
const router = express.Router()
const {registerUser,loginuser} =require('../../controllers/auth-controllers')
const AuthenticateMiddileware = require('../../middileware/auth-middleware')
router.post('/register', registerUser) 
router.post('/login', loginuser) 
router.get('/check-auth',AuthenticateMiddileware,(req,res)=>{
    const user=   req.user
    res.status(200).json({
        success : true,
        message : "user authenticated",
        data : {
            user
        }
    })
})
module.exports = router


