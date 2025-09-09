import './App.css';
import { Route, Routes } from 'react-router-dom';
import Authpage from './pages/auth';
import RouteGuard from './components/route-guard';
import { useContext } from 'react';
import { AuthContext } from './context/auth-context';
import InstructorDashboard from './pages/insturctor/index';  // Fixed typo: insturctor → instructor
import StudentviewCommonLayout from './components/student-view/commonlayot';  // Fixed typo: CoominLAyout → CommonLayout
import StudentHomepage from './pages/student/home';
import NotFound from './pages/not-found';
import AddNewCoursePage from './pages/insturctor/add.new.course';
import StudentviewCoursePage from './pages/student/courses';
import StudentviewCourseDetailsPAge from './pages/student/course-details';
import PaypalPaymentReturn from './pages/student/payment-return';
import StudentCoursesPage  from './pages/student/student-Courses';
import StudentViewCourseProgressPage from './pages/course-progress-page';
function App() {
  const { auth, loading } = useContext(AuthContext);

  return (
    <Routes>
      <Route
        path='/auth'
        element={
          <RouteGuard
            element={<Authpage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
            loading={loading}
          />
        }
      />
      <Route
        path='/instructor'
        element={
          <RouteGuard
            element={<InstructorDashboard />}
            authenticated={auth?.authenticate}
            user={auth?.user}
            loading={loading}
          />
        }
      />
       <Route
        path='/instructor/create-new-course'
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
            loading={loading}
          />
        }
      />
       <Route
        path='/instructor/edit-course/:icourseId'
        element={
          <RouteGuard
            element={<AddNewCoursePage />}
            authenticated={auth?.authenticate}
            user={auth?.user}
            loading={loading}
          />
        }
      />
      <Route
        path='/'
        element={
          <RouteGuard
            element={<StudentviewCommonLayout />}
            authenticated={auth?.authenticate}
            user={auth?.user}
            loading={loading}
          />
        }
       >
         <Route path='home' element={<StudentHomepage/>}/>
          <Route path='payment-return' element={<PaypalPaymentReturn/>}/>
         <Route path='' element={<StudentHomepage/>}/>
          <Route path='courses' element={<StudentviewCoursePage/>}/>
          <Route path='course/details/:id' element={<StudentviewCourseDetailsPAge/>}/>
          <Route path='student-courses' element={<StudentCoursesPage/>}/>
          <Route path='course-progress/:id' element={<StudentViewCourseProgressPage/>}/>
          
    </Route>
    <Route path="*" element={<NotFound/>}/>
    </Routes>
  );
}

export default App;