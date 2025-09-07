const jwt = require('jsonwebtoken');
const verifyToken  = (token,secrectKey) =>{
    return jwt.verify(token,secrectKey)
}

const  authenticate = (req,res,next) => {
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(401).json({
            success : false , 
            message  : "user is not auhtonticated "
        })
    }
    const token = authHeader.split(' ')[1];
     try {
        const payload = verifyToken(token, process.env.JWT_SECRET);

    req.user = payload;

    next(); 
     } catch (error) {
        console.log("Token verification failed:", error.message); 
        return res.status(401).json({
            success: false,
            message: "invalid token",
          });
        
     }
};



module.exports = authenticate