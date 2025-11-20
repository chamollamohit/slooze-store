"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addToCart(
    menuItemId: string,
    restaurantId: string,
    tableNo: string
) {
    const session = await auth();
    if (!session) return { error: "Unauthorized" };

    try {
        // 1. FIND ACTIVE ORDER FOR THIS TABLE

        let order = await db.order.findFirst({
            where: {
                restaurantId: restaurantId,
                tableNo,
                status: "PENDING",
            },
        });

        // 2. If Table is empty, create new Order
        if (!order) {
            order = await db.order.create({
                data: {
                    userId: session.user.id,
                    restaurantId,
                    tableNo,
                    status: "PENDING",
                },
            });
        }

        // 3. Add Item in the Order
        await db.orderItem.upsert({
            where: {
                orderId_menuItemId: {
                    orderId: order.id,
                    menuItemId: menuItemId,
                },
            },
            // If found, do this:
            update: {
                quantity: { increment: 1 },
            },
            // If NOT found, do this:
            create: {
                orderId: order.id,
                menuItemId: menuItemId,
                quantity: 1,
            },
        });

        revalidatePath("/");
        return { success: true };
    } catch (error) {
        return { error: "Failed to add item" };
    }
}
