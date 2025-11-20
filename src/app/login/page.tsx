import LoginForm from "@/component/Login-Form/login-form";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
export default async function LoginPage() {
    const session = await auth();

    if (session) {
        redirect("/");
    }
    return (
        <main className="flex items-center justify-center min-h-screen bg-gray-50">
            <LoginForm />
        </main>
    );
}
