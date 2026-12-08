import LoginForm from "@/components/FormsComponent/LoginForm";
import Link from "next/link";

const LoginPage = () => {
    return (
        <div className={`mx-auto flex w-full max-w-sm flex-col gap-4 p-6`}>
            <h1 className="text-2xl font-bold">Sign in</h1>
            <LoginForm/>
            <Link href="/register" className="text-blue-600">Create an account</Link>
        </div>
    );
};

export default LoginPage;