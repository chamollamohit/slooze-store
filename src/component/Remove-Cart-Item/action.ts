"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";

export const removeItem = async (orderId: string, itemId: string) => {
    const session = await auth();
    if (!session) return { error: "Unauthorized" };

    try {
        const result = await db.orderItem.delete({
            where: {
                orderId_menuItemId: {
                    orderId,
                    menuItemId: itemId,
                },
            },
        });
        console.log(result);

        return { success: true };
    } catch (error) {
        return { error: "Unable to Delete" };
    }
};
