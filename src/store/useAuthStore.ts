import {create} from "zustand";
import {User} from "@firebase/auth";

type AuthState = {
    user:User | null;
    isLoading: boolean;
    setUser: (user: User | null) => void;
}
export const useAuthStore = create<AuthState>((set)=>({
    user: null,
    isLoading: true,
    setUser: (user) => set({user,isLoading: false}),
}))