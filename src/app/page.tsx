import { auth, signOut } from "@/auth";
import RestaurantList from "@/component/RestaurnatList/restaurant-list";
import { redirect } from "next/navigation";

import Link from "next/link";
import { db } from "@/lib/db";

export default async function Home() {
    // 1. Check if logged in
    const session = await auth();
    if (!session) redirect("/login");

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}

            <nav className="bg-white border-b shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center">
                        <div className=" h-8 bg-amber-700 rounded-lg flex items-center justify-center text-white p-2 font-bold">
                            Slooze
                        </div>
                        <div>Store</div>
                    </div>
                    <div className="flex gap-4">
                        <div>
                            <Link href={"/dashboard"}>Dashboard</Link>
                        </div>
                        <div>
                            {session.user.role === "ADMIN" && (
                                <Link href={"/history"}>History</Link>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <div className="text-sm font-medium text-gray-900">
                                {session.user.name}
                            </div>
                            <div className="text-xs text-gray-500">
                                {session.user.role} •{" "}
                                <span className="font-semibold">
                                    {session.user.country}
                                </span>
                            </div>
                        </div>

                        {/* Server Action for Logout */}
                        <form
                            action={async () => {
                                "use server";
                                await signOut();
                            }}
                        >
                            <button className="text-sm text-red-600 hover:text-red-800 font-medium">
                                Sign out
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Restaurants For You
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Showing results restricted to region:{" "}
                        <span className="font-semibold">
                            {session.user.role == "ADMIN"
                                ? "India & USA"
                                : session.user.country}
                        </span>
                    </p>
                </div>

                {/* The Country-Filtered List */}
                <RestaurantList />
            </main>
        </div>
    );
}
