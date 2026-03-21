import { 
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../firebase";
import { useEffect, useState } from "react";
import { doc, setDoc } from "firebase/firestore";

const signUp = async (email,password) => {
    const userCredential = await createUserWithEmailAndPassword(auth,email,password)
    await setDoc(doc(db,"User",userCredential.user.uid), {
        watchList: [],
        watchHistory: []
    })
    return userCredential.user
}

const signIn = async (email,password) => {
    const userCredential = await signInWithEmailAndPassword(auth,email,password)
    return userCredential.user
}

const useAuth = () => {
    const [user,setUser] = useState(undefined)
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth,(user) => {
            setUser(user)
        })
        return unsubscribe;
    },[])
    return {user}
}

export {
    signIn,
    signUp,
    useAuth
}