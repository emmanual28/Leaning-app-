
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthPovider from './context/auth-context'
import Instructorprovider from './context/instructor-context'
import StudentProvider     from './context/student-context'
createRoot(document.getElementById('root')).render(
<BrowserRouter>
<AuthPovider>
<Instructorprovider>
    <StudentProvider>
    <App/>
    </StudentProvider>

</Instructorprovider>
</AuthPovider>

</BrowserRouter>
    

)
