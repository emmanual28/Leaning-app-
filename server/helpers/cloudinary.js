const cloduianry = require('cloudinary').v2
// dofigure 
cloduianry.config({
 cloud_name : process.env.CLOUDINARY_CLOUD_NAME ,
     api_key : process.env.CLOUDINARY_API_KEY,
     api_secret :  process.env.CLOUDINARY_AKI_SCECRET

});
const UplaodMediatoCloduianry = async(filepath)=>{
    try {
         const  result = await  cloduianry.uploader.upload(filepath,{
            resource_type: "auto"

         });
         return result ;

    } catch (error) {
         console.log(error);
         throw new Error("Error while uplaoding the Imaage ")
         
    }
}
const deletemediaFromCludinary = async(publicId)=>{
    try {
          await cloduianry.uploader.destroy(publicId)
    } catch (error) {
        console.log(error);
        throw new Error("falieed to delete the image that uploaded  ")
    }
}
module.exports = {UplaodMediatoCloduianry ,  deletemediaFromCludinary}