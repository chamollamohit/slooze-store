"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginForm() {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setLoading(true);

        // 1. Create FormData from the form element
        const formData = new FormData(event.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
        try {
            // 2. Call the Server Action

            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError("Invalid credentials");
                setLoading(false);
            } else {
                router.push("/");
            }
        } catch (e) {
            setError("An unexpected error occurred");
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4 w-full max-w-sm p-6 border rounded-lg shadow-md bg-white"
        >
            <h1 className="text-2xl font-bold text-center mb-6">
                Slooze Store Login
            </h1>

            {/* Email */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Email
                </label>
                <input
                    type="email"
                    name="email"
                    placeholder="marvel@slooze.xyz"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>

            {/* Password */}
            <div>
                <label className="block text-sm font-medium text-gray-700">
                    Password
                </label>
                <input
                    type="password"
                    name="password"
                    placeholder="password"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>

            {/* Error Message */}
            {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 rounded border border-red-200">
                    {error}
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400"
            >
                {loading ? "Signing in..." : "Sign in"}
            </button>

            <div className="text-xs text-gray-500 mt-4 text-center space-y-1">
                <p>Password: pass</p>
                <p>Admin: nick@slooze.xyz</p>
                <p>Manager (IND): marvel@slooze.xyz</p>
                <p>Manager (USA): cap@slooze.xyz</p>
                <p>Member (IND) : thanos@slooze.xyz</p>
                <p>Member (IND) : thor@slooze.xyz</p>
                <p>Member (USA) : travis@slooze.xyz</p>
            </div>
        </form>
    );
}
