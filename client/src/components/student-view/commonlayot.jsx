import {Outlet} from 'react-router-dom'
import StudentViewCommonHeader from '../student-view/header'
function StudentviewCoominLAyout() {
    return (
        <div>
           <StudentViewCommonHeader/>
   
            <Outlet />
        </div>
    );
}

export default StudentviewCoominLAyout;


