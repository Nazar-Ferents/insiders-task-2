import RegistrationForm from "@/components/FormsComponent/RegistrationForm";
import Link from "next/link";

const RegisterPage = () => {
    return (
        <div className={`mx-auto flex w-full max-w-sm flex-col gap-4 p-6`}>
            <h1 className="text-2xl font-bold">Sign up</h1>
            <RegistrationForm/>
            <Link href="/login" className="text-blue-600">Already have an account? Sign in</Link>
        </div>
    );
};

export default RegisterPage;