"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Country } from "@prisma/client";

export async function getRestaurants() {
    const session = await auth();
    if (!session) redirect("/login");

    const userRole = session.user.role;
    const userCountry = session.user.country;

    // LOGIC: Admins see ALL. Others see only their Country.
    const whereClause =
        userRole === "ADMIN"
            ? {} // (Show All)
            : { country: userCountry as Country };

    return await db.restaurant.findMany({
        where: whereClause,
        include: { menuItems: true },
    });
}
