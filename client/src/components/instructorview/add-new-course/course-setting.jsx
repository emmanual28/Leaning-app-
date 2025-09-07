import { Card, CardContent, CardHeader, CardTitle  } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { InstructorContext } from "@/context/instructor-context";
import { medioUpload } from "@/services";
import { useContext } from "react";
function CourseSetting(){
    const { courseLandingFormData, setCourseLandingFormData } = useContext(InstructorContext);
    async function handleImageUploadChange(event){
       const SelectedImage = event.target.files[0];
       if(SelectedImage) {
        const ImageFormdata =  new FormData();
          ImageFormdata.append('file',SelectedImage)
          try {
             const Response = await  medioUpload(ImageFormdata);
             console.log(Response,'Response');
             if(Response){
                setCourseLandingFormData({
                    ...courseLandingFormData,
                    image : Response.data.url
                })
             }
             
          } catch (error) {
             console.log(error);
             
          }
       }
    }
     console.log(courseLandingFormData);
     
    return (
    <Card>
        <CardHeader>
            <CardTitle>Course Setting </CardTitle>
        </CardHeader>
        <CardContent>
            {
                courseLandingFormData?.image ? 
                <img src={courseLandingFormData.image}/> : 
                 
                  // else we are kepping like this 

                 <div className="flex flex-col gap-3">
                <Label>Uplaod Course Image </Label>
                 <input
                 type="file"
                 accept="Image/*"
                 className="mb-4 "
                 onChange={handleImageUploadChange}

                 />
              
            </div>
            }
           
        </CardContent>
    </Card>
    );

}
export default CourseSetting