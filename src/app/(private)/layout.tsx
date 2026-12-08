'use client'
import {FC, ReactNode, useEffect} from "react";
import {useRouter} from "next/navigation";
import {useAuthStore} from "@/store/useAuthStore";
import {signOut} from "@firebase/auth";
import {auth} from "@/lib/firebase/firebase";
type PropsType = {
    children: ReactNode;
}
const PrivateLayout :FC<PropsType> = ({children}) => {

    const router = useRouter();
    const {user,isLoading} = useAuthStore();

    useEffect(() => {
        if(!isLoading && !user) router.replace("/login");
    }, [user,isLoading,router]);

    if(isLoading || !user) return <p>Loading...</p>;
    return (
        <div>
            <header>
                <span>{user.displayName}</span>
                <button onClick={()=>signOut(auth)}>Sign Out</button>
            </header>
            <main>{children}</main>

        </div>
    );
};

export default PrivateLayout;