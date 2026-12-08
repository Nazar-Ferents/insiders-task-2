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
            <header className={`flex items-center justify-between border-b bg-white px-6 py-3`}>
                <span>{user.displayName}</span>
                <button
                    className={"rounded border px-4 py-2"}
                    onClick={()=>signOut(auth)}>Sign Out</button>
            </header>
            <main className={`mx-auto flex w-full max-w-2xl flex-col gap-4 p-6`}>{children}</main>

        </div>
    );
};

export default PrivateLayout;