import FormControl from "@/components/common-form/form-control";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { courseLandingPageFormControls } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { useContext } from "react";

function CourseLanding() {
    const { courseLandingFormData, setCourseLandingFormData } = useContext(InstructorContext);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Course Landing  Page</CardTitle>
            </CardHeader>
            <CardContent>
                <FormControl
                   formcontrol={courseLandingPageFormControls}
                   formDate={courseLandingFormData}
                   setFormData={setCourseLandingFormData}
                />
            </CardContent>
        </Card>
    );
}

export default CourseLanding;
