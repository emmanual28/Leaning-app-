const express = require('express')
const multer = require('multer')
const {UplaodMediatoCloduianry ,deletemediaFromCludinary} = require('../../../helpers/cloudinary')

const router = express.Router()

const upload = multer({dest : "uploads/"})

router.post('/upload',upload.single('file'),async(req,res)=>{
try {
    const result = await UplaodMediatoCloduianry(req.file.path);
    res.status(200).json({
        success : true ,
        data : result
    })
    
} catch (error) {
    console.log(error);
    res.status(500).json({
        success : false ,
        message : "Error uploding file "
    })
}
}) ;

router.delete('/delete/:id' , async(req,res)=>{
    try {
        const {id} =req.params
        if(!id){
            return res.status(400).json({
                success : false ,
                message : 'Assest id is  not avialable '
            })

        }
        await deletemediaFromCludinary(id)
        res.status(200).json({
            success : true ,
            Message :  'Assest delete from cludinary succes fully '
        })
    } 
        catch (error) {
            console.log(error);
            
            res.status(500).json({
                success : false ,
                message : "Error uploding file "
            })
    }
})
router.post('/bulk-upload', upload.array('files',10) , async(req,res)=>{
    try {
       const uploadPromises = req.files.map(fileItem=> UplaodMediatoCloduianry(fileItem.path)) 
       const results = await Promise.all(uploadPromises)
       res.status(200).json({
        success : true,
        message : 'Bulk Upload Success Full ',
        data : results
       })
    } catch (error) {
        console.log(error);
        res.status(500).json({
                   success : false ,
                   message : "Error in bulk uploading  file "
        })
    }
} )
module.exports=  router;
