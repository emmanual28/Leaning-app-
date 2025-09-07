// import {Fragment}  from 'react';
// import {Navigate,useLocation}   from 'react-router-dom'
// // const { auth, loading } = useContext(AuthContext); // new added one 

// function RouteGuard({authenticated, user, element}) {  // Fixed: elemnt → element
//     const location = useLocation();
//     console.log(authenticated,user);
    
//     if(!authenticated && !location.pathname.includes('/auth')) {
//         return <Navigate to='/auth'/>
//     }
//     if(authenticated && user?.role !== 'instructor' 
//         && (location.pathname.includes('instructor') || location.pathname.includes('/auth'))
//     ) {
//         return <Navigate to='/home'/>  // Fixed: t= → to=
//     }
//     if(authenticated && user?.role === 'instructor' && !location.pathname.includes('instructor')){
//         return <Navigate to='/instructor'/>  // Fixed: t= → to=
//     }
//     return <Fragment>{element}</Fragment>  // Fixed: elemnt → element
// }
// export default RouteGuard;     
import { Fragment } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

function RouteGuard({ authenticated, user, loading, element }) {
    const location = useLocation();

    if (loading) return <div>Loading...</div>; // wait until auth check finishes

    if (!authenticated && !location.pathname.includes('/auth')) {
        return <Navigate to='/auth' />;
    }
    if (authenticated && user?.role !== 'instructor' 
        && (location.pathname.includes('instructor') || location.pathname.includes('/auth'))
    ) {
        return <Navigate to='/home' />;
    }
    if (authenticated && user?.role === 'instructor' && !location.pathname.includes('instructor')) {
        return <Navigate to='/instructor' />;
    }

    return <Fragment>{element}</Fragment>;
}

export default RouteGuard;

