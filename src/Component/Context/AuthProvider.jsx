import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.init';


const AuthProvider = ({children}) => {
    const googlePovider = new GoogleAuthProvider();
    const [user , setUser] = useState(null)
    const [loading, setLoading] = useState(true);
    const createuser = (email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const signInUser = (email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const singInWithGoogle = ()=>{
        setLoading(true)
        return signInWithPopup(auth,googlePovider)
    }

    const logOut =()=>{
        setLoading(true)
       return signOut(auth).then(() => setUser(null));
    }
     useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
            unsubscribe()
        }
     },[])
    const authInfo = {
        createuser,
        user,
        loading,
        setLoading,
        setUser,
        signInUser,
        logOut,
        singInWithGoogle
    }
    return (
        <AuthContext.Provider value={authInfo}>
            {
                children
            }
        </AuthContext.Provider>
    );
};

export default AuthProvider;