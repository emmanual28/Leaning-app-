
// import { Skeleton } from "@/components/ui/skeleton";
// import { initialSignInFormData, initialSignUpFormData } from "@/config";
// import { checkAuthservice, Loginservice, registerservice } from "@/services";
// import { createContext, useEffect, useState } from "react";


// export const AuthContext = createContext(null);

// export default function AuthProvider({children}){
//     // ✅ CORRECT - State must be declared inside the component
//     const [signInFormdata, setSignInFormdata] = useState(initialSignInFormData)
//     const [signupFormdata, setSignupFormdata] = useState(initialSignUpFormData)
//     const [auth,setAuth]  =useState({
//       authenticate : false ,
//       user : null

//     })
//     const [loading,setLoading] =  useState(true)
//     async function handleRegisterUser(event){
//         event.preventDefault()
//         const data =  await registerservice(signupFormdata)
//         console.log(data);
        
    
//     }
//     async function handleLogin(event){
//         event.preventDefault()
//         const data =  await Loginservice(signInFormdata)
//         console.log(data);
//         if(data.success){
//           
            
//             sessionStorage.setItem('accesstocken',JSON.stringify(data.data.accesstocken))
//             setAuth({
//                 authenticate : true,
//                 user : data.data.user
//             })
//         } else {
//             setAuth({
//                 authenticate : false ,
//                 user : null
//             })
//         }
    
//     }
//   //  check auht user 
//     async function checkAuthuser(){
//         try{
//             setLoading(true);
//             const data = await checkAuthservice();
//             if(data.success) {
//                 setAuth({
//                     authenticate : true,
//                     user : data.data.user, 
                
//                 })
//                 setLoading(false)
//                }
//                 else {
//                 setAuth({
//                     authenticate : false,
//                     user : null,
//                 }) 
//                   setLoading(false)
//                } 

//         }
//          catch(error) {
//             console.log(error);
//             if(!error?.response?.data?.success){
//                 setAuth({
//                     authenticate : false,
//                     user : null
//                 }) 
             
//             }

//         }
//          finally {
//                     setLoading(false); // 👈 2. Move to finally block
//                   }
      
//     }  
//     function resetCredential(){
//         setAuth({
//             authenticate : false ,
//             user : null 

//         })
//     }
//     useEffect(()=>{
//          checkAuthuser()
//     },[]) 
//     console.log(auth);
    
    
//        return (
//         <AuthContext.Provider value={{
//             signInFormdata, setSignInFormdata,
//             signupFormdata, setSignupFormdata,handleRegisterUser,handleLogin,
//             auth,resetCredential,
//         }}>
//              {loading ? <Skeleton /> : children}
//         </AuthContext.Provider>
//     )
// }

import { Skeleton } from "@/components/ui/skeleton";
import { initialSignInFormData, initialSignUpFormData } from "@/config";
import { checkAuthservice, Loginservice, registerservice } from "@/services";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({children}){
    const [signInFormdata, setSignInFormdata] = useState(initialSignInFormData)
    const [signupFormdata, setSignupFormdata] = useState(initialSignUpFormData)
    const [auth,setAuth] = useState({
      authenticate: false,
      user: null
    })
    const [loading,setLoading] = useState(true)

    async function handleRegisterUser(event){
        event.preventDefault()
        const data = await registerservice(signupFormdata)
        console.log(data);
    }

    async function handleLogin(event){
        event.preventDefault()
        const data = await Loginservice(signInFormdata)
        console.log(data);
        if(data.success){
            // sessionStorage.setItem('accesstocken',JSON.stringify(data.data.accesstocken))
            sessionStorage.setItem('accesstocken', JSON.stringify(data.data.accesstocken));

            setAuth({
                authenticate: true,
                user: data.data.user
            })
        } else {
            setAuth({
                authenticate: false,
                user: null
            })
        }
    }

    async function checkAuthuser(){
        try {
            setLoading(true);
            const token = sessionStorage.getItem('accesstocken');
            if (!token) {
                setAuth({
                    authenticate: false,
                    user: null
                });
                setLoading(false);
                return;
            }

            const data = await checkAuthservice();
            if(data.success) {
                setAuth({
                    authenticate: true,
                    user: data.data.user
                })
            } else {
                // If check auth fails, clear the invalid token
                sessionStorage.removeItem('accesstocken');
                setAuth({
                    authenticate: false,
                    user: null
                });
            }
        } catch(error) {
            console.log('Auth check failed:', error);
            // Clear invalid token and reset auth state
            sessionStorage.removeItem('accesstocken');
            setAuth({
                authenticate: false,
                user: null
            });
        } finally {
            setLoading(false);
        }
    }

    function resetCredential(){
        setAuth({
            authenticate: false,
            user: null
        })
    }

    function logout(){
        sessionStorage.removeItem('accesstocken');
        setAuth({
            authenticate: false,
            user: null
        })
    }

    useEffect(() => {
        checkAuthuser()
    }, [])

    return (
        <AuthContext.Provider value={{
            signInFormdata, setSignInFormdata,
            signupFormdata, setSignupFormdata,
            handleRegisterUser, handleLogin,
            auth, loading, resetCredential, logout, checkAuthservice, checkAuthuser
        }}>
            {loading ? <Skeleton /> : children}
        </AuthContext.Provider>
    )
}
