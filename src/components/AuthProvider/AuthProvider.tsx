'use client'
import React, {FC, ReactNode, useEffect} from 'react';
import {useAuthStore} from "@/store/useAuthStore";
import {onAuthStateChanged} from "@firebase/auth";
import {auth} from "@/lib/firebase/firebase";

type PropsType = {
    children: ReactNode;
}
const AuthProvider:FC<PropsType> = ({children}) => {

    const setUser = useAuthStore((state)=>state.setUser);

    useEffect(() => {
       return onAuthStateChanged(auth, setUser)
    }, [setUser]);
    return (
        <div>
            {children}
        </div>
    );
};

export default AuthProvider;