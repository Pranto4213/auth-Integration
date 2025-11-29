
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.init';
import { useEffect, useState } from 'react';

const AurhProvider = ({children}) => {

const [user, setUser] = useState(null)
    const createUser =(email, password) =>{
        return createUserWithEmailAndPassword(auth, email, password) ;
    }

    const signInUser=(email, password)=>{
        return signInWithEmailAndPassword(auth, email, password)
    }

// onAuthStateChanged(auth, (currentUser)=>{
//     if(currentUser){
//         console.log('has current user', currentUser)
//     }
//     else{
//         console.log('current user', currentUser)
//     }
// })

useEffect(()=>{
const unSubscribe =onAuthStateChanged(auth, currentUser =>{
    console.log('current user useEffect', currentUser)
    setUser(currentUser)
})
return()=>{
    unSubscribe()
}
},[])








const userInfo ={
    user,
    createUser,
    signInUser
}


    return (
        <AuthContext value={userInfo}>
                {children}
        </AuthContext>
    );
};

export default AurhProvider;